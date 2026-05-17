// src/services/authService.js
const API_URL = 'http://localhost:5030/api';

// Сохраняем токен в localStorage
export const setToken = (token) => {
  localStorage.setItem('token', token);
};

// Получаем токен из localStorage
export const getToken = () => {
  return localStorage.getItem('token');
};

// Удаляем токен (при выходе)
export const removeToken = () => {
  localStorage.removeItem('token');
};

// Регистрация
export const register = async (username, email, password) => {
  const response = await fetch(`${API_URL}/Auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, email, password }),
  });
  
  const data = await response.json();
  
  if (response.ok && data.token) {
    setToken(data.token);
    return { success: true, user: data };
  }
  
  return { success: false, error: data.message || 'Ошибка регистрации' };
};

// Логин
export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/Auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  
  const data = await response.json();
  
  if (response.ok && data.token) {
    setToken(data.token);
    return { success: true, user: data };
  }
  
  return { success: false, error: data.message || 'Ошибка входа' };
};

// Проверка текущего пользователя
export const getCurrentUser = async () => {
  const token = getToken();
  if (!token) return null;
  
  const response = await fetch(`${API_URL}/Auth/me`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  if (response.ok) {
    return await response.json();
  }
  
  return null;
};

// Выход
export const logout = () => {
  removeToken();
};