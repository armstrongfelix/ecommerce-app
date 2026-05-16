const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = {
  async get(endpoint) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`API Error on GET ${endpoint}:`, error);
      throw error;
    }
  },

  async getProduct(id) {
    if (!id) {
      throw new Error("Product ID is required");
    }
    return this.get(`/products/${id}`);
  },

  async getAllProducts() {
    return this.get("/products");
  },

  async getProductsByCategory(category) {
    if (!category) {
      throw new Error("Category is required");
    }
    return this.get(`/products/category/${category}`);
  },

  async getAllCategories() {
    return this.get("/products/categories");
  },
};
