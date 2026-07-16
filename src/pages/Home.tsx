import { useState } from 'react';

import ProductItem from '../components/ProductItem';
import CategoryPanel from '../components/CategoryPanel';

const categoryNames = ['parfume 0', 'parfume 1', 'parfume 2', 'parfume 3'];

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageurl: string;
  count: number;
  categoryId: number;
}

interface HomeProps {
  products: Product[];
}

// Количество товаров на странице
const ITEMS_PER_PAGE = 3;

function Home({ products }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Фильтрация по категории
  const filteredProducts = selectedCategory === null
    ? products
    : products.filter((product) => product.categoryId === selectedCategory);

  // Вычисляем общее количество страниц
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));

  // Получаем товары для текущей страницы
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  // Сброс на первую страницу при смене категории
  const handleCategoryChange = (category: number | null) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <>
      <CategoryPanel
        categories={categoryNames}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategoryChange}
      />

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-5 justify-items-center">
          {paginatedProducts.length > 0 ? (
            paginatedProducts.map((product) => (
              <ProductItem key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full w-full text-center py-16">
              <p className="text-xl sm:text-2xl font-medium text-gray-600">
                Товаров нет
              </p>
            </div>
          )}
        </div>

        {/* Пагинация */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200
                ${currentPage === 1
                  ? 'bg-pink-100 text-gray-400 cursor-not-allowed'
                  : 'bg-pink-400 hover:bg-pink-200 active:bg-gray-100'
                }`}
            >
              ← Назад
            </button>

            <span className="flex items-center px-4 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-md">
              Страница {currentPage} из {totalPages}
            </span>

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200
                ${currentPage === totalPages
                  ? 'bg-pink-100 text-gray-400 cursor-not-allowed'
                  : 'bg-pink-400 hover:bg-pink-200 active:bg-gray-100'
                }`}
            >
              Вперёд →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
