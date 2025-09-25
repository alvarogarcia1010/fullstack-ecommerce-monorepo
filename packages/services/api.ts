import axios from 'axios';
import { Product } from './types';

const API_BASE_URL = 'https://fakestoreapi.com';

export class ProductService {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async getProducts(): Promise<Product[]> {
    try {
      const response = await axios.get<Product[]>(`${this.baseURL}/products`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products');
    }
  }

  async getProduct(id: number): Promise<Product> {
    try {
      const response = await axios.get<Product>(`${this.baseURL}/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw new Error(`Failed to fetch product ${id}`);
    }
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const response = await axios.get<Product[]>(`${this.baseURL}/products/category/${category}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching products for category ${category}:`, error);
      throw new Error(`Failed to fetch products for category ${category}`);
    }
  }
}

export const productService = new ProductService();
