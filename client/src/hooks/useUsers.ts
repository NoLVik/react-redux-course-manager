import { useContext, useEffect, useCallback } from 'react';
import { UsersContext } from '../state/UsersContext';
import { usersApi } from '../api/usersApi';
import type { User } from '../types/user.types';
import { normalizeError } from '../utils/errorAdapter';

export const useUsers = () => {
  const context = useContext(UsersContext);
  if (!context) throw new Error('useUsers must be used within a UsersProvider');
  const { state, dispatch } = context;

  const fetchUsers = useCallback(async () => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      const response = await usersApi.getUsers(state.ui.page, state.ui.search, state.ui.sortBy, state.ui.order);
      dispatch({ type: 'FETCH_SUCCESS', payload: { users: response.users, totalPages: response.totalPages || 1 } });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: normalizeError(err) });
    }
  }, [state.ui.page, state.ui.search, state.ui.sortBy, state.ui.order, dispatch]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const createUser = async (data: Omit<User, 'id' | 'createdAt'>) => {
    try {
      dispatch({ type: 'FETCH_INIT' });
      await usersApi.createUser(data);
      dispatch({ type: 'CRUD_SUCCESS' });
      fetchUsers();
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: normalizeError(err) });
    }
  };

  const updateUser = async (id: number, data: Omit<User, 'id' | 'createdAt'>) => {
    try {
      dispatch({ type: 'FETCH_INIT' });
      await usersApi.updateUser(id, data);
      dispatch({ type: 'CRUD_SUCCESS' });
      dispatch({ type: 'SET_SELECTED_USER', payload: null });
      fetchUsers();
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: normalizeError(err) });
    }
  };

  const deleteUser = async (id: number) => {
    if (!window.confirm('Ви впевнені?')) return;
    try {
      dispatch({ type: 'FETCH_INIT' });
      await usersApi.deleteUser(id);
      dispatch({ type: 'CRUD_SUCCESS' });
      fetchUsers();
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: normalizeError(err) });
    }
  };

  return {
    state,
    dispatch,
    actions: { fetchUsers, createUser, updateUser, deleteUser }
  };
};