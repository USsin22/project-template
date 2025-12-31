import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'http://localhost:3000/items';

export const fetchItems = createAsyncThunk('items/fetchItems', async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
});

export const createItem = createAsyncThunk('items/createItem', async (initialItem) => {
  const response = await axios.post(BASE_URL, initialItem);
  return response.data;
});

export const deleteItem = createAsyncThunk('items/deleteItem', async (id) => {
  await axios.delete(`${BASE_URL}/${id}`);
  return id;
});

export const editItem = createAsyncThunk('items/editItem', async ({ id, ...initialItem }) => {
  const response = await axios.put(`${BASE_URL}/${id}`, initialItem);
  return response.data;
});

const itemsSlice = createSlice({
  name: 'items',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateItem: (state, action) => {
      const { id, title, description } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      if (existingItem) {
        existingItem.title = title;
        existingItem.description = description;
      }
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createItem.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteItem.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      })
      .addCase(editItem.fulfilled, (state, action) => {
        const { id, title, description } = action.payload;
        const existingItem = state.items.find(item => item.id === id);
        if (existingItem) {
          existingItem.title = title;
          existingItem.description = description;
        }
      });
  },
});

export const { addItem, removeItem, updateItem } = itemsSlice.actions;

export default itemsSlice.reducer;
