interface CategoryFilterProps {
  categories: string[]; // тип — массив объектов Category
  selectedCategory: number | null;
  onCategorySelect: (categoryId: number | null) => void;
}

function CategoryPanel({
  categories,
  selectedCategory,
  onCategorySelect
}: CategoryFilterProps) {
  return (
    <div className="mb-4 mx-auto mt-5 px-4 max-w-5xl w-full">
      <div className="flex flex-wrap gap-2.5 overflow-x-auto pb-2 px-1 mb-2 scrollbar-hide md:flex-row md:overflow-visible md:pb-0 md:mb-0">
        {/* Кнопка «Все товары» */}
        <button
          type="button"
          onClick={() => onCategorySelect(null)}
          className={`
            px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 whitespace-nowrap min-w-25
            ${selectedCategory === null
              ? 'bg-pink-600 text-white shadow-md'
              : 'bg-pink-200 text-slate-700 hover:bg-pink-50 hover:text-pink-700'
            }
          `.trim()}
          aria-pressed={selectedCategory === null}
        >
          Все товары
        </button>

        {/* Кнопки для каждой категории */}
        {categories.map((name, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onCategorySelect(index)}
            className={`
              px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 whitespace-nowrap min-w-25
              ${selectedCategory === index
                ? 'bg-pink-600 text-white shadow-md'
                : 'bg-pink-200 text-slate-700 hover:bg-pink-50 hover:text-pink-700'
              }
            `.trim()}
            aria-pressed={selectedCategory === index}
            aria-label={`Выбрать категорию: ${name}`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>


  );
}

export default CategoryPanel;
