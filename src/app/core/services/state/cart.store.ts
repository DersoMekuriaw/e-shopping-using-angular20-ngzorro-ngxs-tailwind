// src/app/core/services/state/cart.store.ts
import { Injectable, signal, computed } from '@angular/core';
import { CartService } from '../api/cart.service';
import { Cart, CartItem } from '../../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartStore {
  private state = signal<{
    cart: Cart | null;
    isLoading: boolean;
    error: string | null;
  }>({
    cart: null,
    isLoading: false,
    error: null
  });

  // Selectors
  cart = () => this.state().cart;
  items = computed(() => this.state().cart?.items || []);
  total = computed(() => this.state().cart?.total || 0);
  itemCount = computed(() => 
    this.state().cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0
  );
  isLoading = () => this.state().isLoading;

  constructor(private cartService: CartService) {}

  // Actions
  async loadCart() {
    this.state.update(s => ({ ...s, isLoading: true, error: null }));
    try {
      const cart = await this.cartService.getCart().toPromise();
      this.state.update(s => ({ ...s, cart, isLoading: false }));
    } catch (error: any) {
      this.state.update(s => ({ 
        ...s, 
        error: error.error?.message || 'Failed to load cart',
        isLoading: false 
      }));
    }
  }

  async addToCart(productId: string, quantity: number = 1) {
    this.state.update(s => ({ ...s, isLoading: true }));
    try {
      const cart = await this.cartService.addToCart(productId, quantity).toPromise();
      this.state.update(s => ({ ...s, cart, isLoading: false }));
    } catch (error: any) {
      this.state.update(s => ({ 
        ...s, 
        error: error.error?.message || 'Failed to add to cart',
        isLoading: false 
      }));
    }
  }

  async updateQuantity(itemId: string, quantity: number) {
    if (quantity < 1) return;
    
    this.state.update(s => ({ ...s, isLoading: true }));
    try {
      const cart = await this.cartService.updateItem(itemId, quantity).toPromise();
      this.state.update(s => ({ ...s, cart, isLoading: false }));
    } catch (error: any) {
      this.state.update(s => ({ 
        ...s, 
        error: error.error?.message || 'Failed to update cart',
        isLoading: false 
      }));
    }
  }

  async removeItem(itemId: string) {
    this.state.update(s => ({ ...s, isLoading: true }));
    try {
      const cart = await this.cartService.removeItem(itemId).toPromise();
      this.state.update(s => ({ ...s, cart, isLoading: false }));
    } catch (error: any) {
      this.state.update(s => ({ 
        ...s, 
        error: error.error?.message || 'Failed to remove item',
        isLoading: false 
      }));
    }
  }

  async clearCart() {
    this.state.update(s => ({ ...s, isLoading: true }));
    try {
      await this.cartService.clearCart().toPromise();
      this.state.update(s => ({ ...s, cart: null, isLoading: false }));
    } catch (error: any) {
      this.state.update(s => ({ 
        ...s, 
        error: error.error?.message || 'Failed to clear cart',
        isLoading: false 
      }));
    }
  }
}