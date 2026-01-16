// src/app/core/services/api/products.service.ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Product, Category } from '../../models/product.model';

export interface ProductFilter {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  page?: number;
  size?: number;
  tags?: string[];
  featured?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private api = inject(ApiService);

  getProducts(filter: ProductFilter = {}): Observable<{ 
    content: Product[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
  }> {
    return this.api.get('/products', filter);
  }

  getProductById(id: string): Observable<Product> {
    return this.api.get<Product>(`/products/${id}`);
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.api.get<Product[]>('/products/featured');
  }

  getCategories(): Observable<Category[]> {
    return this.api.get<Category[]>('/products/categories');
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.api.post<Product>('/products', product);
  }

  updateProduct(id: string, product: Partial<Product>): Observable<Product> {
    return this.api.put<Product>(`/products/${id}`, product);
  }

  deleteProduct(id: string): Observable<void> {
    return this.api.delete<void>(`/products/${id}`);
  }

  uploadImage(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.api.post<{ url: string }>('/products/upload-image', formData);
  }
}