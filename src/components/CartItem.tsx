import { useDispatch } from 'react-redux';
import { updateQuantity } from '../redux/slices/cartSlice';


interface CartItemProps {
  item: {
    product: {
      id: number;
      name: string;
      price: number;
      description: string;
      imageUrl?: string;
    };
    quantity: number;
  };
}

function CartItem({ item }: CartItemProps) {
  const dispatch = useDispatch();

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) {
      dispatch(updateQuantity({ key: item.product.id.toString(), newQuantity: 0 }));
    } else {
      dispatch(updateQuantity({ key: item.product.id.toString(), newQuantity }));
    }
  };

  return (
    <div className="flex flex-wrap items-start gap-4 mx-2 mt-2 p-4 rounded-xl bg-pink-100 border border-pink-200 sm:p-6">
      <div className="w-full md:w-1/5 min-w-[80px]">
        <img
          src={item.product.imageUrl || 'https://via.placeholder.com/150x150'}
          alt={item.product.name}
          loading="lazy"
          className="w-full h-auto rounded-lg object-cover"
        />
      </div>

      <div className="flex-1 w-full md:w-3/5 flex flex-col justify-center min-w-0">
        <p className="font-bold text-lg truncate">{item.product.name}</p>
        <p className="font-medium text-slate-700 mt-1">
          {item.product.price.toFixed(2)} ₽
        </p>
      </div>

      <div className="w-full md:w-1/5 flex justify-end min-w-30 mt-2 md:mt-0">
        <div className="flex items-center rounded-xl overflow-hidden border border-slate-300 shadow-sm bg-white">
          <button
            type="button"
            aria-label="Уменьшить количество"
            onClick={() => handleUpdateQuantity(Math.max(1, item.quantity - 1))}
            className="p-2 bg-transparent hover:bg-slate-50 text-slate-800 rounded-l-xl transition-colors"
          >
            −
          </button>

          <span className="px-6 py-2 text-center text-slate-900 font-medium min-w-6">
            {item.quantity}
          </span>

          <button
            type="button"
            aria-label="Увеличить количество"
            onClick={() => handleUpdateQuantity(item.quantity + 1)}
            className="p-2 bg-transparent hover:bg-slate-50 text-slate-800 rounded-r-xl transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </div>

  );
}

export default CartItem;
