import { Destination, ItineraryItem } from '@/models/destination';

const DESTINATIONS_KEY = 'trip_destinations_v1';
const ITINERARY_KEY = 'trip_itinerary_v1';

const defaultDestinations: Destination[] = [
  {
    id: 'hs1',
    name: 'Hạ Long',
    description: 'Vịnh biển kỳ quan với cảnh hoàng hôn lãng mạn.',
    type: 'Biển',
    location: 'Quảng Ninh',
    price: 1800000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1526481280690-348ab0d7c86c?auto=format&fit=crop&w=900&q=60',
    durationHours: 6,
    foodBudget: 450000,
    stayBudget: 850000,
    travelBudget: 500000,
  },
  {
    id: 'sapa1',
    name: 'Sapa',
    description: 'Núi rừng mờ sương, ruộng bậc thang tuyệt đẹp.',
    type: 'Núi',
    location: 'Lào Cai',
    price: 1500000,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1509952771545-eac8a1702358?auto=format&fit=crop&w=900&q=60',
    durationHours: 8,
    foodBudget: 400000,
    stayBudget: 650000,
    travelBudget: 450000,
  },
  {
    id: 'hanoi1',
    name: 'Hà Nội',
    description: 'Thủ đô văn hóa, lịch sử với 36 phố phường.',
    type: 'Thành phố',
    location: 'Hà Nội',
    price: 1200000,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=60',
    durationHours: 4,
    foodBudget: 350000,
    stayBudget: 600000,
    travelBudget: 320000,
  },
  {
    id: 'danang1',
    name: 'Đà Nẵng',
    description: 'Thành phố biển hiện đại, gần Hội An.',
    type: 'Biển',
    location: 'Đà Nẵng',
    price: 1600000,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1534233050645-2d9c1d1913ff?auto=format&fit=crop&w=900&q=60',
    durationHours: 7,
    foodBudget: 420000,
    stayBudget: 700000,
    travelBudget: 480000,
  },
];

export function getDestinations(): Destination[] {
  try {
    const raw = localStorage.getItem(DESTINATIONS_KEY);
    if (!raw) {
      localStorage.setItem(DESTINATIONS_KEY, JSON.stringify(defaultDestinations));
      return defaultDestinations;
    }
    const parsed = JSON.parse(raw) as Destination[];
    if (!Array.isArray(parsed)) throw new Error('Invalid');
    return parsed;
  } catch (e) {
    localStorage.setItem(DESTINATIONS_KEY, JSON.stringify(defaultDestinations));
    return defaultDestinations;
  }
}

export function saveDestinations(destinations: Destination[]) {
  localStorage.setItem(DESTINATIONS_KEY, JSON.stringify(destinations));
}

export function addDestination(destination: Destination) {
  const all = getDestinations();
  saveDestinations([...all, destination]);
}

export function updateDestination(destination: Destination) {
  const all = getDestinations();
  const updated = all.map((item) => (item.id === destination.id ? destination : item));
  saveDestinations(updated);
}

export function deleteDestination(id: string) {
  const all = getDestinations();
  saveDestinations(all.filter((item) => item.id !== id));
}

export function getItinerary(): ItineraryItem[] {
  try {
    const raw = localStorage.getItem(ITINERARY_KEY);
    if (!raw) {
      localStorage.setItem(ITINERARY_KEY, JSON.stringify([]));
      return [];
    }
    const parsed = JSON.parse(raw) as ItineraryItem[];
    if (!Array.isArray(parsed)) throw new Error('Invalid');
    return parsed;
  } catch (e) {
    localStorage.setItem(ITINERARY_KEY, JSON.stringify([]));
    return [];
  }
}

export function saveItinerary(list: ItineraryItem[]) {
  localStorage.setItem(ITINERARY_KEY, JSON.stringify(list));
}

export function addToItinerary(item: Destination) {
  const itinerary = getItinerary();
  const nextDay = itinerary.length ? Math.max(...itinerary.map((x) => x.day)) + 1 : 1;
  const exists = itinerary.find((x) => x.id === item.id);
  if (exists) return;
  saveItinerary([...itinerary, { ...item, day: nextDay }]);
}

export function removeFromItinerary(id: string) {
  saveItinerary(getItinerary().filter((item) => item.id !== id));
}

export function reorderItinerary(updated: ItineraryItem[]) {
  const normalized = updated.map((item, index) => ({ ...item, day: index + 1 }));
  saveItinerary(normalized);
}
