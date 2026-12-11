/**
 * CATÁLOGO DE PRODUTOS (dados DEMONSTRATIVOS)
 *
 * Para adicionar/editar/remover perfumes, edite este array — ou substitua
 * `services/api.js` para buscar de um banco de dados / API (ver README).
 *
 * Campos:
 *  id, slug, name, brand, category ('Masculino'|'Feminino'|'Unissex'),
 *  family (família olfativa), size (ml), price, salePrice (opcional),
 *  rating / reviews (DEMONSTRATIVOS), tags: 'bestseller' | 'new' | 'offer',
 *  notes {top, heart, base}, description,
 *  image (URL opcional da foto real; se vazio usa ilustração) e bottle {color, liquid, shape}
 *
 * ATENÇÃO: preços, avaliações e estoque abaixo são fictícios, apenas para
 * demonstração. Troque pelos dados reais da sua loja e pelas fotos oficiais.
 */
export const products = [
  {
    id: 1, slug: 'lattafa-khamrah', name: 'Khamrah', brand: 'Lattafa', category: 'Unissex', family: 'Gourmand',
    size: 100, price: 289.9, salePrice: 249.9, rating: 4.8, reviews: 214, tags: ['bestseller', 'offer'],
    notes: { top: 'Canela, noz-moscada, bergamota', heart: 'Tâmara, praliné, flor de tuberosa', base: 'Baunilha, tonka, âmbar, benjoim' },
    description: 'Uma fragrância quente e gourmand, com doçura envolvente de tâmaras e especiarias. Ideal para noites frias e ocasiões especiais.',
    bottle: { color: '#8a5a2b', liquid: '#c98a3a', shape: 'tall' },
  },
  {
    id: 2, slug: 'lattafa-asad', name: 'Asad', brand: 'Lattafa', category: 'Masculino', family: 'Amadeirado',
    size: 100, price: 259.9, rating: 4.7, reviews: 168, tags: ['bestseller'],
    notes: { top: 'Pimenta preta, tabaco, abacaxi', heart: 'Patchouli, café, íris', base: 'Baunilha, âmbar, dry wood' },
    description: 'Intenso e marcante, combina especiarias com madeiras e baunilha. Uma assinatura masculina de grande presença.',
    bottle: { color: '#1b1b1b', liquid: '#6b4a2a', shape: 'square' },
  },
  {
    id: 3, slug: 'lattafa-yara', name: 'Yara', brand: 'Lattafa', category: 'Feminino', family: 'Gourmand',
    size: 100, price: 229.9, salePrice: 199.9, rating: 4.7, reviews: 301, tags: ['bestseller', 'offer'],
    notes: { top: 'Orquídea, heliotrópio, tangerina', heart: 'Frutas tropicais, acorde gourmand', base: 'Baunilha, almíscar, sândalo' },
    description: 'Delicada, cremosa e suave. Um perfume feminino de doçura pó-de-arroz que conquista pela suavidade.',
    bottle: { color: '#d9a3b8', liquid: '#f0c4d4', shape: 'round' },
  },
  {
    id: 4, slug: 'lattafa-badee-al-oud', name: "Bade'e Al Oud", brand: 'Lattafa', category: 'Unissex', family: 'Amadeirado',
    size: 100, price: 269.9, rating: 4.6, reviews: 97, tags: ['new'],
    notes: { top: 'Abacaxi, maçã, bergamota', heart: 'Rosa, patchouli, jasmim', base: 'Oud, baunilha, almíscar' },
    description: 'Oud em versão moderna e acessível, com abertura frutada e fundo amadeirado profundo.',
    bottle: { color: '#2a3a2e', liquid: '#9ab08a', shape: 'tall' },
  },
  {
    id: 5, slug: 'afnan-9pm', name: '9PM', brand: 'Afnan', category: 'Masculino', family: 'Oriental',
    size: 100, price: 279.9, salePrice: 239.9, rating: 4.8, reviews: 256, tags: ['bestseller', 'offer'],
    notes: { top: 'Maçã, canela, lavanda, bergamota', heart: 'Flor de laranjeira, íris, lírio', base: 'Baunilha, tonka, âmbar, patchouli' },
    description: 'Perfeito para a noite: doce, aromático e sedutor, com ótima projeção e fixação.',
    bottle: { color: '#16213a', liquid: '#3d5a9a', shape: 'square' },
  },
  {
    id: 6, slug: 'armaf-club-de-nuit-intense-man', name: 'Club de Nuit Intense Man', brand: 'Armaf', category: 'Masculino', family: 'Fresco',
    size: 105, price: 319.9, rating: 4.9, reviews: 412, tags: ['bestseller'],
    notes: { top: 'Limão, abacaxi, bergamota, maçã', heart: 'Bétula, jasmim, rosa', base: 'Almíscar, âmbar cinzento, baunilha' },
    description: 'Um clássico contemporâneo: abertura cítrica vibrante e fundo esfumaçado e amadeirado.',
    bottle: { color: '#101010', liquid: '#b8b8b8', shape: 'tall' },
  },
  {
    id: 7, slug: 'afnan-turathi-blue', name: 'Turathi Blue', brand: 'Afnan', category: 'Unissex', family: 'Fresco',
    size: 90, price: 299.9, rating: 4.5, reviews: 74, tags: ['new'],
    notes: { top: 'Bergamota, limão, toranja', heart: 'Lavanda, gerânio, sálvia', base: 'Âmbar, cedro, almíscar' },
    description: 'Fragrância fresca e aromática, versátil para o dia a dia e para o calor brasileiro.',
    bottle: { color: '#1d4f8c', liquid: '#4f8fd6', shape: 'round' },
  },
  {
    id: 8, slug: 'alhambra-the-tux', name: 'The Tux', brand: 'Maison Alhambra', category: 'Masculino', family: 'Amadeirado',
    size: 100, price: 249.9, salePrice: 219.9, rating: 4.6, reviews: 88, tags: ['offer'],
    notes: { top: 'Cardamomo, pimenta rosa', heart: 'Cedro, vetiver', base: 'Couro, âmbar, madeiras' },
    description: 'Elegância clássica em forma de perfume: amadeirado, sofisticado e discreto.',
    bottle: { color: '#222', liquid: '#7a6a52', shape: 'square' },
  },
  {
    id: 9, slug: 'alhambra-jean-lowe-immensite', name: 'Jean Lowe Immensité', brand: 'Maison Alhambra', category: 'Masculino', family: 'Fresco',
    size: 100, price: 239.9, rating: 4.5, reviews: 63, tags: ['new'],
    notes: { top: 'Bergamota, gengibre, limão siciliano', heart: 'Notas aquáticas, lavanda', base: 'Âmbar, almíscar, cedro' },
    description: 'Frescor marinho e cítrico, ótimo para uso diário e ocasiões de calor.',
    bottle: { color: '#0f3d52', liquid: '#5fb3c8', shape: 'round' },
  },
  {
    id: 10, slug: 'al-haramain-amber-oud-gold', name: 'Amber Oud Gold Edition', brand: 'Al Haramain', category: 'Unissex', family: 'Oriental',
    size: 120, price: 389.9, rating: 4.8, reviews: 142, tags: ['bestseller', 'new'],
    notes: { top: 'Melão, abacaxi, bergamota', heart: 'Rosa, jasmim, flor de laranjeira', base: 'Âmbar, oud, baunilha, almíscar' },
    description: 'Luxuoso, adocicado e frutado, com um fundo de âmbar e oud que perdura por horas.',
    bottle: { color: '#b8892f', liquid: '#e6c878', shape: 'tall' },
  },
  {
    id: 11, slug: 'al-haramain-l-aventure', name: "L'Aventure", brand: 'Al Haramain', category: 'Masculino', family: 'Amadeirado',
    size: 100, price: 299.9, salePrice: 269.9, rating: 4.7, reviews: 119, tags: ['offer'],
    notes: { top: 'Groselha, bergamota, maçã', heart: 'Abacaxi, patchouli, bétula', base: 'Almíscar, âmbar, madeira de oud' },
    description: 'Frutado-amadeirado com nuance esfumaçada, para quem busca presença e personalidade.',
    bottle: { color: '#3b2a1a', liquid: '#a56a2a', shape: 'square' },
  },
  {
    id: 12, slug: 'rasasi-hawas-for-him', name: 'Hawas For Him', brand: 'Rasasi', category: 'Masculino', family: 'Fresco',
    size: 100, price: 349.9, rating: 4.8, reviews: 233, tags: ['bestseller'],
    notes: { top: 'Maçã, bergamota, limão, canela', heart: 'Notas aquáticas, ameixa', base: 'Âmbar cinzento, almíscar, madeiras' },
    description: 'Aquático e esportivo, com doçura frutada e excelente desempenho.',
    bottle: { color: '#0d6f9a', liquid: '#49b6e0', shape: 'round' },
  },
  {
    id: 13, slug: 'rasasi-hawas-for-her', name: 'Hawas For Her', brand: 'Rasasi', category: 'Feminino', family: 'Floral',
    size: 100, price: 339.9, rating: 4.6, reviews: 71, tags: ['new'],
    notes: { top: 'Pêssego, cítricos, groselha', heart: 'Jasmim, rosa, peônia', base: 'Almíscar, baunilha, sândalo' },
    description: 'Floral frutado, luminoso e elegante para o dia a dia.',
    bottle: { color: '#c05a86', liquid: '#f08bb0', shape: 'round' },
  },
  {
    id: 14, slug: 'fragrance-world-barakkat-rouge-540', name: 'Barakkat Rouge 540', brand: 'Fragrance World', category: 'Unissex', family: 'Oriental',
    size: 100, price: 279.9, salePrice: 244.9, rating: 4.7, reviews: 185, tags: ['bestseller', 'offer'],
    notes: { top: 'Açafrão, jasmim', heart: 'Âmbar, ambroxan', base: 'Cedro, resina de abeto' },
    description: 'Âmbar adocicado e luminoso, com toque de açafrão. Marcante e elegante.',
    bottle: { color: '#8c1d2c', liquid: '#d94a5c', shape: 'tall' },
  },
  {
    id: 15, slug: 'armaf-club-de-nuit-woman', name: 'Club de Nuit Woman', brand: 'Armaf', category: 'Feminino', family: 'Floral',
    size: 105, price: 299.9, rating: 4.5, reviews: 58, tags: ['new'],
    notes: { top: 'Pêssego, bergamota', heart: 'Rosa, jasmim, íris', base: 'Almíscar, baunilha, sândalo' },
    description: 'Floral-amadeirado refinado, com doçura sutil e presença sofisticada.',
    bottle: { color: '#5b3a6e', liquid: '#b690cf', shape: 'tall' },
  },
  {
    id: 16, slug: 'lattafa-fakhar-black', name: 'Fakhar Black', brand: 'Lattafa', category: 'Masculino', family: 'Oriental',
    size: 100, price: 219.9, salePrice: 189.9, rating: 4.4, reviews: 49, tags: ['offer'],
    notes: { top: 'Maçã, bergamota, lavanda', heart: 'Gerânio, noz-moscada', base: 'Âmbar, tonka, patchouli' },
    description: 'Aromático e especiado, com ótima relação entre custo e desempenho.',
    bottle: { color: '#0a0a0a', liquid: '#8a8a8a', shape: 'square' },
  },
]

export const brands = [...new Set(products.map((p) => p.brand))].sort()
export const categories = ['Masculino', 'Feminino', 'Unissex']
export const families = [...new Set(products.map((p) => p.family))].sort()
