const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5000/api';

const token = () => localStorage.getItem('token');

const defaultHeaders = {
  'Content-Type': 'application/json',
};

type RequestOptions = {
  headers?: Record<string, string>;
  body?: any;
  requiresAuth?: boolean;
};

export async function get<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    ...defaultHeaders,
    ...options.headers,
  };

  if (options.requiresAuth) {
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    throw new Error(`GET ${endpoint} failed with status ${response.status}`);
  }

  return await response.json();
}

export async function post<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    ...defaultHeaders,
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: options.body,
  });

  if (!response.ok) {
    throw new Error(`POST ${endpoint} failed with status ${response.status}`);
  }

  return await response.json();
}

    