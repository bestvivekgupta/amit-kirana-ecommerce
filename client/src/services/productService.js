import products from "../data/products";

export const getAllProducts = () => {
  return products;
};

export const getProductById = (id) => {
  return products.find(
    (product) => product.id === Number(id)
  );
};

export const getProductsByCategory = (category) => {
  return products.filter(
    (product) =>
      product.category.toLowerCase() ===
      category.toLowerCase()
  );
};

export const searchProducts = (query) => {
  return products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );
};