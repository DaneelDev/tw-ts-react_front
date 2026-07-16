import { useState, useRef, useEffect } from 'react';
import profileIcon from '/percy-icon.svg';
import { 
  YMapComponentsProvider, 
  YMap, 
  YMapDefaultSchemeLayer, 
  YMapDefaultFeaturesLayer} from 'ymap3-components';
import validator from 'validator';
import IMask from 'imask';



type Props = {}

const Profile = (props: Props) => {
  const [phone, setPhone] = useState<string>('');
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');

 
  useEffect(() => {
    if (phoneInputRef.current) {
      const mask = IMask(phoneInputRef.current, {
        mask: '+7 (000) 000-00-00',
        overwrite: true
      });

      // Синхронизируем состояние с маской
      mask.on('accept', () => {
        setPhone(mask.value);
      });

      return () => {
        mask.destroy();
      };
    }
  }, []);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let rawValue: string = e.target.value;

    // Ограничиваем максимальную длину (254 символа — максимальная длина email по стандарту)
    if (rawValue.length > 254) {
      rawValue = rawValue.slice(0, 254);
    }

    // Убираем пробелы в начале и конце
    rawValue = rawValue.trim();
    setEmail(rawValue);

    // Валидация с помощью библиотеки validator
    if (rawValue && !validator.isEmail(rawValue)) {
      setEmailError('Введите корректный email-адрес');
    } else {
      setEmailError('');
    }
  };

  // Функция для проверки корректности данных при нажатии кнопки
  const isCorrect = () => {
    // Проверка email выполняется автоматически при вводе, но можно дополнительно проверить при отправке
    if (email && !validator.isEmail(email)) {
      setEmailError('Введите корректный email-адрес');
    } else {
      setEmailError('');
    }
  };

  return (
    <div className='w-9/10 mx-auto mt-5 mb-20'>
      <div className='grid grid-cols-2'>
        <div className='flex'>
          <div className='w-15 h-15 bg-amber-400 rounded-full flex justify-center items-center'>
            <img
              className='w-9/10 h-9/10'
              src={profileIcon}
              alt="profilePhoto"
            />
          </div>
          <div className='ml-4 my-auto'>
            <h1 className='text-xl font-bold font-serif'>Имя пользователя</h1>
            <h3 className='text-lg font-serif opacity-70'>номер</h3>
          </div>
        </div>
        <div className='flex justify-end'>
          <button
            onClick={isCorrect}
            className='btn-filled my-auto p-2 rounded-xl text-m font-serif'
          >
            Редактировать
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 mt-10 gap-5">
        <div className='flex flex-col items-start'>
          <p className='text-m font-serif'>Имя</p>
          <input
            type="text"
            placeholder="Имя"
            className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"
          />
        </div>
        <div className='flex flex-col items-start'>
          <p className='text-m font-serif'>Фамилия</p>
          <input
            type="text"
            placeholder="Фамилия"
            className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"
          />
        </div>
        <div className='flex flex-col items-start'>
          <p className='text-m font-serif'>Отчество</p>
          <input
            type="text"
            placeholder="Отчество"
            className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"
          />
        </div>
        <div className='flex flex-col items-start'>
          <p className='text-m font-serif'>Номер телефона</p>
          <input
          value={phone}
          ref={phoneInputRef}
          type="tel"
          placeholder="+7 (___) ___-__-__"
          className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"
          />
        </div>
        <div className='flex flex-col items-start'>
          <p className='text-m font-serif'>Адрес</p>
          <input
            type="text"
            placeholder="Введите адрес"
            className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"
          />
        </div>
        <div className='flex flex-col items-start'>
          <p className='text-m font-serif'>e-mail</p>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="your.email@example.com"
            className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"
          />
        </div>
      </div>

      {/* Блок с картой — добавлен с явным указанием размеров */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Местоположение</h3>
        <div className="w-full h-64 rounded-lg overflow-hidden shadow-md">
          <YMapComponentsProvider apiKey="6b3fd14b-c6eb-4011-8aec-0b407a532d7b">
            <YMap location={{ center: [39.71, 47.2], zoom: 10 }}>
              <YMapDefaultSchemeLayer />
              <YMapDefaultFeaturesLayer />
            </YMap>
          </YMapComponentsProvider>
        </div>
      </div>
    </div>
  );
};

export default Profile;
