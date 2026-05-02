import { useState, useEffect } from 'react';
import type { User } from '../types/user.types';

interface Props {
  onSubmit: (data: Omit<User, 'id' | 'createdAt'>) => Promise<void>;
  initialData?: User | null;
  onCancel?: () => void;
}

export const UserForm = ({ onSubmit, initialData, onCancel }: Props) => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', department: '' });

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName,
        lastName: initialData.lastName,
        email: initialData.email,
        department: initialData.department || ''
      });
    } else {
      setFormData({ firstName: '', lastName: '', email: '', department: '' });
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
    if (!initialData) setFormData({ firstName: '', lastName: '', email: '', department: '' });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
      <input placeholder="Ім'я" required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
      <input placeholder="Прізвище" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
      <input type="email" placeholder="Email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
      <input placeholder="Підрозділ" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} />
      
      <button type="submit" style={{ cursor: 'pointer' }}>
        {initialData ? 'Зберегти зміни' : 'Додати користувача'}
      </button>
      
      {initialData && (
        <button type="button" onClick={onCancel} style={{ cursor: 'pointer' }}>Скасувати</button>
      )}
    </form>
  );
};