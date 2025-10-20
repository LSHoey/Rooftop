import { post } from './api.ts';

interface LoginResponse {
  token: string;
  message: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export const login = async (email: string, password: string) => {
  const response: LoginResponse = await post('/auth/login', {
    body: JSON.stringify({ email, password }),
  });

  if (!response.token) {
    throw new Error(response.message || 'Login failed');
  }

  // Save token to localStorage
  localStorage.setItem('token', response.token);

  return response.user;
};
