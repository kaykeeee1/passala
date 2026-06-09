import { Store } from 'lucide-react';
import { formatCurrency, calcDiscount } from '../../utils/format';
import { featuredPromo } from '../../data/home';

interface FeaturedPromoProps {
  onViewStore?: () => void;
}

export function FeaturedPromo({ onViewStore }: FeaturedPromoProps) {
  const discount = calcDiscount(featuredPromo.oldPrice, featuredPromo.newPrice);

  return (
    <article
      onClick={onViewStore}
      role={onViewStore ? 'button' : undefined}
      className="bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer hover:shadow-sm transition-shadow active:scale-[0.99]"
    >
      <div className="w-full h-[110px] bg-amber-50 flex items-center justify-center text-5xl select-none">
        {featuredPromo.emoji}
      </div>
      <div className="p-3">
        <p className="text-[9px] font-semibold text-orange-500 uppercase tracking-wider mb-1">
          {featuredPromo.tag}
        </p>
        <p className="text-[14px] font-bold text-gray-900">{featuredPromo.name}</p>
        <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-1">
          <Store size={12} aria-hidden="true" />
          <span>{featuredPromo.store}</span>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-[11px] text-gray-400 line-through">{formatCurrency(featuredPromo.oldPrice)}</span>
          <span className="text-[18px] font-bold text-red-500">{formatCurrency(featuredPromo.newPrice)}</span>
          <span className="bg-green-100 text-green-800 text-[10px] font-semibold px-2 py-0.5 rounded">
            −{discount}%
          </span>
        </div>
        {onViewStore ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onViewStore();
            }}
            className="mt-3 w-full rounded-2xl bg-orange-500 text-white text-[11px] font-semibold py-2 hover:bg-orange-600 transition-colors"
          >
            Ver loja
          </button>
        ) : null}
      </div>
    </article>
  );
}
