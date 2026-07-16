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
    <div className="min-w-0 mt-4 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
  <ProductModal
    isOpen={isModalOpen}
    onClose={() => setIsModalOpen(false)}
    title={product.name}
    product={product}
  />

  <img
    onClick={() => setIsModalOpen(true)}
    className="w-full h-30 sm:h-35 md:h-45 lg:h-50 object-cover"
    src={imageSrc}
    alt={product.name}
  />

  <div className="p-4 sm:p-5">
    <h3 className="font-bold text-xl sm:text-2xl mb-3 text-gray-800 truncate line-clamp-2">
      {product.name}
    </h3>

    {product.count > 0 ? (
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <span className="font-bold text-lg sm:text-xl text-pink-600 order-first sm:order-first">
          {product.price.toFixed(2)}
        </span>

        {isInCart ? (
          <div className="flex items-center gap-2  rounded-full w-full sm:w-auto">
            <button
              onClick={() => handleUpdateQuantity(quantityInCart - 1)}
              className="bg-pink-600 text-white px-3 py-2 rounded-l-full hover:bg-pink-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-10 sm:w-12 flex items-center justify-center"
            >
              −
            </button>
            <span className="font-medium min-w-6 text-center text-gray-700">
              {quantityInCart}
            </span>
            <button
              onClick={() => handleUpdateQuantity(quantityInCart + 1)}
              className="bg-pink-600 text-white px-3 py-2 rounded-r-full hover:bg-pink-700 transition-colors w-10 sm:w-12 flex items-center justify-center"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto bg-pink-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-pink-700 active:scale-95 transition-all shadow-md hover:shadow-lg order-last sm:order-last"
          >
            Добавить
          </button>
        )}
      </div>
    ) : (
      <button
        type="button"
        className="w-full bg-gray-100 border-2 border-gray-300 text-gray-500 font-bold px-4 py-3 rounded-xl cursor-not-allowed select-none mt-1"
      >
        Нет в наличии
      </button>
    )}
  </div>
</div>


  );
}

export default CardItem;
