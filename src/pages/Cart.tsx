import { useDispatch, useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import { clearCart } from '../redux/slices/cartSlice';
import { Link } from 'react-router-dom';

// Тип для товара
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageurl?: string;
}

// Тип для элемента корзины
export interface CartItemType {
  product: Product;
  quantity: number;
}

// Тип состояния корзины
export interface CartState {
  items: { [key: string]: CartItemType };
  totalCount: number;
  totalPrice: number;
}

// Тип корневого состояния (Root State)
export interface RootState {
  cart: CartState;
}


function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const hasItems = Object.keys(cartItems).length > 0;

  // Расчёт итоговой суммы с типизацией
  const totalPrice: number = Object.values(cartItems).reduce(
    (sum: number, item: CartItemType) =>
      sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5 mb-20">
  {hasItems ? (
    <div>
      <Link to="/" className="flex items-center gap-3 hover:text-black transition-colors mb-6">
        <svg
          width="24"
          height="24"
          viewBox="0 -2 20 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 18L9 12L15 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 className="font-medium text-lg">Вернуться в каталог</h2>
      </Link>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="font-bold text-4xl sm:text-5xl text-left text-black">Корзина</h1>
        <button
          onClick={() => dispatch(clearCart())}
          className="p-2.5 bg-transparent text-black font-bold rounded border-2 border-pink-400 opacity-70 hover:opacity-100 hover:bg-pink-700 hover:text-white transition-all min-w-40 text-center"
        >
          Очистить корзину
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-8 mt-8">
        <div className="col-span-1 md:col-span-4">
          {Object.values(cartItems).map((item: CartItemType) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>

        <div className="col-span-1 md:col-span-2 bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-100">
          <h3 className="text-xl font-bold mb-6 text-gray-900">Итого</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Товары</span>
              <span className="font-medium">{totalPrice.toFixed(2)} ₽</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Скидка</span>
              <span>-0 ₽</span>
            </div>
          </div>

          <hr className="my-6 border-gray-200" />

          <div className="flex justify-between font-bold text-xl text-gray-900 mb-8">
            <span>К оплате</span>
            <span>{totalPrice.toFixed(2)} ₽</span>
          </div>

          <button className="w-full p-5 bg-pink-500 text-white text-xl font-bold rounded-2xl border-none hover:bg-pink-600 active:scale-95 transition-all shadow-md hover:shadow-lg">
            Перейти к оплате
          </button>
        </div>
      </div>
    </div>
  ) : (
    <div className="text-center py-16">
      <h1 className="text-4xl sm:text-5xl font-bold text-black mb-6">Корзина пуста</h1>

      <svg
        className="w-64 h-64 mx-auto mb-6 fill-current text-gray-400"
        viewBox="0 -12.02 94.572 94.572"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Сюда можно вставить только path-ы без лишних групп — для краткости оставил как есть, но стилизовал через классы */}
        <g transform="translate(-205.409 -53.014)">
          <path
            d="M206.832,87.785c.283-26.649,16.426-33.362,45.857-33.353,29.458.009,45.585,6.732,45.869,33.353.293,27.433-16.715,34.458-46.565,34.333C222.506,121.992,206.548,114.549,206.832,87.785Z"
            fill="#F9A8D4"
            fillRule="evenodd"
          />
          <path
            d="M205.413,87.774c.148-13.863,4.477-22.577,12.649-27.858,8.008-5.175,19.647-6.907,34.627-6.9s26.629,1.745,34.643,6.925c8.171,5.282,12.5,13.991,12.645,27.835.152,14.26-4.252,23.255-12.624,28.7-8.211,5.341-20.176,7.124-35.366,7.06-15.021-.064-26.638-2.02-34.54-7.422-8.051-5.5-12.181-14.431-12.034-28.34ZM219.6,62.308c-7.328,4.735-11.212,12.7-11.348,25.488-.136,12.855,3.571,21.031,10.8,25.971,7.377,5.043,18.483,6.871,32.949,6.932,14.66.062,26.125-1.606,33.808-6.6,7.52-4.893,11.474-13.128,11.334-26.3C297,75.02,293.123,67.056,285.8,62.319c-7.485-4.838-18.638-6.464-33.107-6.469C238.239,55.846,227.089,57.467,219.6,62.308Z"
            fill="#1a1818"
            fillRule="evenodd"
            opacity="0.15"
          />
          {/* Остальные path-ы можно оставить как в оригинале — они формируют иконку */}
          <path d="M240.627,92.208a1.419,1.419,0,0,1-2.147-1.857,17.965,17.965,0,0,1,1.869-1.873,19.154,19.154,0,0,1,24.684,0,18.133,18.133,0,0,1,1.876,1.874,1.419,1.419,0,0,1-2.146,1.857,15.317,15.317,0,0,0-1.588-1.584,16.308,16.308,0,0,0-20.969,0A15.239,15.239,0,0,0,240.627,92.208Z" fill="#1a1818" fillRule="evenodd"/>
          <path d="M228.951,82.24a6.226,6.226,0,1,0-6.226-6.226A6.238,6.238,0,0,0,228.951,82.24Z" fill="#1a1818" fillRule="evenodd"/>
          <path d="M228.356,75.624a2,2,0,1,0-2-2A2,2,0,0,0,228.356,75.624Z" fill="#ffffff" fillRule="evenodd"/>
          <path d="M226.258,78.943a1.241,1.241,0,1,0-1.241-1.24A1.242,1.242,0,0,0,226.258,78.943Z" fill="#ffffff" fillRule="evenodd"/>
          <g>
            <path d="M276.439,82.24a6.226,6.226,0,1,0-6.226-6.226A6.238,6.238,0,0,0,276.439,82.24Z" fill="#1a1818" fillRule="evenodd"/>
            <path d="M275.845,75.624a2,2,0,1,0-2-2A2,2,0,0,0,275.845,75.624Z" fill="#ffffff" fillRule="evenodd"/>
            <path d="M273.747,78.943a1.241,1.241,0,1,0-1.241-1.24A1.242,1.242,0,0,0,273.747,78.943Z" fill="#ffffff" fillRule="evenodd"/>
          </g>
          <path d="M231.978,88.89l-6.057,0a1.68,1.68,0,0,1-1.171-2.884,5.51,5.51,0,0,1,.471-.459,5.767,5.767,0,0,1,7.456,0,5.536,5.536,0,0,1,.568.568,1.678,1.678,0,0,1-1.267,2.773Z" fill="#eb505e" fillRule="evenodd"/>
          <path d="M279.468,88.892H273.41A1.68,1.68,0,0,1,272.247,86a5.581,5.581,0,0,1,.462-.449,5.77,5.77,0,0,1,7.458,0,5.471,5.471,0,0,1,.567.56,1.68,1.68,0,0,1-1.266,2.782Z" fill="#eb505e" fillRule="evenodd"/>
          <path d="M228.95,82.738c2.345,0,4.258-.717,4.258-1.6s-1.913-1.6-4.258-1.6-4.258.717-4.258,1.6S226.6,82.738,228.95,82.738Z" fill="#00a1ed" fillRule="evenodd"/>
          <path d="M276.439,82.738c2.345,0,4.258-.717,4.258-1.6s-1.913-1.6-4.258-1.6-4.259.717-4.259,1.6S274.093,82.738,276.439,82.738Z" fill="#00a1ed" fillRule="evenodd"/>
        </g>
      </svg>

      <Link
        to="/"
        className="px-8 py-3 bg-pink-500 text-white text-lg font-bold rounded-xl border-none hover:bg-pink-600 active:scale-95 transition-all shadow-md hover:shadow-lg"
      >
        В каталог
      </Link>
    </div>
  )}
</div>

  );
}

export default Cart;
