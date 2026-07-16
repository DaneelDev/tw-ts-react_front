import logoSvg from '/percy-icon.svg'
import cartLogo from '/cart-shopping-svgrepo-com.svg'
import userLogo from '/user-svgrepo-com.svg'
import { Link } from 'react-router-dom'

function header() {
  return (
    <header className="flex items-center mt-10 bg-pink-300 rounded-t-xl p-2 sm:p-4 lg:p-6">
  {/* Левая часть: логотип + название */}
  <div className="flex flex-1 items-center gap-3 max-w-xs sm:max-w-none">
    <Link to="/" className="flex items-center gap-2 no-underline focus:ring-pink-500">
      <img
        src={logoSvg}
        alt="logo"
        className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
      />
      <div className="flex flex-col justify-center">
        <p className="text-pink-800 font-bold text-xl sm:text-2xl tracking-tight">
          Ароматы ёжика
        </p>
        <p className="text-pink-700 text-sm sm:text-base font-medium">
          Парфюмерный магазин
        </p>
      </div>
    </Link>
  </div>

  {/* Правая часть: профиль и корзина */}
  <div className="flex justify-end">
    <ul className="flex items-center gap-4">
      <li>
        <Link
          to="/profile"
          className="inline-flex items-center justify-center p-3 rounded-full hover:bg-pink-200 focus:outline-none focus:ring-3 focus:ring-pink-500  transition-colors duration-200"
          aria-label="Профиль пользователя"
        >
          <img
            src={userLogo}
            alt="Профиль пользователя"
            className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
          />
        </Link>
      </li>
      <li>
        <Link
          to="/cart"
          className="inline-flex items-center justify-center p-3 rounded-full hover:bg-pink-200 focus:outline-none focus:ring-3 focus:ring-pink-500 transition-colors duration-200"
          aria-label="Корзина"
        >
          <img
            src={cartLogo}
            alt="Корзина"
            className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
          />
        </Link>
      </li>
    </ul>
  </div>
</header>

  )
}

export default header