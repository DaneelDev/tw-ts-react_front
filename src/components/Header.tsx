import logoSvg from '/percy-icon.svg'
import cartLogo from '/cart-shopping-svgrepo-com.svg'
import userLogo from '/user-svgrepo-com.svg'
import { Link } from 'react-router-dom'

function header() {
  return (
    <header className="flex mt-10 bg-pink-300 rounded-t-xl py-2 px-2">
      <div className=" flex-1 bg-transparent h-15 w-12">
        <Link to="/">
          <ul className='flex items-left'>
            <li className='ml-2'>
              <img src={logoSvg} alt="logo" className='w-10 h-12' />
            </li>
            <li className='flex-1 ml-1'>
              <div className='flex flex-col items-left '>
                <p className='text-pink-600 text-2xl text-left'>Ароматы ёжика</p>
                <p className='text-pink-600 text-sm text-left '>Парфюмерный магазин</p>
              </div>
            </li>
          </ul>
        </Link>
      </div>
      <div className="flex-1 h-12">
        <ul className="flex justify-end gap-2">
          <li>
            <Link
              to="/profile"
              className="btn-empty px-4 py-4 inline-flex items-center justify-center"
              aria-label="Профиль пользователя"
            >
              <img src={userLogo} alt="Профиль пользователя" className="w-5 h-5" />
            </Link>
          </li>
          <li>
            <Link
              to="/cart"
              className="btn-empty px-4 py-4 inline-flex items-center justify-center"
              aria-label="Корзина"
            >
              <img src={cartLogo} alt="Корзина" className="w-5 h-5" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default header