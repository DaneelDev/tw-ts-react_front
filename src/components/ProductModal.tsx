import { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, updateQuantity } from '../redux/slices/cartSlice';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  count: number;
}

type Props = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  product: Product;
};

function ProductModal({ isOpen, onClose, title, product }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);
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

  // Закрытие по клику снаружи
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) onClose();
    };

    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => { document.removeEventListener('mousedown', handleClickOutside) };
  }, [isOpen, onClose]);

  // Закрытие по esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) document.addEventListener('keydown', handleKeyDown);
    return () => { document.removeEventListener('keydown', handleKeyDown) };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Используем imageUrl, если есть, иначе — placeholder
  const imageSrc = product.imageUrl
    ? product.imageUrl
    : `https://via.placeholder.com/400x300?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        ref={modalRef}
        className="bg-white rounded-lg p-6 w-5/10 h-7/10 shadow-lg"
        role="dialog"
        aria-modal="true"
      >
        <h2 className="text-3xl font-bold mb-4" id="modal-title">
          {title}
        </h2>

        <div className="mb-4 grid grid-cols-2">
          <div className="h-full">
            <img
              className="w-9/10 h-90 object-cover pt-2 px-2 my-auto"
              src={imageSrc}
              alt={product.name}
            />
          </div>
          <div className="">
            {product.count > 0 ? (
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg text-pink-600">
                  ${product.price.toFixed(2)}
                </span>
                {/* Кнопка или управление количеством */}
                {isInCart ? (
                  <div className="flex items-center gap-2 bg-pink-200 rounded-full">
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
          <button
            onClick={handleAddToCart}
            className="btn-filled px-3 py-2 rounded-full flex items-center justify-center"
          >
            В корзину
          </button>
        )}
      </div>
    ) : (
      <div>
        <button className="w-full bg-transparent border-pink-600 opacity-40 border-3 text-pink-600 font-bold py-2 px-4 rounded">
          Нет в наличии
        </button>
      </div>
    )}
    <div className="h-full">
      <hr className="my-4 border-gray-800" />
      <p className="text-gray-600 max-h-[70%] my-auto overflow-auto">{product.description}</p>
    </div>
  </div>
</div>
      </div>
    </div>
  );
}

export default ProductModal;
