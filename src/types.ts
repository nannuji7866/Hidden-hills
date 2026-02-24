export interface Room {
  id: string;
  name: string;
  price: number;
  image: string;
  amenities: string[];
}

export interface Bike {
  id: string;
  model: string;
  price: number;
  image: string;
  fuelPolicy: string;
  helmetIncluded: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'Rooms' | 'Campfire' | 'Bikes' | 'Views' | 'Guest moments';
}
