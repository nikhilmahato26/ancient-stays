const img = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const STAYCATIONS = [
  {
    id: 'lake-view',
    title: 'Lake View Resorts',
    sub: 'Serene waterside escapes',
    image: img('photo-1582719508461-905c673771fd'),
  },
  {
    id: 'mountain',
    title: 'Mountain Retreats',
    sub: 'Above the clouds',
    image: img('photo-1464822759023-fed622ff2c3b'),
  },
  {
    id: 'treehouse',
    title: 'Tree Houses',
    sub: 'Canopy living',
    image: img('photo-1520250497591-112f2f40a3f4'),
  },
  {
    id: 'villas',
    title: 'Luxury Villas',
    sub: 'Private & exclusive',
    image: img('photo-1613490493576-7fde63acd811'),
  },
  {
    id: 'plantation',
    title: 'Plantation Stays',
    sub: 'Among spice & tea',
    image: img('photo-1542314831-068cd1dbfeeb'),
  },
  {
    id: 'honeymoon',
    title: 'Honeymoon Resorts',
    sub: 'Romance, reimagined',
    image: img('photo-1571896349842-33c89424de2d'),
  },
];

export const PACKAGES = {
  Kerala: [
    {
      id: 'munnar-escape',
      title: 'Munnar Escape',
      days: '3 Days · 2 Nights',
      price: 14999,
      rating: 4.9,
      highlights: ['Tea garden stay', 'Eravikulam Park', 'Spice walk'],
      image: img('photo-1601780984549-b95b66e0a7e4'),
    },
    {
      id: 'kerala-honeymoon',
      title: 'Kerala Honeymoon',
      days: '5 Days · 4 Nights',
      price: 28999,
      rating: 5.0,
      highlights: ['Private houseboat', 'Candle-lit dinner', 'Couple spa'],
      image: img('photo-1571896349842-33c89424de2d'),
    },
    {
      id: 'backwater',
      title: 'Backwater Experience',
      days: '2 Days · 1 Night',
      price: 11999,
      rating: 4.8,
      highlights: ['Alleppey kettuvallam', 'Village canals', 'Onboard chef'],
      image: img('photo-1593693411515-c20261bcad6e'),
    },
    {
      id: 'wayanad',
      title: 'Wayanad Retreat',
      days: '4 Days · 3 Nights',
      price: 19999,
      rating: 4.8,
      highlights: ['Edakkal caves', 'Bamboo rafting', 'Plantation resort'],
      image: img('photo-1544735716-392fe2489ffa'),
    },
    {
      id: 'luxury-kerala',
      title: 'Luxury Kerala Tour',
      days: '7 Days · 6 Nights',
      price: 49999,
      rating: 5.0,
      highlights: ['Munnar + Alleppey + Kovalam', '5-star stays', 'Private car'],
      image: img('photo-1602216056096-3b40cc0c9944'),
    },
  ],
  'Tamil Nadu': [
    {
      id: 'ooty-getaway',
      title: 'Ooty Getaway',
      days: '3 Days · 2 Nights',
      price: 13999,
      rating: 4.7,
      highlights: ['Nilgiri toy train', 'Botanical gardens', 'Tea museum'],
      image: img('photo-1593181629936-11c609b8db9b'),
    },
    {
      id: 'kodaikanal-escape',
      title: 'Kodaikanal Escape',
      days: '3 Days · 2 Nights',
      price: 13499,
      rating: 4.6,
      highlights: ['Star lake boating', 'Pillar rocks', 'Pine forest walk'],
      image: img('photo-1469474968028-56623f02e42e'),
    },
  ],
};

export const GALLERY = [
  'photo-1602216056096-3b40cc0c9944',
  'photo-1593693411515-c20261bcad6e',
  'photo-1542314831-068cd1dbfeeb',
  'photo-1512343879784-a960bf40e7f2',
  'photo-1571003123894-1f0594d2b5d9',
  'photo-1520250497591-112f2f40a3f4',
  'photo-1507525428034-b723cf961d3e',
  'photo-1544735716-392fe2489ffa',
  'photo-1601780984549-b95b66e0a7e4',
  'photo-1535827841776-24afc1e255ac',
].map(
  (id, i) => ({
    id,
    src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`,
    tall: i % 3 === 0,
  })
);
