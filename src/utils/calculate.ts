import { ItineraryItem } from '@/models/destination';

export interface BudgetSummary {
  food: number;
  stay: number;
  travel: number;
  total: number;
}

export function calculateBudget(items: ItineraryItem[]): BudgetSummary {
  const food = items.reduce((sum, item) => sum + item.foodBudget, 0);
  const stay = items.reduce((sum, item) => sum + item.stayBudget, 0);
  const travel = items.reduce((sum, item) => sum + item.travelBudget, 0);
  const total = food + stay + travel;
  return { food, stay, travel, total };
}

export function calculateTravelTime(items: ItineraryItem[]): number {
  if (!items.length) return 0;
  return items.length * 1.5; // 1.5 giờ mỗi chặng trung bình
}

export function calculateVisitTime(items: ItineraryItem[]): number {
  return items.reduce((sum, item) => sum + item.durationHours, 0);
}
