export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  type: 'cover' | 'problem' | 'idea' | 'journey' | 'atlas' | 'country' | 'drink' | 'passport' | 'stories' | 'final';
}

export interface CoffeeRegion {
  id: string;
  name: string;
  nameRu: string;
  coordinates: { x: number; y: number }; // Percentage values for mapping
  altitude: string;
  climate: string;
  descriptors: string[];
  farmerName: string;
  farmerTitle: string;
  farmerBio: string;
  originDetails: string;
  mapLabelOffset?: { x: number; y: number };
}

export interface CoffeeDrink {
  id: string;
  name: string;
  price: number;
  description: string;
  descriptors: string[];
  notes: string;
  image: string;
}

export interface UpsellItem {
  id: string;
  name: string;
  price: number;
  icon: string;
}
