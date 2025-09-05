import axios from 'axios';

const BASE_URL = 'https://fakestoreapi.com/products';

export const fetchProducts = () => axios.get(BASE_URL);

export const addProduct = (product) => axios.post(BASE_URL, product);

export const updateProduct = (id, product) => axios.put(`${BASE_URL}/${id}`, product);

export const deleteProduct = (id) => axios.delete(`${BASE_URL}/${id}`);

export const fetchProductsByCategory = (category) =>
  axios.get(`${BASE_URL}/category/${category}`);