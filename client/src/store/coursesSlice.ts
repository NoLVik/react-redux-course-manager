import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { coursesApi, type Course } from '../api/coursesApi';
import type { RootState } from './index';

interface CoursesState {
  items: Course[];
  totalPages: number;
  selectedCourse: Course | null;
  status: 'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR';
  error: string | null;
}

const initialState: CoursesState = {
  items: [],
  totalPages: 1,
  selectedCourse: null,
  status: 'IDLE',
  error: null,
};

// Асинхронні Thunks
export const fetchCourses = createAsyncThunk('courses/fetch', async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState() as RootState;
    const { page, search, category } = state.ui;
    return await coursesApi.getCourses(page, search, category === 'All' ? '' : category);
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const createCourse = createAsyncThunk('courses/create', async (data: any, { dispatch, rejectWithValue }) => {
  try {
    await coursesApi.createCourse(data);
    dispatch(fetchCourses()); // Інвалідація: автоматично оновлюємо список
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const updateCourse = createAsyncThunk('courses/update', async ({ id, data }: { id: number, data: any }, { dispatch, rejectWithValue }) => {
  try {
    await coursesApi.updateCourse(id, data);
    dispatch(fetchCourses()); // Інвалідація
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const deleteCourse = createAsyncThunk('courses/delete', async (id: number, { dispatch, rejectWithValue }) => {
  try {
    await coursesApi.deleteCourse(id);
    dispatch(fetchCourses()); // Інвалідація
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setSelectedCourse: (state, action: PayloadAction<Course | null>) => {
      state.selectedCourse = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCourses.pending, (state) => { state.status = 'LOADING'; state.error = null; })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = 'SUCCESS';
        state.items = action.payload.courses;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = 'ERROR';
        state.error = action.payload as string;
      })
      // Зміна статусів під час CRUD
      .addMatcher(
        (action) => action.type.endsWith('/pending') && action.type.startsWith('courses/'),
        (state) => { state.status = 'LOADING'; }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected') && action.type.startsWith('courses/'),
        (state, action: any) => { state.status = 'ERROR'; state.error = action.payload; }
      );
  }
});

export const { setSelectedCourse } = coursesSlice.actions;
export default coursesSlice.reducer;