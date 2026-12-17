import apiClient from './api';
import { Product } from '../types';

const getImageUrl = (product: Record<string, unknown>): string => {
  if (typeof product.image_url === 'string' && product.image_url) {
    return product.image_url;
  }
  if (typeof product.imageUrl === 'string' && product.imageUrl) {
    return product.imageUrl;
  }
  return '/product-images/placeholder.jpg';
};

const mapProduct = (product: Record<string, any>): Product => ({
  id: product.id,
  name: product.name,
  description: product.description,
  price: parseFloat(product.price),
  originalPrice: product.compare_price
    ? parseFloat(product.compare_price)
    : product.originalPrice
      ? parseFloat(product.originalPrice)
      : undefined,
  imageUrl: getImageUrl(product),
  category: product.category || product.category_id || 'luxury',
  brand: product.brand,
  inventory: product.inventory_quantity ?? product.inventory ?? 0,
  inventory_quantity: product.inventory_quantity,
  rating: product.rating || 4.5,
  reviewCount: product.reviewCount || 24,
  isNew: Boolean(product.is_featured || product.new_arrival || product.isNew),
  discountPercentage: product.discountPercentage,
  createdAt: product.created_at || product.createdAt || '',
  updatedAt: product.updated_at || product.updatedAt || '',
  images: product.images || [],
});

export const productService = {
  getAll: async (): Promise<Product[]> => {
    const response = await apiClient.get('/products');
    const apiResponse = response.data;

    if (apiResponse?.success && Array.isArray(apiResponse.data?.products)) {
      return apiResponse.data.products.map(mapProduct);
    }

    if (Array.isArray(apiResponse)) {
      return apiResponse.map(mapProduct);
    }

    return [];
  },

  getById: async (id: string): Promise<Product> => {
    const response = await apiClient.get(`/products/${id}`);
    const product = response.data?.data || response.data;
    return mapProduct(product);
  },

  getByCategory: async (category: string): Promise<Product[]> => {
    const response = await apiClient.get(`/products?category=${encodeURIComponent(category)}`);
    const data = response.data?.data?.products || response.data;
    return Array.isArray(data) ? data.map(mapProduct) : [];
  },

  search: async (query: string): Promise<Product[]> => {
    const response = await apiClient.get(`/products/search?q=${encodeURIComponent(query)}`);
    const data = response.data?.data?.products || response.data;
    return Array.isArray(data) ? data.map(mapProduct) : [];
  },
};
