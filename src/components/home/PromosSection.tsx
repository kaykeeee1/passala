import { promoCards } from '../../data/home';
import { PromoCardItem } from '../ui/PromoCardItem';

interface PromosSectionProps {
  onViewAll?: () => void;
}

export function PromosSection({ onViewAll }: PromosSectionProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-[13px] font-semibold text-gray-900">Promoções Ativas</h2>
        <button
          type="button"
          onClick={onViewAll}
          className="text-[11px] text-orange-500 hover:underline"
        >
          Ver todas →
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {promoCards.map((item) => (
          <PromoCardItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
