import type { PromoCard, StoreCard, Category, FilterChip } from '../types';

export const featuredPromo = {
  emoji: '🥦',
  tag: 'Destaque da semana',
  name: 'Kit Hortifrúti Orgânico',
  store: 'Mercado Azul · 1,2 km',
  oldPrice: 54.27,
  newPrice: 38.9,
};

export const promoCards: PromoCard[] = [
  { id: '1', emoji: '🥩', store: 'Mercado Vale', oldPrice: 54.27, newPrice: 38.9, description: 'Picanha bovina 1kg' },
  { id: '2', emoji: '🧃', store: 'Mercado Novo', oldPrice: 12.32, newPrice: 8.9, description: 'Suco de laranja 1L' },
  { id: '3', emoji: '🍗', store: 'SuperMix', oldPrice: 31.2, newPrice: 21.5, description: 'Frango inteiro congelado' },
  { id: '4', emoji: '🧈', store: 'Mercado Especial', oldPrice: 50.22, newPrice: 36.49, description: 'Manteiga sem sal 200g' },
];

export const categories: Category[] = [
  { id: '1', icon: '🏪', label: 'Tipos de Mercados', bgColor: 'bg-amber-50', iconColor: 'text-amber-800' },
  { id: '2', icon: '🥗', label: 'Alimentícios', bgColor: 'bg-green-50', iconColor: 'text-green-800' },
  { id: '3', icon: '📦', label: 'Não Alimentícios', bgColor: 'bg-purple-50', iconColor: 'text-purple-800' },
];

export const filterChips: FilterChip[] = [
  { id: 'all', icon: '🏪', label: 'Todos' },
  { id: 'near', icon: '📍', label: 'Perto de mim' },
  { id: 'offers', icon: '⭐', label: 'Melhores ofertas' },
  { id: 'open', icon: '🕐', label: 'Abertos agora' },
];

export const nearbyStores: StoreCard[] = [
  { id: '1', emoji: '🏪', name: 'Mercado Azul', distance: '1,2 km', isOpen: true, rating: 4.8, offers: 12, address: 'Rua Central, 128' },
  { id: '2', emoji: '🛒', name: 'Atacado de Oferta', distance: '2,0 km', isOpen: true, rating: 4.5, offers: 8, address: 'Av. Brasil, 45' },
  { id: '3', emoji: '🥖', name: 'Padaria Pão Quente', distance: '0,8 km', isOpen: true, rating: 4.9, offers: 5, address: 'Rua das Flores, 20' },
  { id: '4', emoji: '🌽', name: 'Quitanda da Feira', distance: '1,5 km', isOpen: false, rating: 4.4, offers: 7, address: 'Praça Verde, 3' },
];
