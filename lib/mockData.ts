export interface Room {
  id: string;
  name: string;
  type: 'room' | 'tent';
  price: number;
  capacity: number;
  bedding: string;
  amenities: string[];
  image: string;
  featured: boolean;
  description: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  image: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'room' | 'tent' | 'amenities' | 'landscape';
}

export interface Booking {
  id: string;
  guestName: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  specialRequests: string;
  status: 'pending' | 'confirmed' | 'completed';
  createdAt: string;
}

export interface SiteContent {
  hotelName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroTagline: string;
  aboutTitle: string;
  aboutBody: string;
  aboutSecondary: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  website: string;
}

export const rooms: Room[] = [
  {
    id: '1',
    name: 'Deluxe Mountain View',
    type: 'room',
    price: 3500,
    capacity: 2,
    bedding: 'King Bed',
    featured: true,
    description: 'Spacious room with stunning mountain views, modern amenities',
    amenities: ['WiFi', 'Hot Water', 'Heater', 'Valley View', 'Wooden Flooring', 'Attached Bathroom'],
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&h=650&fit=crop',
  },
  {
    id: '2',
    name: 'Premium Twin Room',
    type: 'room',
    price: 2800,
    capacity: 2,
    bedding: 'Twin Beds',
    featured: true,
    description: 'Elegant twin room perfect for friends or colleagues',
    amenities: ['WiFi', 'Hot Water', 'Heater', 'Balcony', 'Room Service', 'Attached Bathroom'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&h=650&fit=crop',
  },
  {
    id: '3',
    name: 'Comfort Standard Room',
    type: 'room',
    price: 2200,
    capacity: 2,
    bedding: 'Double Bed',
    featured: false,
    description: 'Cozy room with essential amenities for comfortable stay',
    amenities: ['WiFi', 'Hot Water', 'Heater', 'Attached Bathroom', 'Fresh Linens'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&h=650&fit=crop',
  },
  {
    id: '4',
    name: 'Family Suite',
    type: 'room',
    price: 5500,
    capacity: 4,
    bedding: 'King + Twin Beds',
    featured: true,
    description: 'Spacious suite ideal for families with living area',
    amenities: ['WiFi', 'Hot Water', 'Heater', 'Living Area', 'Valley View', 'Family Room Service', 'Kitchenette'],
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=900&h=650&fit=crop',
  },
  {
    id: '5',
    name: 'Luxury Tent Stay',
    type: 'tent',
    price: 2000,
    capacity: 2,
    bedding: 'Comfortable Beds',
    featured: true,
    description: 'Premium glamping experience with all modern comfort',
    amenities: ['WiFi', 'Hot Water', 'Heating', 'Nature View', 'Private Deck', 'Attached Bath'],
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&h=650&fit=crop',
  },
  {
    id: '6',
    name: 'Adventure Tent',
    type: 'tent',
    price: 1500,
    capacity: 2,
    bedding: 'Twin Beds',
    featured: false,
    description: 'Classic camping tent experience with modern facilities',
    amenities: ['WiFi', 'Heating', 'Nature View', 'Communal Bath', 'Bonfire Area'],
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=900&h=650&fit=crop',
  },
];

export const amenities: Amenity[] = [
  {
    id: '1',
    name: 'High-Speed WiFi',
    icon: 'Wifi',
    description: 'Stay connected with reliable internet throughout the property',
  },
  {
    id: '2',
    name: 'Hot Water 24/7',
    icon: 'Droplets',
    description: 'Warm, hot water available round the clock',
  },
  {
    id: '3',
    name: 'Parking Facility',
    icon: 'Car',
    description: 'Secure parking space for your vehicles',
  },
  {
    id: '4',
    name: 'Mountain View',
    icon: 'Mountain',
    description: 'Breathtaking views of Kupwara mountains',
  },
  {
    id: '5',
    name: 'Room Service',
    icon: 'Bell',
    description: 'Professional in-room dining service available',
  },
  {
    id: '6',
    name: 'Family Friendly',
    icon: 'Users',
    description: 'Perfect accommodation for families with children',
  },
  {
    id: '7',
    name: 'Adventure Activities',
    icon: 'Activity',
    description: 'Hiking, trekking, and local exploration',
  },
  {
    id: '8',
    name: 'Bonfire & Seating',
    icon: 'Flame',
    description: 'Cozy outdoor spaces for evening gatherings',
  },
];

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Absolutely wonderful stay! The hospitality was exceptional and the views are breathtaking. We felt like home away from home.',
    date: '2 weeks ago',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop',
  },
  {
    id: '2',
    name: 'Priya Singh',
    rating: 5,
    text: 'Best vacation decision ever! The tent stay was luxurious yet authentic. Perfect blend of comfort and nature.',
    date: '1 month ago',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop',
  },
  {
    id: '3',
    name: 'Ahmed Malik',
    rating: 4,
    text: 'Great location, clean rooms, and friendly staff. Food was delicious. Would definitely recommend to friends.',
    date: '1 month ago',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&fit=crop',
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    rating: 5,
    text: 'The views are stunning! Every morning felt like paradise. Staff was helpful and rooms were immaculate.',
    date: '2 months ago',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&h=160&fit=crop',
  },
  {
    id: '5',
    name: 'Marco Rossi',
    rating: 5,
    text: 'Amazing experience! First time in Kupwara and this place made it unforgettable. Highly recommended!',
    date: '2 months ago',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop',
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&h=900&fit=crop',
    alt: 'Deluxe Room',
    category: 'room',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&h=650&fit=crop',
    alt: 'Luxury Tent',
    category: 'tent',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&h=900&fit=crop',
    alt: 'Hotel Exterior',
    category: 'amenities',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&h=650&fit=crop',
    alt: 'Lobby Seating',
    category: 'amenities',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=900&h=900&fit=crop',
    alt: 'Premium Suite',
    category: 'room',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&h=650&fit=crop',
    alt: 'Twin Room',
    category: 'room',
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=900&h=900&fit=crop',
    alt: 'Tent Area',
    category: 'tent',
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=900&h=650&fit=crop',
    alt: 'Comfort Room',
    category: 'room',
  },
];

export const faqs = [
  {
    id: '1',
    question: 'What is the check-in and check-out time?',
    answer: 'Check-in is from 2:00 PM and check-out is at 11:00 AM. Early check-in and late check-out are subject to availability and may incur additional charges.',
  },
  {
    id: '2',
    question: 'Is WiFi available in all rooms?',
    answer: 'Yes, high-speed WiFi is available throughout the property at no additional cost. Contact our staff if you face any connectivity issues.',
  },
  {
    id: '3',
    question: 'Can I cancel my booking?',
    answer: 'Cancellations made 7 days before check-in receive a full refund. Cancellations within 7 days may have a 50% deduction. No-show bookings are non-refundable.',
  },
  {
    id: '4',
    question: 'Are children allowed?',
    answer: 'Absolutely! We are family-friendly. Children stay free in our Family Suite. Cots are available for additional charges.',
  },
  {
    id: '5',
    question: 'What is your tent stay experience like?',
    answer: 'Our luxury tent stays offer modern amenities including heating, WiFi, and attached bathrooms. Tents provide an immersive nature experience without compromising comfort.',
  },
  {
    id: '6',
    question: 'Do you provide meals?',
    answer: 'Room service and meal packages are available upon request. We offer traditional Kupwara cuisine and continental options. Contact us for customized meal plans.',
  },
  {
    id: '7',
    question: 'What activities are available?',
    answer: 'Guests can enjoy hiking, trekking, local sightseeing tours, bonfire evenings, and nature photography. Our staff can arrange guided tours and adventure activities.',
  },
  {
    id: '8',
    question: 'Is parking secure?',
    answer: 'Yes, we offer secure parking facility with CCTV monitoring. Parking is complimentary for all guests.',
  },
];

export const contactInfo = {
  phone: '+91 98765 43210',
  whatsapp: '+91 98765 43210',
  email: 'info@kupwarastay.com',
  address: 'Kupwara Valley, District Kupwara, Jammu & Kashmir 193222',
  website: 'www.kupwarastay.com',
};

export const heroContent = {
  title: 'Kupwara Stay',
  subtitle: 'Rooms, tents, and warm hospitality in Kupwara',
  tagline: 'Premium rooms and tents in Kupwara',
};

export const siteContent: SiteContent = {
  hotelName: 'Kupwara Stay',
  heroTitle: heroContent.title,
  heroSubtitle: heroContent.subtitle,
  heroTagline: heroContent.tagline,
  aboutTitle: 'Your Perfect Getaway Awaits',
  aboutBody:
    'Nestled in the heart of Kupwara, our guest house offers an unforgettable escape from the hustle and bustle of city life. Whether you seek adventure, relaxation, or quality time with loved ones, we provide the perfect setting.',
  aboutSecondary:
    'With thoughtfully designed rooms and luxury tents, each space is crafted to provide maximum comfort while maintaining the authentic charm of Kupwara.',
  phone: contactInfo.phone,
  whatsapp: contactInfo.whatsapp,
  email: contactInfo.email,
  address: contactInfo.address,
  website: contactInfo.website,
};

export const mockBookings: Booking[] = [
  {
    id: 'BK-1001',
    guestName: 'Aisha Khan',
    phone: '+91 70061 23456',
    checkIn: '2026-06-12',
    checkOut: '2026-06-15',
    guests: 2,
    roomType: 'Deluxe Mountain View',
    specialRequests: 'Quiet room with valley view',
    status: 'confirmed',
    createdAt: '2026-05-25',
  },
  {
    id: 'BK-1002',
    guestName: 'Vikram Mehta',
    phone: '+91 98711 22334',
    checkIn: '2026-06-20',
    checkOut: '2026-06-22',
    guests: 4,
    roomType: 'Family Suite',
    specialRequests: 'Dinner package requested',
    status: 'pending',
    createdAt: '2026-05-28',
  },
  {
    id: 'BK-1003',
    guestName: 'Nadia Mir',
    phone: '+91 88990 44556',
    checkIn: '2026-07-02',
    checkOut: '2026-07-04',
    guests: 2,
    roomType: 'Luxury Tent Stay',
    specialRequests: 'Bonfire seating',
    status: 'completed',
    createdAt: '2026-05-18',
  },
];
