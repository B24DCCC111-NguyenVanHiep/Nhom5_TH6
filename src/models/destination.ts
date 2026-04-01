export type DestinationType = 'Biển' | 'Núi' | 'Thành phố';

export interface Destination {
  id: string;
  name: string;
  description: string;
  type: DestinationType;
  location: string;
  price: number;
  rating: number;
  image: string;
  durationHours: number;
  foodBudget: number;
  stayBudget: number;
  travelBudget: number;
}

export interface ItineraryItem extends Destination {
  day: number;
}
