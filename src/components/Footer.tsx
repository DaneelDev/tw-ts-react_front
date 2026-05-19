import React, { Component } from 'react'
import deliveryCar from '/delivery.gif'



type Props = {}

type State = {}

export default class Footer extends Component<Props, State> {
  state = {}


  render() {
    return (
      <div className='bg-pink-300 text-pink-600 py-6 mt-4 rounded-b-xl mb-10'>
        <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Блок контактов */}
          <div>
            <h4 className="text-2xl font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-black">
              <li>📞 +7 (999) 123-45-67</li>
              <li>✉️ info@myshop.ru</li>
              <li>📍 г. Москва, ул. Примерная, д. 15</li>
            </ul>
          </div>

          {/* Блок с логотипом и описанием */}
          <div>
            <p className=" text-center text-2xl font-medium">
                Доставим куда надо!
                </p>
            
            {/* Блок с GIF и подписью */}
            <div className="flex flex-col items-center">
                <img
                src={deliveryCar}
                alt="Едущая машина"
                className="w-40 h-30 rounded-md "
                />
                
            </div>
          </div>

          {/* Блок навигации */}
          <div>
            <h4 className="text-2xl font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2 text-black">
              <li><a href="/" className="hover:text-white transition-colors">Главная</a></li>
              <li><a href="/catalog" className="hover:text-white transition-colors">Каталог</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">О нас</a></li>
              <li><a href="/contacts" className="hover:text-white transition-colors">Контакты</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-black text-sm">
            
          © {new Date().getFullYear()} Ароматы ежика. Все права защищены.
          
        </div>
            
      </div>
      </div>
    )
  }
}