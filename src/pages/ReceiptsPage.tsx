import { useState } from 'react';
import { formatCurrency } from '../utils/format';

const receipts = [
  {
    id: '1',
    title: 'Mercado Azul',
    date: '02 jun',
    total: 124.78,
    status: 'Concluído',
    items: ['Arroz 5kg', 'Leite integral 1L', 'Frango 1kg'],
  },
  {
    id: '2',
    title: 'SuperMix',
    date: '30 mai',
    total: 78.22,
    status: 'Concluído',
    items: ['Pão de forma', 'Café 500g', 'Ovos 12 unidades'],
  },
  {
    id: '3',
    title: 'Quitanda da Feira',
    date: '27 mai',
    total: 92.45,
    status: 'Pendente',
    items: ['Banana', 'Tomate', 'Alface', 'Cenoura'],
  },
];

export function ReceiptsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Recibos</p>
            <h1 className="text-lg font-bold text-gray-900">Histórico de compras</h1>
          </div>
          <button type="button" className="text-[11px] text-orange-500 hover:underline">Exportar</button>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        {receipts.map((receipt) => (
          <article
            key={receipt.id}
            className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <button
              type="button"
              onClick={() => setExpandedId(expandedId === receipt.id ? null : receipt.id)}
              className="w-full text-left"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{receipt.title}</p>
                  <p className="text-[11px] text-gray-500 mt-1">{receipt.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(receipt.total)}</p>
                  <p className={`text-[11px] ${receipt.status === 'Concluído' ? 'text-green-600' : 'text-orange-600'}`}>
                    {receipt.status}
                  </p>
                </div>
              </div>
            </button>
            {expandedId === receipt.id ? (
              <div className="mt-4 rounded-3xl bg-orange-50 p-3 text-[11px] text-orange-950">
                <p className="font-semibold">Itens no recibo</p>
                <ul className="mt-2 space-y-1">
                  {receipt.items.map((item) => (
                    <li key={item} className="flex items-center justify-between gap-2">
                      <span>{item}</span>
                      <span className="text-[10px] text-orange-700">verificado</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </main>
  );
}
