// Shorts Studio - servidor sem dependências (Node 18+)
// Uso: ANTHROPIC_API_KEY=... [ELEVENLABS_API_KEY=...] node server.js
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;
const MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-5-5';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' };

function lerCorpo(req, limite) {
  return new Promise((ok, erro) => {
    const partes = []; let total = 0;
    req.on('data', c => { total += c.length; if (total > limite) { erro(new Error('Arquivo grande demais')); req.destroy(); } else partes.push(c); });
    req.on('end', () => ok(Buffer.concat(partes)));
    req.on('error', erro);
  });
}
const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };

async function transcrever(req, res) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return json(res, 400, { erro: 'ELEVENLABS_API_KEY não configurada. Cole as falas manualmente.' });
  const buf = await lerCorpo(req, 100 * 1024 * 1024);
  const fd = new FormData();
  fd.append('model_id', 'scribe_v1');
  fd.append('file', new Blob([buf]), 'video.mp4');
  const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': key }, body: fd });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) return json(res, 502, { erro: 'Falha na transcrição: ' + JSON.stringify(d).slice(0, 300) });
  json(res, 200, { texto: d.text || '', idioma: d.language_code || '' });
}

async function analisar(req, res) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json(res, 400, { erro: 'ANTHROPIC_API_KEY não configurada no servidor.' });
  const { frames = [], falas = '', estilo = '' } = JSON.parse((await lerCorpo(req, 40 * 1024 * 1024)).toString());
  if (!frames.length) return json(res, 400, { erro: 'Nenhum quadro recebido.' });
  const content = [];
  frames.slice(0, 12).forEach((f, i) => {
    const m = /^data:(image\/\w+);base64,(.+)$/.exec(f);
    if (!m) return;
    content.push({ type: 'text', text: `Quadro ${i + 1}:` }, { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } });
  });
  content.push({ type: 'text', text:
`Estes quadros foram extraídos em ordem de um vídeo de exemplo.
Falas originais (podem estar em outro idioma ou vazias): """${falas || '(não informadas)'}"""
Ajuste de estilo pedido pelo usuário: ${estilo || '(nenhum, siga o estilo do exemplo)'}

Crie prompts para RECRIAR um vídeo parecido (não idêntico) em formato vertical 9:16.
Responda SOMENTE com JSON válido neste formato:
{"prompt_imagem":"prompt detalhado em português para gerar a imagem-chave/primeiro quadro (personagens, cenário, luz, estilo, enquadramento)",
 "prompt_video":"prompt detalhado em português para gerar o vídeo animando essa imagem (ações cena a cena, movimentos de câmera, ritmo, duração aproximada) incluindo as falas",
 "falas_pt":[{"personagem":"nome ou Narrador","fala":"texto em português do Brasil, natural e curto"}]}
As falas devem estar em português do Brasil, traduzidas/adaptadas das originais, ou criadas se não houver.` });
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 3000, messages: [{ role: 'user', content }] })
  });
  const d = await r.json();
  if (!r.ok) return json(res, 502, { erro: 'Erro da API: ' + (d.error && d.error.message || r.status) });
  const txt = (d.content || []).map(c => c.text || '').join('');
  const m = txt.match(/\{[\s\S]*\}/);
  if (!m) return json(res, 502, { erro: 'Resposta inesperada do modelo.' });
  try { json(res, 200, JSON.parse(m[0])); } catch { json(res, 502, { erro: 'JSON inválido na resposta.' }); }
}

const SENHA = process.env.SITE_PASSWORD;
if (!SENHA) console.warn('AVISO: defina SITE_PASSWORD para proteger o site (sem senha, qualquer pessoa gasta seus créditos).');
function autorizado(req) {
  if (!SENHA) return true;
  const m = /^Basic (.+)$/.exec(req.headers.authorization || '');
  if (!m) return false;
  const senha = Buffer.from(m[1], 'base64').toString().split(':').slice(1).join(':');
  return senha === SENHA;
}

http.createServer(async (req, res) => {
  try {
    if (!autorizado(req)) { res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Shorts Studio"' }); return res.end('Senha necessária'); }
    if (req.method === 'POST' && req.url === '/api/analisar') return await analisar(req, res);
    if (req.method === 'POST' && req.url === '/api/transcrever') return await transcrever(req, res);
    let p = req.url.split('?')[0]; if (p === '/') p = '/index.html';
    const f = path.join(__dirname, path.normalize(p).replace(/^(\.\.[\/\\])+/, ''));
    if (!f.startsWith(__dirname) || path.basename(f) === 'server.js' || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('Não encontrado'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  } catch (e) { json(res, 500, { erro: e.message }); }
}).listen(PORT, () => console.log('Shorts Studio em http://localhost:' + PORT));
