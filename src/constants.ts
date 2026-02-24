import { Room, Bike, Testimonial, GalleryItem } from './types';

export const ROOMS: Room[] = [
  {
    id: '1',
    name: 'Mountain View Suite',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
    amenities: ['King Size Bed', 'Private Balcony', 'Hot Water', 'Wi-Fi']
  },
  {
    id: '2',
    name: 'Pine Forest Cottage',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    amenities: ['Fireplace', 'Garden Access', 'Breakfast Included', 'Mountain View']
  },
  {
    id: '3',
    name: 'Cozy Attic Room',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    amenities: ['Skylight', 'Queen Bed', 'Work Desk', 'Tea/Coffee Maker']
  }
];

export const BIKES: Bike[] = [
  {
    id: '1',
    model: 'Royal Enfield Himalayan',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800',
    fuelPolicy: 'Full to Full',
    helmetIncluded: true
  },
  {
    id: '2',
    model: 'KTM Adventure 390',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
    fuelPolicy: 'Full to Full',
    helmetIncluded: true
  },
  {
    id: '3',
    model: 'Hero Xpulse 200',
    price: 1000,
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800',
    fuelPolicy: 'Full to Full',
    helmetIncluded: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Arjun Sharma',
    rating: 5,
    text: 'The best homestay experience in Chamba. The bonfire nights were magical and the bike rental made exploring so easy!',
    image: 'https://i.pravatar.cc/150?u=arjun'
  },
  {
    id: '2',
    name: 'Priya Verma',
    rating: 5,
    text: 'Waking up to the mountain views was a dream. The hospitality is unmatched. Highly recommend the Himalayan ride!',
    image: 'https://i.pravatar.cc/150?u=priya'
  },
  {
    id: '3',
    name: 'Rahul Gupta',
    rating: 4,
    text: 'Great vibes, clean rooms, and amazing food. The campfire setup is perfect for groups.',
    image: 'https://i.pravatar.cc/150?u=rahul'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800', category: 'Views' },
  { id: '2', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800', category: 'Rooms' },
  { id: '3', url: 'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&q=80&w=800', category: 'Campfire' },
  { id: '4', url: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800', category: 'Bikes' },
  { id: '5', url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800', category: 'Views' },
  { id: '6', url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800', category: 'Guest moments' },
];
