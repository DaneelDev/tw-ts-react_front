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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6">
  <div
    ref={modalRef}
    className="bg-white rounded-2xl w-full max-w-5xl h-full sm:h-[85vh] lg:h-[75vh] shadow-2xl flex flex-col overflow-hidden"
    role="dialog"
    aria-modal="true"
  >
    <div className="flex justify-between items-start mb-4 border-b border-gray-200 pb-4 px-6">
      <h2 className="text-3xl font-bold text-gray-900" id="modal-title">
        {title}
      </h2>
      <button
        onClick={()=>onClose()}
        className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-500 rounded-lg p-2"
        aria-label="Закрыть"
      >
        ✕
      </button>
    </div>

    <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
      {/* Блок с картинкой */}
      <div className="md:w-1/2 w-full h-50 md:h-full relative group overflow-hidden">
        <img
          className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
          src={imageSrc}
          alt={product.name}
        />
      </div>

      {/* Блок с информацией и действиями */}
      <div className="md:w-1/2 w-full p-6 md:p-8 flex flex-col flex-grow overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <span className="font-bold text-3xl text-pink-600 order-first sm:order-first">
            ${product.price.toFixed(2)}
          </span>

          {product.count > 0 ? (
            isInCart ? (
              <div className="w-full sm:w-auto flex items-center gap-2 bg-pink-50 rounded-full border border-pink-100 p-1 order-last sm:order-last">
                <button
                  onClick={() => handleUpdateQuantity(quantityInCart - 1)}
                  className="bg-pink-600 text-white px-3 py-2 rounded-l-full hover:bg-pink-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-10 sm:w-12 flex items-center justify-center"
                  disabled={quantityInCart <= 1}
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
                В корзину
              </button>
            )
          ) : (
            <button
              type="button"
              className="w-full sm:w-auto bg-gray-100 border-2 border-gray-300 text-gray-500 font-bold px-4 py-3 rounded-xl cursor-not-allowed select-none order-last sm:order-last"
            >
              Нет в наличии
            </button>
          )}
        </div>

        <div className="pt-6 border-t border-gray-200 flex-grow min-h-0">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Описание</h3>
          <p className="text-gray-600 text-xl  leading-relaxed max-h-100 lg:max-h-125 overflow-y-auto custom-scrollbar">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  </div>
</div>


  );
}

export default ProductModal;
