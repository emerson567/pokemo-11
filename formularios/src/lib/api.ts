import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const loginApi = async (username: string, password: string) => {
  const { data } = await api.post('/auth/login', { username, password });
  return data; 
};

export const getPokemonApi = async (token: string) => {
  const { data } = await api.get('/pokemon', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return data.data; 
};
