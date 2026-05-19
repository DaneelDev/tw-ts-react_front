import { createSlice } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  categoryId: number;
}

// Тип для элемента корзины: продукт + количество
export interface CartItem {
  product: Product;
  quantity: number;
}

// Состояние корзины с нужной структурой
export interface CartState {
  items: { [key: string]: CartItem }; // объект с ключами-идентификаторами
  totalCount: number;
  totalPrice: number;
}

const initialState: CartState = {
  items: {},
  totalCount: 0,
  totalPrice: 0
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Добавление товара в корзину
    addItem: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const key = product.id.toString(); // используем ID как ключ

      if (state.items[key]) {
        // Если товар уже есть — увеличиваем количество
        state.items[key].quantity += quantity;
      } else {
        // Если товара нет — добавляем новый
        state.items[key] = {
          product,
          quantity
        };
      }

      // Обновляем общие показатели
      state.totalCount += quantity;
      state.totalPrice += product.price * quantity;
    },

    // Удаление товара из корзины
    removeItem: (state, action) => {
      const key = action.payload.toString();
      const item = state.items[key];

      if (item) {
        state.totalCount -= item.quantity;
        state.totalPrice -= item.product.price * item.quantity;
        delete state.items[key];
      }
    },

    // Обновление количества товара
    updateQuantity: (state, action) => {
      const { key, newQuantity } = action.payload;
      const item = state.items[key];

      if (item && newQuantity > 0) {
        const diff = newQuantity - item.quantity;
        state.totalCount += diff;
        state.totalPrice += item.product.price * diff;
        item.quantity = newQuantity;
      } else if (newQuantity <= 0) {
        // Если количество <= 0 — удаляем товар
        state.totalCount -= item.quantity;
        state.totalPrice -= item.product.price * item.quantity;
        delete state.items[key];
      }
    },

    // Очистка корзины
    clearCart: (state) => {
      state.items = {};
      state.totalCount = 0;
      state.totalPrice = 0;
    }
  }
});

// Экспортируем отдельные редьюсеры
export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
