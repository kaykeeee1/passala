import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { nearbyStores } from '../data/home';
import { StoreCardItem } from '../components/ui/StoreCardItem';

export function StoresPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStores = useMemo(
    () => nearbyStores.filter((store) =>
      [store.name, store.address ?? '', store.distance]
        .join(' ')
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
    ),
    [searchTerm],
  );

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Mercados</p>
            <h1 className="text-lg font-bold text-gray-900">Encontre o melhor preço perto de você</h1>
          </div>
          <button type="button" className="text-[11px] text-orange-500 hover:underline">Filtrar →</button>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 pt-4 pb-6">
        <div className="rounded-3xl border border-gray-200 bg-white px-4 py-3 flex items-center gap-3">
          <Search size={18} className="text-gray-400" aria-hidden="true" />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full bg-transparent text-sm text-gray-900 outline-none"
            placeholder="Buscar mercados, endereços ou ofertas"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4">
          {filteredStores.map((store) => (
            <StoreCardItem key={store.id} store={store} onViewOffers={() => {}} />
          ))}
        </div>

        {filteredStores.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-white p-4 text-sm text-gray-500">
            Nenhum mercado encontrado. Tente outro termo de busca.
          </div>
        ) : null}
      </div>
    </main>
  );
}
