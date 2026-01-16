// src/app/portal/pages/cart/cart.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { CartStore } from '../../../core/services/state/cart.store';
import { UiStore } from '../../../core/services/state/ui.store';
import { CartItem } from '../../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NzTableModule,
    NzButtonModule,
    NzIconModule,
    NzInputNumberModule,
    NzEmptyModule,
    NzAlertModule,
    NzSpinModule,
    NzCardModule,
    NzBadgeModule
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white border-b">
        <div class="container mx-auto px-4 py-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
              <p class="text-gray-600">Review your items and proceed to checkout</p>
            </div>
            <div class="flex items-center">
              <nz-badge [nzCount]="itemCount()" class="mr-4">
                <span nz-icon nzType="shopping-cart" nzTheme="outline" class="text-3xl text-primary-600"></span>
              </nz-badge>
            </div>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4 py-8">
        @if (isLoading()) {
          <div class="text-center py-12">
            <nz-spin nzSize="large"></nz-spin>
            <p class="mt-4 text-gray-600">Loading cart...</p>
          </div>
        } @else if (items().length === 0) {
          <!-- Empty Cart -->
          <div class="max-w-2xl mx-auto text-center py-16">
            <div class="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center">
              <span nz-icon nzType="shopping-cart" nzTheme="outline" class="text-5xl text-primary-600"></span>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p class="text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                routerLink="/portal" 
                nz-button 
                nzSize="large"
                nzType="primary"
                class="px-8"
              >
                Continue Shopping
              </a>
              <a 
                routerLink="/portal/deals" 
                nz-button 
                nzSize="large"
                nzType="default"
                class="px-8"
              >
                View Today's Deals
              </a>
            </div>
          </div>
        } @else {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Cart Items -->
            <div class="lg:col-span-2">
              <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                <!-- Cart Header -->
                <div class="border-b p-6">
                  <div class="flex items-center justify-between">
                    <h2 class="text-xl font-semibold text-gray-900">Cart Items ({{ itemCount() }})</h2>
                    <button
                      nz-button
                      nzType="text"
                      nzDanger
                      (click)="clearCart()"
                      class="text-sm"
                    >
                      <span nz-icon nzType="delete" nzTheme="outline" class="mr-1"></span>
                      Clear Cart
                    </button>
                  </div>
                </div>

                <!-- Cart Items List -->
                <div class="divide-y">
                  @for (item of items(); track item.id) {
                    <div class="p-6 hover:bg-gray-50 transition-colors">
                      <div class="flex flex-col sm:flex-row gap-6">
                        <!-- Product Image -->
                        <div class="sm:w-32">
                          <img
                            [src]="item.productImage || 'assets/images/placeholder.jpg'"
                            [alt]="item.productName"
                            class="w-full h-32 object-cover rounded-lg"
                          />
                        </div>

                        <!-- Product Details -->
                        <div class="flex-1">
                          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div class="flex-1">
                              <h3 class="font-semibold text-gray-900 hover:text-primary-600 cursor-pointer mb-2">
                                {{ item.productName }}
                              </h3>
                              <p class="text-gray-500 text-sm">SKU: {{ item.id.slice(0, 8) }}</p>
                              
                              <!-- Price -->
                              <div class="mt-4">
                                <span class="text-xl font-bold text-gray-900">
                                  {{ item.price | currency:'USD':'symbol':'1.2-2' }}
                                </span>
                                <span class="text-gray-500 text-sm ml-2">each</span>
                              </div>
                            </div>

                            <!-- Quantity & Remove -->
                            <div class="flex items-center gap-6">
                              <!-- Quantity Controls -->
                              <div class="flex items-center border rounded-lg">
                                <button
                                  type="button"
                                  class="px-3 py-1 text-gray-600 hover:text-gray-800 disabled:text-gray-300"
                                  (click)="updateQuantity(item.id, item.quantity - 1)"
                                  [disabled]="item.quantity <= 1"
                                >
                                  -
                                </button>
                                <span class="px-4 py-1 font-medium min-w-12 text-center">
                                  {{ item.quantity }}
                                </span>
                                <button
                                  type="button"
                                  class="px-3 py-1 text-gray-600 hover:text-gray-800"
                                  (click)="updateQuantity(item.id, item.quantity + 1)"
                                >
                                  +
                                </button>
                              </div>

                              <!-- Item Total -->
                              <div class="text-right min-w-32">
                                <div class="text-lg font-bold text-gray-900">
                                  {{ (item.price * item.quantity) | currency:'USD':'symbol':'1.2-2' }}
                                </div>
                                <button
                                  nz-button
                                  nzType="text"
                                  nzSize="small"
                                  nzDanger
                                  (click)="removeItem(item.id)"
                                  class="text-sm mt-1"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  }
                </div>

                <!-- Continue Shopping -->
                <div class="p-6 border-t">
                  <a 
                    routerLink="/portal/products" 
                    nz-button 
                    nzType="default"
                    class="w-full sm:w-auto"
                  >
                    <span nz-icon nzType="arrow-left" nzTheme="outline" class="mr-2"></span>
                    Continue Shopping
                  </a>
                </div>
              </div>

              <!-- Promo Code -->
              <div class="mt-6 bg-white rounded-2xl shadow-lg p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Have a promo code?</h3>
                <div class="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    [(ngModel)]="promoCode"
                  />
                  <button
                    nz-button
                    nzType="default"
                    (click)="applyPromoCode()"
                    [disabled]="!promoCode"
                    class="border-primary-500 text-primary-600 hover:border-primary-600 hover:text-primary-700"
                  >
                    Apply
                  </button>
                </div>
                @if (appliedPromoCode) {
                  <nz-alert
                    nzType="success"
                    nzMessage="Promo code applied!"
                    class="mt-4"
                  ></nz-alert>
                }
              </div>
            </div>

            <!-- Order Summary -->
            <div class="lg:col-span-1">
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2 class="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>

                <!-- Summary Details -->
                <div class="space-y-4 mb-6">
                  <div class="flex justify-between">
                    <span class="text-gray-600">Subtotal</span>
                    <span class="font-medium">{{ total() | currency:'USD':'symbol':'1.2-2' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Shipping</span>
                    <span class="font-medium">
                      {{ getShippingCost() | currency:'USD':'symbol':'1.2-2' }}
                    </span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Tax</span>
                    <span class="font-medium">
                      {{ getTax() | currency:'USD':'symbol':'1.2-2' }}
                    </span>
                  </div>
                  @if (appliedPromoCode) {
                    <div class="flex justify-between text-green-600">
                      <span>Discount ({{ appliedPromoCode }})</span>
                      <span class="font-medium">-$10.00</span>
                    </div>
                  }
                </div>

                <!-- Total -->
                <div class="border-t pt-4 mb-6">
                  <div class="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span class="text-primary-600 text-xl">
                      {{ getGrandTotal() | currency:'USD':'symbol':'1.2-2' }}
                    </span>
                  </div>
                  <p class="text-gray-500 text-sm mt-2">
                    Including {{ getTax() | currency:'USD':'symbol':'1.2-2' }} in taxes
                  </p>
                </div>

                <!-- Checkout Button -->
                <a 
                  routerLink="/portal/checkout" 
                  nz-button 
                  nzType="primary"
                  nzSize="large"
                  nzBlock
                  class="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 h-12 text-lg font-semibold"
                >
                  Proceed to Checkout
                </a>

                <!-- Payment Methods -->
                <div class="mt-6 pt-6 border-t">
                  <p class="text-gray-600 text-sm mb-4">We accept:</p>
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                      <span class="text-xs font-bold text-gray-700">VISA</span>
                    </div>
                    <div class="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                      <span class="text-xs font-bold text-gray-700">MC</span>
                    </div>
                    <div class="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                      <span class="text-xs font-bold text-gray-700">AMEX</span>
                    </div>
                    <div class="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                      <span class="text-xs font-bold text-gray-700">PP</span>
                    </div>
                  </div>
                </div>

                <!-- Security Badge -->
                <div class="mt-6 pt-6 border-t">
                  <div class="flex items-center justify-center text-gray-600">
                    <span nz-icon nzType="lock" nzTheme="filled" class="text-green-500 mr-2"></span>
                    <span class="text-sm">Secure checkout • 256-bit SSL encryption</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class CartComponent implements OnInit {
  items = this.cartStore.items;
  total = this.cartStore.total;
  itemCount = this.cartStore.itemCount;
  isLoading = this.cartStore.isLoading;
  
  promoCode = '';
  appliedPromoCode = '';

  constructor(
    private cartStore: CartStore,
    private uiStore: UiStore
  ) {}

  ngOnInit(): void {
    this.cartStore.loadCart();
  }

  async updateQuantity(itemId: string, quantity: number) {
    try {
      await this.cartStore.updateQuantity(itemId, quantity);
    } catch (error) {
      this.uiStore.showToast('Failed to update quantity', 'error');
    }
  }

  async removeItem(itemId: string) {
    try {
      await this.cartStore.removeItem(itemId);
      this.uiStore.showToast('Item removed from cart', 'success');
    } catch (error) {
      this.uiStore.showToast('Failed to remove item', 'error');
    }
  }

  async clearCart() {
    try {
      await this.cartStore.clearCart();
      this.uiStore.showToast('Cart cleared', 'success');
    } catch (error) {
      this.uiStore.showToast('Failed to clear cart', 'error');
    }
  }

  applyPromoCode() {
    if (this.promoCode) {
      this.appliedPromoCode = this.promoCode;
      this.promoCode = '';
      this.uiStore.showToast('Promo code applied!', 'success');
    }
  }

  getShippingCost(): number {
    const subtotal = this.total();
    return subtotal >= 50 || subtotal === 0 ? 0 : 5.99;
  }

  getTax(): number {
    return parseFloat((this.total() * 0.08).toFixed(2));
  }

  getGrandTotal(): number {
    const subtotal = this.total();
    const shipping = this.getShippingCost();
    const tax = this.getTax();
    const discount = this.appliedPromoCode ? 10 : 0;
    return parseFloat((subtotal + shipping + tax - discount).toFixed(2));
  }
}