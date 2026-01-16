// src/app/shared/utils/cart-utils.ts
import { CartItem } from '../../core/models/cart.model';

export class CartUtils {
  static calculateCartTotal(items: CartItem[]): number {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  static calculateItemCount(items: CartItem[]): number {
    return items.reduce((count, item) => count + item.quantity, 0);
  }

  static calculateTax(subtotal: number, taxRate: number = 0.08): number {
    return parseFloat((subtotal * taxRate).toFixed(2));
  }

  static calculateShipping(subtotal: number, freeShippingThreshold: number = 50): number {
    if (subtotal >= freeShippingThreshold || subtotal === 0) {
      return 0;
    }
    return 5.99; // Standard shipping
  }

  static calculateGrandTotal(subtotal: number, shipping: number, tax: number): number {
    return parseFloat((subtotal + shipping + tax).toFixed(2));
  }

  static formatCartSummary(items: CartItem[]): {
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
    itemCount: number;
  } {
    const subtotal = this.calculateCartTotal(items);
    const shipping = this.calculateShipping(subtotal);
    const tax = this.calculateTax(subtotal);
    const total = this.calculateGrandTotal(subtotal, shipping, tax);
    const itemCount = this.calculateItemCount(items);

    return { subtotal, shipping, tax, total, itemCount };
  }
}