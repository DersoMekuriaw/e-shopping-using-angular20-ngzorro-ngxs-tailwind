// src/app/core/services/api/cart.service.ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Cart } from '../../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private api = inject(ApiService);

  getCart(): Observable<Cart> {
    return this.api.get<Cart>('/cart');
  }

  addToCart(productId: string, quantity: number): Observable<Cart> {
    return this.api.post<Cart>('/cart/add', { productId, quantity });
  }

  updateItem(cartItemId: string, quantity: number): Observable<Cart> {
    return this.api.put<Cart>('/cart/update', { cartItemId, quantity });
  }

  removeItem(cartItemId: string): Observable<Cart> {
    return this.api.delete<Cart>(`/cart/remove/${cartItemId}`);
  }

  clearCart(): Observable<void> {
    return this.api.delete<void>('/cart/clear');
  }
}