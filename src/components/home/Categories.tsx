import { ChevronRight } from 'lucide-react';
import { categories } from '../../data/home';

interface CategoriesProps {
  onSelectCategory?: (categoryId: string) => void;
}

export function Categories({ onSelectCategory }: CategoriesProps) {
  return (
    <section>
      <h2 className="text-[13px] font-semibold text-gray-900 mb-2.5">Categorias</h2>
      <div className="rounded-xl overflow-hidden border border-gray-100">
        {categories.map((cat, i) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory?.(cat.id)}
            className={`w-full bg-white flex items-center justify-between px-3.5 py-3 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors ${
              i < categories.length - 1 ? 'border-b border-gray-100' : ''
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-base ${cat.bgColor} ${cat.iconColor}`}>
                {cat.icon}
              </div>
              <span className="text-[13px] font-medium text-gray-900">{cat.label}</span>
            </div>
            <ChevronRight size={16} className="text-gray-400" aria-hidden="true" />
          </button>
        ))}
      </div>
    </section>
  );
}
