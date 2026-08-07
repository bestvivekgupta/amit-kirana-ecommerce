import API from "./api";

// Get All Categories
export const getCategories = () => API.get("/categories");

// Create Category
export const createCategory = (data) =>
  API.post("/categories", data);

// Delete Category
export const deleteCategory = (id) =>
  API.delete(`/categories/${id}`);

// Update Category
export const updateCategory = (id, data) =>
  API.put(`/categories/${id}`, data);