export interface PromoCard {
  id: string;
  emoji: string;
  store: string;
  oldPrice: number;
  newPrice: number;
  description: string;
}

export interface StoreCard {
  id: string;
  emoji: string;
  name: string;
  distance: string;
  isOpen: boolean;
  rating?: number;
  offers?: number;
  address?: string;
}

export interface Category {
  id: string;
  icon: string;
  label: string;
  bgColor: string;
  iconColor: string;
}

export interface FilterChip {
  id: string;
  icon: string;
  label: string;
}
