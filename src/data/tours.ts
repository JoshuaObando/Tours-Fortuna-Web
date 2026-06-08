export interface Tour {
  id: string
  title: string
  titleEn: string
  category: string
  categoryEn: string
  description: string
  descriptionEn: string
  duration: string
  groupSize: string
  price: number
  image: string
  image2?: string
  image3?: string
  highlights: string[]
}

export const tours: Tour[] = [
  {
    id: 'night-hike',
    title: 'Caminata Nocturna',
    titleEn: 'Night Wildlife Hike',
    category: 'Vida Silvestre',
    categoryEn: 'Wildlife',
    description: 'Descubre los secretos del bosque tropical despues del anochecer. Ranas de cristal, perezosos, buhos y cientos de insectos que solo salen de noche.',
    descriptionEn: 'Discover the secrets of the tropical rainforest after dark. Glass frogs, sloths, owls and hundreds of insects that only come out at night.',
    duration: '3h',
    groupSize: 'Max 8',
    price: 60,
    image: 'https://images.pexels.com/photos/35924770/pexels-photo-35924770.jpeg',
    image2: 'https://images.pexels.com/photos/1444860/pexels-photo-1444860.jpeg',
    image3: 'https://images.pexels.com/photos/14714524/pexels-photo-14714524.jpeg',
    highlights: ['Ranas de cristal', 'Perezosos', 'Serpientes', 'Insectos nocturnos']
  },
  {
    id: 'birdwatching',
    title: 'Avistamiento de Aves',
    titleEn: 'Birdwatching Tour',
    category: 'Naturaleza',
    categoryEn: 'Nature',
    description: 'Costa Rica tiene mas de 850 especies de aves. Tucanes, quetzales, trogones y motmots te esperan en La Fortuna.',
    descriptionEn: 'Costa Rica is home to over 850 bird species. Toucans, quetzals, trogons and motmots await you in La Fortuna.',
    duration: '4h',
    groupSize: 'Max 6',
    price: 70,
    image: 'https://images.pexels.com/photos/30670233/pexels-photo-30670233.jpeg',
    image2: 'https://images.pexels.com/photos/17088729/pexels-photo-17088729.jpeg',
    image3: 'https://images.pexels.com/photos/26927082/pexels-photo-26927082.jpeg',
    highlights: ['Tucanes', 'Quetzales', 'Trogones', 'Colibries']
  },
  {
    id: 'arenal-volcano',
    title: 'Volcan Arenal',
    titleEn: 'Arenal Volcano Trek',
    category: 'Aventura',
    categoryEn: 'Adventure',
    description: 'Caminata por los campos de lava del volcan mas iconico de Costa Rica con vistas panoramicas increibles.',
    descriptionEn: 'Hike through the lava fields of Costa Rica\'s most iconic volcano with breathtaking panoramic views.',
    duration: '5h',
    groupSize: 'Max 8',
    price: 85,
    image: 'https://images.pexels.com/photos/2024534/pexels-photo-2024534.jpeg',
    image2: 'https://images.pexels.com/photos/18513998/pexels-photo-18513998.jpeg',
    image3: 'https://images.pexels.com/photos/29943339/pexels-photo-29943339.jpeg',
    highlights: ['Flora volcanica', 'Historia geologica']
  },
  {
    id: 'hanging-bridges',
    title: 'Puentes Colgantes',
    titleEn: 'Hanging Bridges Walk',
    category: 'Naturaleza',
    categoryEn: 'Nature',
    description: 'Camina sobre el dosel del bosque lluvioso en puentes suspendidos con vistas aereas espectaculares.',
    descriptionEn: 'Walk above the rainforest canopy on suspended bridges with spectacular aerial views of wildlife and vegetation.',
    duration: '3h',
    groupSize: 'Max 8',
    price: 55,
    image: 'https://images.pexels.com/photos/342861/pexels-photo-342861.jpeg',
    image2: 'https://images.pexels.com/photos/34854297/pexels-photo-34854297.jpeg',
    image3: 'https://images.pexels.com/photos/802379/pexels-photo-802379.jpeg',
    highlights: ['Vistas del dosel', 'Monos', 'Serpientes', 'Orquideas']
  },
  {
    id: 'waterfall',
    title: 'Catarata La Fortuna',
    titleEn: 'La Fortuna Waterfall',
    category: 'Aventura',
    categoryEn: 'Adventure',
    description: 'Hike hasta la impresionante Catarata La Fortuna de 70 metros, una de las cascadas mas fotografiadas de Centroamerica.',
    descriptionEn: 'Hike to the breathtaking 70-meter La Fortuna Waterfall, one of the most photographed cascades in Central America.',
    duration: '4h',
    groupSize: 'Max 10',
    price: 50,
    image: 'https://images.pexels.com/photos/29904529/pexels-photo-29904529.jpeg',
    image2: 'https://images.pexels.com/photos/32884474/pexels-photo-32884474.jpeg',
    image3: 'https://images.pexels.com/photos/12867066/pexels-photo-12867066.jpeg',
    highlights: ['Catarata 70m', 'Nado natural', 'Fauna tropical', 'Fotografia']
  }
]