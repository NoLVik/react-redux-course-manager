import React, { createContext, useReducer, type ReactNode } from 'react';
import type { User } from '../types/user.types';

export interface State {
  data: {
    users: User[];
    totalPages: number;
  };
  ui: {
    page: number;
    search: string;
    sortBy: string;
    order: 'asc' | 'desc';
    selectedUser: User | null;
  };
  status: {
    loading: boolean;
    error: string | null;
    requestStatus: 'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR';
  };
}

const initialState: State = {
  data: { users: [], totalPages: 1 },
  ui: { page: 1, search: '', sortBy: 'createdAt', order: 'desc', selectedUser: null },
  status: { loading: false, error: null, requestStatus: 'IDLE' },
};

export type Action =
  | { type: 'FETCH_INIT' }
  | { type: 'FETCH_SUCCESS'; payload: { users: User[]; totalPages: number } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_SELECTED_USER'; payload: User | null }
  | { type: 'CRUD_SUCCESS' };

function usersReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, status: { ...state.status, loading: true, error: null, requestStatus: 'LOADING' } };
    case 'FETCH_SUCCESS':
      return { 
        ...state, 
        data: action.payload, 
        status: { loading: false, error: null, requestStatus: 'SUCCESS' } 
      };
    case 'FETCH_ERROR':
      return { ...state, status: { loading: false, error: action.payload, requestStatus: 'ERROR' } };
    case 'SET_PAGE':
      return { ...state, ui: { ...state.ui, page: action.payload } };
    case 'SET_SEARCH':
      return { ...state, ui: { ...state.ui, search: action.payload, page: 1 } };
    case 'SET_SELECTED_USER':
      return { ...state, ui: { ...state.ui, selectedUser: action.payload } };
    case 'CRUD_SUCCESS':
      return { ...state, status: { ...state.status, requestStatus: 'SUCCESS' } };
    default:
      return state;
  }
}

export const UsersContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

export const UsersProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(usersReducer, initialState);
  return (
    <UsersContext.Provider value={{ state, dispatch }}>
      {children}
    </UsersContext.Provider>
  );
};