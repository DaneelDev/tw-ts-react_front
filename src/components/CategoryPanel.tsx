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
    <div className="mb-2 w-95/100 mx-auto mt-5">
      <div className="flex flex-wrap gap-1">
        {/* Кнопка «Все товары» */}
        <button
          onClick={() => onCategorySelect(null)}
          className={`
            btn-empty px-3 py-2
            ${selectedCategory === null
              ? 'bg-pink-600'
              : 'bg-transparent'
            }
          `.trim()}
        >
          Все товары
        </button>

        {/* Кнопки для каждой категории */}
        {categories.map((name,index) => (
          <button
            key={index}
            onClick={() => onCategorySelect(index)}
            className={`
              btn-empty px-3 py-2
              ${selectedCategory === index
                ? 'bg-pink-600'
                : 'bg-transparent'
              }
            `.trim()}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryPanel;
