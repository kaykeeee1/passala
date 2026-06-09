import { useMemo, useState } from 'react';

const initialShoppingLists = [
  { id: '1', title: 'Compras semanais', items: 14, completed: 8 },
  { id: '2', title: 'Churrasco de domingo', items: 9, completed: 5 },
  { id: '3', title: 'Lanches rápidos', items: 7, completed: 3 },
];

export function ListsPage() {
  const [shoppingLists, setShoppingLists] = useState(initialShoppingLists);
  const [newListName, setNewListName] = useState('');

  const remainingLists = useMemo(
    () => shoppingLists.filter((list) => list.completed < list.items),
    [shoppingLists],
  );

  const handleAddList = () => {
    const title = newListName.trim();
    if (!title) {
      return;
    }

    setShoppingLists((current) => [
      { id: String(current.length + 1), title, items: 1, completed: 0 },
      ...current,
    ]);
    setNewListName('');
  };

  const handleComplete = (id: string) => {
    setShoppingLists((current) =>
      current.map((list) =>
        list.id === id
          ? { ...list, completed: Math.min(list.items, list.completed + 1) }
          : list,
      ),
    );
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Listas</p>
            <h1 className="text-lg font-bold text-gray-900">Suas listas de compras</h1>
          </div>
          <button
            type="button"
            onClick={handleAddList}
            className="text-[11px] text-orange-500 font-semibold"
          >
            Nova lista
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        <div className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
          <label className="block text-[11px] font-semibold text-gray-500 mb-2">Criar nova lista</label>
          <div className="flex gap-2">
            <input
              value={newListName}
              onChange={(event) => setNewListName(event.target.value)}
              className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              placeholder="Nome da lista"
            />
            <button
              type="button"
              onClick={handleAddList}
              className="rounded-3xl bg-orange-500 px-4 text-[11px] font-semibold text-white hover:bg-orange-600 transition-colors"
            >
              Adicionar
            </button>
          </div>
        </div>

        {shoppingLists.map((list) => (
          <article
            key={list.id}
            className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-gray-900">{list.title}</p>
                <p className="text-[11px] text-gray-500 mt-1">{list.completed} de {list.items} itens concluídos</p>
              </div>
              <button
                type="button"
                onClick={() => handleComplete(list.id)}
                className="rounded-full bg-orange-50 px-3 py-1.5 text-[11px] font-semibold text-orange-600 hover:bg-orange-100 transition-colors"
              >
                Marcar item
              </button>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-orange-500"
                style={{ width: `${Math.round((list.completed / list.items) * 100)}%` }}
              />
            </div>
          </article>
        ))}

        <div className="rounded-3xl bg-orange-50 border border-orange-100 p-4 text-[12px] text-orange-900">
          <p className="font-semibold">Dica</p>
          <p className="mt-1 text-[11px] text-orange-700">Use listas para agrupar promoções e economizar tempo no mercado.</p>
        </div>

        {remainingLists.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-white p-4 text-sm text-gray-500">
            Todas as listas estão completas. Parabéns!
          </div>
        ) : null}
      </div>
    </main>
  );
}
