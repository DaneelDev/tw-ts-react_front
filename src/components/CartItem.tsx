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
    <div className='flex mx-2 mt-2 p-2 rounded-xl bg-pink-200'>
      <img
        src={item.product.imageUrl || 'https://via.placeholder.com/100x100'}
        alt={item.product.name}
        className='w-1/7 rounded-md'
      />
      <div className='flex-1 flex-col text-left ml-2 my-auto'>
        <p className='font-bold'>{item.product.name}</p>
        <p className='text-sm text-gray-600'>{item.product.description}</p>
        <p className='font-medium'>{item.product.price.toFixed(2)} ₽</p>
      </div>
      <div className="my-4 flex border-none rounded-lg overflow-hidden text-black">
        <button
          className="btn-filled px-3 py-2 rounded-l-xl"
          aria-label="Уменьшить количество"
          onClick={() => handleUpdateQuantity(item.quantity - 1)}
        >−</button>
        <span className="px-4 py-2 text-center min-w-10">{item.quantity}</span>
        <button
          className="btn-filled px-3 py-2 rounded-r-xl"
          aria-label="Увеличить количество"
          onClick={() => handleUpdateQuantity(item.quantity + 1)}
        >+</button>
      </div>
    </div>
  );
}

export default CartItem;
