import axios from 'axios';
import { Item, CreateItemInput, UpdateItemInput } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://your-api-endpoint.execute-api.us-east-1.amazonaws.com/dev';

const getAuthHeader = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('idToken') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const handleError = (error: any) => {
  if (error.response?.status === 401) {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('idToken');
      window.location.href = '/login';
    }
  }
  throw error;
};

export const itemsApi = {
  getAll: () => 
    axios.get<Item[]>(`${API_BASE_URL}/items`, { headers: getAuthHeader() })
      .then(res => res.data)
      .catch(handleError),
  
  getById: (id: string) => 
    axios.get<Item>(`${API_BASE_URL}/items/${id}`, { headers: getAuthHeader() })
      .then(res => res.data)
      .catch(handleError),
  
  create: (data: CreateItemInput) => 
    axios.post<Item>(`${API_BASE_URL}/items`, data, { headers: getAuthHeader() })
      .then(res => res.data)
      .catch(handleError),
  
  update: (id: string, data: UpdateItemInput) => 
    axios.put<Item>(`${API_BASE_URL}/items/${id}`, data, { headers: getAuthHeader() })
      .then(res => res.data)
      .catch(handleError),
  
  delete: (id: string) => 
    axios.delete(`${API_BASE_URL}/items/${id}`, { headers: getAuthHeader() })
      .then(res => res.data)
      .catch(handleError),
};
