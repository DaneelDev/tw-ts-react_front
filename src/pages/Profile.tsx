import { useState, useEffect } from 'react'
import profileIcon from '/percy-icon.svg'

type Props = {}

const Profile = (props: Props) => {
    // Блок валидации телефона
const [phone, setPhone] = useState<string>('+7');


useEffect(() => {
  // Гарантируем, что номер всегда начинается с +7
  if (!phone.startsWith('+7')) {
    setPhone('+7');
  }
}, [phone]);

const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  let rawValue: string = e.target.value;

  // Если удалили +7 — восстанавливаем
  if (!rawValue.startsWith('+7')) {
    rawValue = '+7';
  }

  // Берём только цифры после +7
  const digitsAfterPrefix: string = rawValue.substring(2).replace(/\D/g, '');


  // Ограничиваем до 10 цифр
  if (digitsAfterPrefix.length > 10) {
    return;
  }

  setPhone('+7' + digitsAfterPrefix);
};
// Конец блока валидации телефона


//Блок валидации почты
const [email, setEmail] = useState<string>('');
const [emailError, setEmailError] = useState<string>('');

// Функция валидации email
const validateEmail = (email: string): boolean => {
  // Регулярное выражение для базовой валидации email
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  let rawValue: string = e.target.value;

  // Ограничиваем максимальную длину (например, 254 символа — максимальная длина email по стандарту)
  if (rawValue.length > 254) {
    rawValue = rawValue.slice(0, 254);
  }

  // Убираем пробелы в начале и конце
  rawValue = rawValue.trim();

  setEmail(rawValue);
};

//Конец блока валидации почты

const isCorrect = () =>{
    if (email) {
    const isValid = validateEmail(email);
    if (!isValid) {
      setEmailError('Введите корректный email-адрес');
    } else {
      setEmailError('');
    }
  } else {
    setEmailError('');
  }
}


  return (
    <div className='w-9/10 mx-auto mt-5 mb-20'>
        <div className='grid grid-cols-2'>
            <div className='flex' >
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
                className='btn-filled my-auto p-2 rounded-xl text-m font-serif'>Редактировать</button>
            </div>
        </div>
        <div className="grid grid-cols-2 mt-10 gap-5 ">
            <div className='flex flex-col items-start'>
                <p className='text-m font-serif'>Имя</p>
                <input type="text" placeholder="Имя" className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"/>
            </div>
            <div className='flex flex-col items-start'>
                <p className='text-m font-serif'>Фамилия</p>
                <input type="text" placeholder="Фамилия" className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"/>
            </div>
            <div className='flex flex-col items-start'>
                <p className='text-m font-serif'>Номер телефона</p>
                <input 
                type="tel" 
                pattern="^\+7\s?\(\d{3}\)\s?\d{3}-\d{2}-\d{2}$" 
                placeholder="+7 (___) ___-__-__" 
                onChange={handlePhoneChange}
                value={phone}
                className="bg-pink-200 rounded-lg px-3 py-2 w-full mt-2"/>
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
            {emailError && <div style={{ color: 'red' }}>{emailError}</div>}
            </div>
        </div>

    </div>
  )
}

export default Profile