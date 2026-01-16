// src/app/portal/pages/checkout/checkout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { CartStore } from '../../../core/services/state/cart.store';
import { UiStore } from '../../../core/services/state/ui.store';
import { OrdersService } from '../../../core/services/api/orders.service';
import { CartItem } from '../../../core/models/cart.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    NzStepsModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzRadioModule,
    NzSelectModule,
    NzCardModule,
    NzIconModule,
    NzSpinModule,
    NzAlertModule
  ],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {
  currentStep = 0;
  isPlacingOrder = false;
  checkoutForm: FormGroup;
  
  items = this.cartStore.items;
  total = this.cartStore.total;

  constructor(
    private fb: FormBuilder,
    private cartStore: CartStore,
    private ordersService: OrdersService,
    private uiStore: UiStore,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      // Shipping
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      country: ['US', Validators.required],
      saveAddress: [true],
      
      // Payment
      paymentMethod: ['CREDIT_CARD', Validators.required]
    });
  }

  ngOnInit(): void {
    // Load cart data
    this.cartStore.loadCart();
  }

  isStepValid(step: number): boolean {
    switch (step) {
      case 0: // Shipping
        const shippingFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
        return shippingFields.every(field => this.checkoutForm.get(field)?.valid);
      case 1: // Payment
        return this.checkoutForm.get('paymentMethod')?.valid || false;
      case 2: // Review
        return this.checkoutForm.valid;
      default:
        return false;
    }
  }

  nextStep(): void {
    if (this.isStepValid(this.currentStep)) {
      this.currentStep++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  previousStep(): void {
    this.currentStep--;
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    return parseFloat((subtotal + shipping + tax).toFixed(2));
  }

  getPaymentMethodIcon(): string {
    const method = this.checkoutForm.get('paymentMethod')?.value;
    switch (method) {
      case 'CREDIT_CARD': return 'credit-card';
      case 'PAYPAL': return 'pay-circle';
      case 'APPLE_PAY': return 'apple';
      default: return 'credit-card';
    }
  }

  getPaymentMethodLabel(): string {
    const method = this.checkoutForm.get('paymentMethod')?.value;
    switch (method) {
      case 'CREDIT_CARD': return 'Credit/Debit Card';
      case 'PAYPAL': return 'PayPal';
      case 'APPLE_PAY': return 'Apple Pay';
      default: return 'Credit Card';
    }
  }

  async placeOrder() {
    if (this.checkoutForm.invalid || this.items().length === 0) return;

    try {
      this.isPlacingOrder = true;
      
      const orderData = {
        shippingAddress: {
          firstName: this.checkoutForm.get('firstName')?.value,
          lastName: this.checkoutForm.get('lastName')?.value,
          email: this.checkoutForm.get('email')?.value,
          phone: this.checkoutForm.get('phone')?.value,
          address: this.checkoutForm.get('address')?.value,
          city: this.checkoutForm.get('city')?.value,
          state: this.checkoutForm.get('state')?.value,
          zipCode: this.checkoutForm.get('zipCode')?.value,
          country: this.checkoutForm.get('country')?.value
        },
        paymentMethod: this.checkoutForm.get('paymentMethod')?.value,
        cartItems: this.items().map(item => ({
          productId: item.id,
          quantity: item.quantity
        })),
        totalAmount: this.getGrandTotal()
      };

      const order = await this.ordersService.createOrder(orderData).toPromise();
      
      // Clear cart after successful order
      await this.cartStore.clearCart();
      
      this.uiStore.showToast('Order placed successfully!', 'success');
      
      // Redirect to order confirmation
      this.router.navigate(['/portal/orders', order.id]);
    } catch (error) {
      this.uiStore.showToast('Failed to place order', 'error');
    } finally {
      this.isPlacingOrder = false;
    }
  }
}