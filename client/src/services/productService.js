import API from "./api";

// Get All Products
export const getProducts = () =>
  API.get("/products");

// Get Single Product
export const getProductById = (id) =>
  API.get(`/products/${id}`);

// Create Product
export const createProduct = (data) =>
  API.post("/products", data);

// Update Product
export const updateProduct = (id, data) =>
  API.put(`/products/${id}`, data);

// Delete Product
export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);