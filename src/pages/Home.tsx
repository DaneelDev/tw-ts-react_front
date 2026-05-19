import { useState } from 'react';

import ProductItem from '../components/ProductItem';
import CategoryPanel from '../components/CategoryPanel';

const categoryNames = ['Детские', 'Быт.химия', 'Продукты питания', 'Бип-боп'];

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  count: number;
  categoryId: number;
}

interface HomeProps {
  products: Product[];
}

function Home({ products }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  // Фильтрация товаров по выбранной категории
  const filteredProducts = selectedCategory === null
    ? products
    : products.filter(product => product.categoryId === selectedCategory);

  return (
    <>
      <CategoryPanel
        categories={categoryNames}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />
      <div className='grid grid-cols-3 gap-0.5 justify-items-center mx-auto w-98/100'>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductItem key={product.id} product={product} />
          ))
        ) : (
          <p>Товаров нет</p>
        )}
      </div>
    </>
  );
}

export default Home;
