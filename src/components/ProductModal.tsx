import { useRef, useEffect } from "react"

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
}

function ProductModal({isOpen, onClose, title, product}: Props) {
    const modalRef = useRef<HTMLDivElement>(null);

    //Закрытие по клику снаружи
    useEffect(()=>{
        const handleClickOutside = (e:MouseEvent) =>{
            //если модальное окно открыто && если клик был вне окна, то окно закроется
            if(modalRef.current && !modalRef.current.contains(e.target as Node)) onClose();}
        
        //если модалка открыта, то при нажатии мышкой в любом месте вызывается handleClickOutside
        if(isOpen)document.addEventListener('mousedown', handleClickOutside);

        //В конце удаляю обработчик из памяти, чтобы при многократном вызове модалки в памяти не лежала куча обработчиков закрытия
        return()=>{ document.removeEventListener('mousedown', handleClickOutside)}

    },[isOpen, onClose])


    //Закрытие по esc
    useEffect(()=>{
        const handleKeyDown = (e:KeyboardEvent) =>{
            if (e.key === 'Escape') onClose()};
        
        //если модалка открыта, то при нажатии esc в любом месте вызывается handleClickOutside
        if(isOpen)document.addEventListener('keydown', handleKeyDown);

        //В конце удаляю обработчик из памяти, чтобы при многократном вызове модалки в памяти не лежала куча обработчиков закрытия
        return()=>{ document.removeEventListener('keydown', handleKeyDown)}    
    }, [isOpen, onClose])

    if(!isOpen) return null;

    // Используем imageUrl, если есть, иначе — placeholder
  const imageSrc = product.imageUrl
    ? product.imageUrl
    : `https://via.placeholder.com/400x300?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        ref={modalRef}
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-lg"
        role="dialog"
        aria-modal="true"
      >
        {title && (
          <h2 className="text-xl font-bold mb-4" id="modal-title">
            {title}
          </h2>
        )}
        <div className="mb-4">
        <img
        className="w-full h-48 object-cover pt-2 px-2"
        src={imageSrc}
        alt={product.name}
      />
      <div className="p-4">
        <p className="text-gray-600 text-base mb-4">{product.description}</p>
        {product.count >0? (
          <div className="flex justify-between items-center">
          <span className="font-bold text-lg text-pink-600">${product.price.toFixed(2)}</span>
          <button className="transition-colors bg-transperent border-pink-600 border-3 hover:bg-pink-700 text-black font-bold py-2 px-4 rounded ">
            В корзину
          </button>
        </div>
        ) : (
          <div >
          <button className=" w-full bg-transperent border-pink-600 opacity-40 border-3 text-pink-600 font-bold py-2 px-4 rounded">
            Нет в наличии
          </button>
        </div>
        )}
        
      </div>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          aria-label="Закрыть окно"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default ProductModal