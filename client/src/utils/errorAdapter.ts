export const normalizeError = (error: any): string => {
  if (error.response && error.response.data) {
    if (error.response.data.type === 'Validation_Error') return 'Помилка валідації даних';
    return error.response.data.message || 'Помилка сервера';
  }
  return error.message || 'Невідома помилка мережі';
};