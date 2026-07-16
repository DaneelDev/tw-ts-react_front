import { Route, Routes } from 'react-router-dom';


import Header from "./components/Header";
import Footer from './components/Footer';
import Profile from './pages/Profile';
import Home from './pages/Home'
import Cart from './pages/Cart';
import InvoicePDF from './components/Invoice/Invoice';

import { useDispatch, useSelector } from "react-redux";
import { useEffect} from 'react';
import type { RootState, AppDispatch } from './redux/store';
import { fetchProducts } from './redux/slices/productsSlice';




function App() {
  const dispatch = useDispatch<AppDispatch>();


  const { items: products } = useSelector((state: RootState) => state.products);
  useEffect(() => {
    // Загружаем товары один раз при монтировании App
    dispatch(fetchProducts());
  }, [dispatch]);


  return (
    <div>
      <div className='bg-amber-50 rounded-xl'>
        <Header />
        <Routes>
          <Route path="/" element={<Home products={products} />} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/profile" element={<Profile/>} />
          <Route path="/invoice" element={<InvoicePDF/>}/>
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
