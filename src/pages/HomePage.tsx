import { FeaturedPromo } from '../components/home/FeaturedPromo';
import { PromosSection } from '../components/home/PromosSection';
import { Categories } from '../components/home/Categories';
import { NearbyStores } from '../components/home/NearbyStores';
import { promoCards, nearbyStores } from '../data/home';

type ScreenId = 'home' | 'stores' | 'lists' | 'receipts' | 'menu';

interface HomePageProps {
  searchQuery: string;
  onNavigate: (page: ScreenId) => void;
}

export function HomePage({ searchQuery, onNavigate }: HomePageProps) {
  const trimmedSearch = searchQuery.trim().toLowerCase();
  const promoResults = promoCards.filter((promo) =>
    [promo.store, promo.description].some((value) => value.toLowerCase().includes(trimmedSearch)),
  );
  const storeResults = nearbyStores.filter((store) =>
    [store.name, store.address ?? '', store.distance].some((value) => value.toLowerCase().includes(trimmedSearch)),
  );

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-center text-[11px] font-semibold py-2 px-4 tracking-wide">
        🔥 PROMOÇÕES ATIVAS AGORA — Economize até 40%
      </div>

      <div className="flex flex-col gap-4 px-4 pt-3 pb-6">
        <FeaturedPromo onViewStore={() => onNavigate('stores')} />
        <PromosSection onViewAll={() => onNavigate('stores')} />
        <Categories onSelectCategory={() => onNavigate('stores')} />
        <NearbyStores onViewMap={() => onNavigate('stores')} />

        {trimmedSearch.length > 0 ? (
          <section className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
            <h2 className="text-[13px] font-semibold text-gray-900 mb-3">Resultados para "{searchQuery}"</h2>
            {promoResults.length === 0 && storeResults.length === 0 ? (
              <p className="text-[12px] text-gray-500">Nenhum resultado encontrado. Tente outra palavra-chave.</p>
            ) : (
              <div className="space-y-3">
                {promoResults.length > 0 ? (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-2">Promoções</p>
                    <div className="grid grid-cols-2 gap-2">
                      {promoResults.map((promo) => (
                        <article key={promo.id} className="rounded-3xl border border-gray-100 bg-amber-50 p-3 text-xs">
                          <p className="font-semibold text-gray-900">{promo.description}</p>
                          <p className="mt-1 text-[11px] text-gray-700">{promo.store}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : null}

                {storeResults.length > 0 ? (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-2">Mercados</p>
                    <div className="space-y-2">
                      {storeResults.map((store) => (
                        <button
                          key={store.id}
                          type="button"
                          onClick={() => onNavigate('stores')}
                          className="w-full rounded-3xl border border-gray-100 bg-white p-3 text-left hover:bg-gray-50"
                        >
                          <p className="font-semibold text-gray-900">{store.name}</p>
                          <p className="text-[11px] text-gray-500">{store.distance} • {store.address}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </section>
        ) : null}
      </div>
    </main>
  );
}
