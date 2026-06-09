import type { PromoCard } from '../../types';
import { formatCurrency, calcDiscount } from '../../utils/format';

interface PromoCardProps {
  item: PromoCard;
}

export function PromoCardItem({ item }: PromoCardProps) {
  const discount = calcDiscount(item.oldPrice, item.newPrice);

  return (
    <article className="bg-white rounded-xl overflow-hidden border border-gray-100 cursor-pointer hover:shadow-sm transition-shadow active:scale-[0.98]">
      {/* Image area */}
      <div className="w-full h-[72px] bg-gray-50 flex items-center justify-center text-3xl select-none">
        {item.emoji}
      </div>

      {/* Info */}
      <div className="p-2">
        <p className="text-[9px] text-gray-400 mb-0.5 truncate">{item.store}</p>
        <p className="text-[9px] text-gray-400 line-through">{formatCurrency(item.oldPrice)}</p>
        <p className="text-[13px] font-bold text-red-500">{formatCurrency(item.newPrice)}</p>
        <p className="text-[10px] text-gray-500 mt-0.5 leading-tight line-clamp-2">{item.description}</p>
        <span className="inline-block mt-1 bg-amber-50 text-amber-800 text-[9px] font-semibold px-1.5 py-0.5 rounded">
          −{discount}%
        </span>
      </div>
    </article>
  );
}
