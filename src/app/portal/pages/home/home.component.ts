// src/app/portal/pages/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { ProductsService } from '../../../core/services/api/products.service';
import { CartStore } from '../../../core/services/state/cart.store';
import { UiStore } from '../../../core/services/state/ui.store';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NzCarouselModule,
    NzButtonModule,
    NzGridModule,
    NzCardModule,
    NzIconModule,
    ProductCardComponent
  ],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  categories = [
    { id: '1', name: 'Electronics', icon: '📱' },
    { id: '2', name: 'Fashion', icon: '👕' },
    { id: '3', name: 'Home & Kitchen', icon: '🏠' },
    { id: '4', name: 'Beauty', icon: '💄' }
  ];

  constructor(
    private productsService: ProductsService,
    private cartStore: CartStore,
    private uiStore: UiStore
  ) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  async loadFeaturedProducts() {
    try {
      this.uiStore.setLoading(true);
      const response = await this.productsService.getFeaturedProducts().toPromise();
      this.featuredProducts = response || [];
    } catch (error) {
      this.uiStore.showToast('Failed to load featured products', 'error');
    } finally {
      this.uiStore.setLoading(false);
    }
  }

  async onAddToCart(productId: string) {
    try {
      await this.cartStore.addToCart(productId, 1);
      this.uiStore.showToast('Product added to cart!', 'success');
    } catch (error) {
      this.uiStore.showToast('Failed to add product to cart', 'error');
    }
  }

  onToggleWishlist(productId: string) {
    // Implement wishlist functionality
    this.uiStore.showToast('Added to wishlist', 'success');
  }
}