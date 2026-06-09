import { MapPin, Star } from 'lucide-react';
import type { StoreCard } from '../../types';

interface StoreCardProps {
  store: StoreCard;
  onViewOffers?: () => void;
}

export function StoreCardItem({ store, onViewOffers }: StoreCardProps) {
  return (
    <article className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="w-full h-16 bg-gray-50 flex items-center justify-center text-[26px] select-none">
        {store.emoji}
      </div>
      <div className="p-2 pb-0">
        <p className="text-[11px] font-semibold text-gray-900 truncate">{store.name}</p>
        <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-0.5">
          <MapPin size={11} aria-hidden="true" />
          <span>{store.distance}</span>
          <span>·</span>
          <span className={store.isOpen ? 'text-green-600' : 'text-red-500'}>
            {store.isOpen ? 'Aberto' : 'Fechado'}
          </span>
        </div>
        {store.rating ? (
          <div className="mt-2 flex items-center gap-1 text-[10px] text-gray-500">
            <Star size={11} className="text-yellow-500" aria-hidden="true" />
            <span>{store.rating.toFixed(1)}</span>
            <span>• {store.offers ?? 0} ofertas</span>
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onViewOffers}
        className="mt-2 w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white text-[11px] font-semibold py-1.5 transition-colors"
      >
        Ver ofertas
      </button>
    </article>
  );
}
