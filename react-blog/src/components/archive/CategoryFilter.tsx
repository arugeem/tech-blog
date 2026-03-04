import type { CategoryOption } from '../../types/archive';

interface Props {
  categories: CategoryOption[];
  activeCategory: string;
  sort: 'latest' | 'popular';
  onCategoryChange: (value: string) => void;
  onSortChange: (sort: 'latest' | 'popular') => void;
}

const CategoryFilter = ({ categories, activeCategory, sort, onCategoryChange, onSortChange }: Props) => (
  <div className="max-w-7xl mx-auto px-6 md:px-20 py-8 flex flex-wrap gap-4 items-center">
    {categories.map((cat) => (
      <button
        key={cat.value}
        onClick={() => onCategoryChange(cat.value)}
        className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
          activeCategory === cat.value
            ? 'bg-slate-900 text-white'
            : 'border border-slate-200 hover:bg-slate-50'
        }`}
      >
        {cat.label}
      </button>
    ))}

    <div className="ml-auto">
      <button
        onClick={() => onSortChange(sort === 'latest' ? 'popular' : 'latest')}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
      >
        <span className="material-symbols-outlined text-xl">sort</span>
        {sort === 'latest' ? 'Latest' : 'Popular'}
      </button>
    </div>
  </div>
);

export default CategoryFilter;
