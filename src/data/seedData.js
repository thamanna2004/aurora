export const SEED_ROOMS = [
  {
    id: 1,
    name: 'Celestial Suite',
    description:
      'Perched at the highest ridge of our reserve, this suite features a double-layer geodesic glass dome offering uninterrupted views of the Northern Lights. Crafted with brushed brass and dark walnut accents, it boasts a private cedar hot tub, floating king-size bed, and automated stargazing telescopes.',
    category: 'Signature Suite',
    price: 650,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    maxGuests: 2,
    amenities: [
      'Geodesic Glass Stargazing Dome',
      'Private Outdoor Heated Cedar Hot Tub',
      'Premium Smart Telescope & Sky Map',
      'Heated Travertine Flooring',
      'iPad Room Concierge Control',
      'Artisanal Champagne & Caviar Fridge',
    ],
    size: 850,
  },
  {
    id: 2,
    name: 'Aurora Panorama Suite',
    description:
      'Immerse yourself in nature with a dual-height glass facade that makes the forest feel a touch away. Features a suspended stone fireplace, private herbal steam room, cozy sunken lounge, and state-of-the-art climate controls designed to maximize warmth and visual wonder.',
    category: 'Luxury Suite',
    price: 950,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    maxGuests: 3,
    amenities: [
      'Dual-Height Heated Glass Wall',
      'Suspended Basalt Stone Fireplace',
      'Private In-Suite Cedar Sauna & Steam Room',
      'Interactive Ambient Lighting System',
      'Complimentary Aurora Night Photography Gear',
      '24/7 Butler Service',
    ],
    size: 1100,
  },
  {
    id: 3,
    name: 'Royal Aurora Penthouse',
    description:
      'The pinnacle of global high-end travel. Located in its own secluded enclave with a private glass lift. Experience 360-degree glass views, an expansive wrap-around heated deck with infinity pool, custom grand piano, professional chef-in-residence kitchen, and private helicopter landing privileges.',
    category: 'Presidential Penthouse',
    price: 2400,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    maxGuests: 6,
    amenities: [
      'Private Glass Lift & Helipad Access',
      '360-Degree Aurora View Deck',
      'Heated Infinity Edge Plunge Pool',
      'Private Michelin-Star Chef Dining Experience',
      'Bang & Olufsen Bespoke Audio System',
      'Elite Sommelier Curated Wine Cellar',
    ],
    size: 2600,
  },
  {
    id: 4,
    name: 'Solstice Sanctuary',
    description:
      'Designed in cooperation with leading architects, the Solstice Sanctuary blends minimalist Scandinavian design with supreme comfort. Enjoy a floor-to-ceiling forest view, bespoke linen bedding, stone-crafted freestanding tub, and a private timber deck perfect for meditation.',
    category: 'Deluxe Suite',
    price: 450,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    maxGuests: 2,
    amenities: [
      'Floor-to-Ceiling Forest Views',
      'Stone Freestanding Luxury Soaking Tub',
      'Hand-woven Organic Linen Bedding',
      'Bespoke Herbal Aromatherapy Station',
      'Nordic Drip Coffee & Tea Bar',
      'Private Meditation Timber Deck',
    ],
    size: 600,
  },
];

export const SEED_USERS = [
  {
    id: 1,
    email: 'admin@aurora.com',
    password: 'admin123',
    name: 'Aurora Manager',
    role: 'admin',
    phone: '+1 (555) 019-9000',
    preferences: { department: 'Front Desk', notifications: true },
  },
  {
    id: 2,
    email: 'guest@aurora.com',
    password: 'guest123',
    name: 'Celeste Starwood',
    role: 'user',
    phone: '+1 (555) 014-4321',
    preferences: { pillowMenu: 'Memory Foam', dietary: 'Vegan', favoriteRoom: 'Celestial Suite' },
  },
];

export function createSeedBooking() {
  const checkInDate = new Date();
  checkInDate.setDate(checkInDate.getDate() + 5);
  const checkOutDate = new Date();
  checkOutDate.setDate(checkOutDate.getDate() + 8);

  return {
    id: 1,
    userId: 2,
    roomId: 1,
    checkIn: checkInDate.toISOString().split('T')[0],
    checkOut: checkOutDate.toISOString().split('T')[0],
    guests: 2,
    totalAmount: 650 * 3,
    status: 'confirmed',
    specialRequests:
      'We are celebrating our 5th anniversary! A bottle of chilled champagne upon arrival would be wonderful.',
    roomName: 'Celestial Suite',
    roomImage: SEED_ROOMS[0].image,
    roomCategory: 'Signature Suite',
    userName: 'Celeste Starwood',
    userEmail: 'guest@aurora.com',
  };
}
