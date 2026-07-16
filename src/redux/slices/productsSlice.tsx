import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  count: number;
  categoryId: number;
}

export interface ProductsState {
  items: Product[];
}

// Асинхронный тханк — простой запрос без параметров
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch('/products.json'); // Новый URL API http://localhost:8080/api/products

    if (!response.ok) {
      throw new Error('Ошибка загрузки данных');
    }

    const data = await response.json();
    return data as Product[];
  }
);


const initialState: ProductsState = {
  items: [],
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    resetProducts: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
      })
  },
});

export const { resetProducts } = productsSlice.actions;
export default productsSlice.reducer;
