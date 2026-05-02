import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Відновлення стану з localStorage
const loadPersistedState = () => {
  try {
    const saved = localStorage.getItem('courseUiState');
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Помилка читання localStorage", e);
  }
  return { search: '', category: 'All' };
};

interface UiState {
  search: string;
  category: string;
  page: number;
}

const initialState: UiState = {
  ...loadPersistedState(),
  page: 1,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
      localStorage.setItem('courseUiState', JSON.stringify({ search: state.search, category: state.category }));
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
      state.page = 1;
      localStorage.setItem('courseUiState', JSON.stringify({ search: state.search, category: state.category }));
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    }
  }
});

export const { setSearch, setCategory, setPage } = uiSlice.actions;
export default uiSlice.reducer;