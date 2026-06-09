import { useState, useMemo } from 'react';
import { filterChips, nearbyStores } from '../../data/home';
import { StoreCardItem } from '../ui/StoreCardItem';

interface NearbyStoresProps {
  onViewMap?: () => void;
}

export function NearbyStores({ onViewMap }: NearbyStoresProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleStores = useMemo(() => {
    if (activeFilter === 'all') {
      return nearbyStores;
    }

    return nearbyStores.filter((store) => {
      if (activeFilter === 'near') {
        return parseFloat(store.distance.replace(',', '.')) <= 1.5;
      }
      if (activeFilter === 'offers') {
        return (store.offers ?? 0) >= 6;
      }
      if (activeFilter === 'open') {
        return store.isOpen;
      }
      return true;
    });
  }, [activeFilter]);

  return (
    <section>
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-[13px] font-semibold text-gray-900">Mercados Próximos</h2>
        <button
          type="button"
          onClick={onViewMap}
          className="text-[11px] text-orange-500 hover:underline"
        >
          Ver mapa →
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1.5 mb-3 scrollbar-hide">
        {filterChips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setActiveFilter(chip.id)}
            className={`flex-shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium border transition-colors whitespace-nowrap ${
              activeFilter === chip.id
                ? 'bg-orange-500 text-white border-orange-500'
                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
            }`}
          >
            <span role="img" aria-hidden="true">{chip.icon}</span>
            {chip.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4">
        {visibleStores.map((store) => (
          <StoreCardItem key={store.id} store={store} />
        ))}
      </div>
    </section>
  );
}
