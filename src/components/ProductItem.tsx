import { useState } from "react";
import ProductModal from "./ProductModal";
import { addItem, updateQuantity } from '../redux/slices/cartSlice';
import { useDispatch, useSelector } from "react-redux";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  count: number;
}

interface CardItemProps {
  product: Product;
}

function CardItem({ product }: CardItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();

  // Получаем состояние корзины из store
  const cartItems = useSelector((state: any) => state.cart.items);


  // Проверяем, есть ли товар в корзине
  const isInCart = cartItems[product.id.toString()];
  const quantityInCart = isInCart ? cartItems[product.id.toString()].quantity : 0;

  const handleAddToCart = () => {
    dispatch(addItem({ product, quantity: 1 }));
  };

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) {
      // Если количество <= 0, удаляем товар из корзины
      dispatch(updateQuantity({ key: product.id.toString(), newQuantity: 0 }));
    } else {
      dispatch(updateQuantity({ key: product.id.toString(), newQuantity }));
    }
  };

  const imageSrc = product.imageUrl
    ? product.imageUrl
    : `https://via.placeholder.com/400x300?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="min-w-0 mt-4 bg-white rounded-2xl">
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={product.name}
        product={product}
      />

      <img
        onClick={() => setIsModalOpen(true)}
        className="w-full h-48 object-cover pt-2 px-2"
        src={imageSrc}
        alt={product.name}
      />
      <div className="p-4">
        <h3 className="font-bold text-xl mb-2 text-gray-800">{product.name}</h3>

        {product.count > 0 ? (
          <div className="flex justify-between items-center">
            <span className="font-bold text-lg text-pink-600">{product.price.toFixed(2)}</span>

            {/* Кнопка зависимости от состояния */}
            {isInCart ? (
              // Если товар в корзине — показываем управление количеством
              <div className="flex items-center gap-2 bg-pink-200 rounded-full ">
                <button
                  onClick={() => handleUpdateQuantity(quantityInCart - 1)}
                  className="btn-filled px-3 py-2 rounded-l-full flex items-center justify-center"
                >
                  −
                </button>
                <span className="font-medium min-w-6 text-center">{quantityInCart}</span>
                <button
                  onClick={() => handleUpdateQuantity(quantityInCart + 1)}
                  className="btn-filled px-3 py-2 rounded-r-full flex items-center justify-center"
                >
                  +
                </button>
              </div>
            ) : (
              // Если товара нет в корзине — кнопка «Добавить»
              <button
                onClick={handleAddToCart}
                className="btn-filled px-4 py-2 rounded-xl"
              >
                Добавить
              </button>
            )}
          </div>
        ) : (
          <div>
            <button className="w-full bg-transparent border-2 border-pink-600 opacity-40 text-pink-600 font-bold py-2 px-4 rounded">
              Нет в наличии
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CardItem;
