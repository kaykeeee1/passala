type PriceComparison = {
  product: string;
  market: string;
  price: number;
  savings: number;
  unit: string;
};

const comparisons: PriceComparison[] = [
  { product: 'Arroz Agulha 5kg', market: 'Mercado Azul', price: 24.9, savings: 3.5, unit: 'kg' },
  { product: 'Leite Integral 1L', market: 'SuperMix', price: 5.29, savings: 1.1, unit: 'litro' },
  { product: 'Frango Congelado 1kg', market: 'Quitanda da Feira', price: 18.9, savings: 2.4, unit: 'kg' },
  { product: 'Café Torrado 500g', market: 'Mercado Novo', price: 17.8, savings: 2.0, unit: 'g' },
];

const bestDeal = [...comparisons].sort((a, b) => a.price - b.price)[0];

export function ComparePricesPage() {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-gray-100 px-4 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Compare</p>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">Comparação de preços</h1>
          </div>
          <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-semibold text-orange-700 dark:bg-slate-800 dark:text-orange-200">Mock</span>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 py-4 lg:px-6 xl:px-8">
        <section className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">Melhor oferta</p>
          <div className="mt-3 flex flex-col gap-2 rounded-3xl bg-orange-50 p-4 dark:bg-slate-800">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">{bestDeal.product}</p>
            <p className="text-[11px] text-gray-600 dark:text-slate-300">Menor preço encontrado em {bestDeal.market}</p>
            <div className="flex items-end justify-between gap-3">
              <span className="text-2xl font-bold text-orange-600">R$ {bestDeal.price.toFixed(2).replace('.', ',')}</span>
              <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-orange-700 dark:bg-slate-700 dark:text-orange-100">Economia de R$ {bestDeal.savings.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Produtos e mercados</p>
              <p className="text-[11px] text-gray-500 dark:text-slate-300">Comparação simulada com preços mockados.</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {comparisons.map((item) => (
              <article key={`${item.product}-${item.market}`} className="rounded-3xl border border-gray-100 bg-gray-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Produto</p>
                <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">{item.product}</p>

                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">Mercado</p>
                <p className="mt-1 text-sm text-gray-700 dark:text-slate-100">{item.market}</p>

                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">Menor preço</p>
                <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">R$ {item.price.toFixed(2).replace('.', ',')}</p>

                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">Economia</p>
                <p className="mt-1 text-sm font-semibold text-green-600 dark:text-emerald-300">R$ {item.savings.toFixed(2).replace('.', ',')}</p>

                <p className="mt-3 text-[10px] text-gray-400 dark:text-slate-400">Preço por {item.unit}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
