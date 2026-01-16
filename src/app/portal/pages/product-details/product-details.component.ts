// src/app/portal/pages/product-details/product-details.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzRateModule } from 'ng-zorro-antd/rate';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { ProductsService } from '../../../core/services/api/products.service';
import { CartStore } from '../../../core/services/state/cart.store';
import { UiStore } from '../../../core/services/state/ui.store';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NzGridModule,
    NzButtonModule,
    NzIconModule,
    NzRateModule,
    NzTabsModule,
    NzSpinModule,
    NzInputNumberModule,
    NzAlertModule
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      @if (isLoading) {
        <div class="container mx-auto px-4 py-12 text-center">
          <nz-spin nzSize="large"></nz-spin>
          <p class="mt-4 text-gray-600">Loading product details...</p>
        </div>
      } @else if (product) {
        <!-- Breadcrumb -->
        <div class="bg-white border-b">
          <div class="container mx-auto px-4 py-4">
            <nav class="flex items-center text-sm text-gray-600">
              <a routerLink="/portal" class="hover:text-primary-600">Home</a>
              <span nz-icon nzType="right" nzTheme="outline" class="mx-2 text-gray-400"></span>
              <a routerLink="/portal/products" class="hover:text-primary-600">Products</a>
              <span nz-icon nzType="right" nzTheme="outline" class="mx-2 text-gray-400"></span>
              @if (product.category) {
                <a 
                  [routerLink]="['/portal/products']" 
                  [queryParams]="{ categoryId: product.category.id }"
                  class="hover:text-primary-600"
                >
                  {{ product.category.name }}
                </a>
                <span nz-icon nzType="right" nzTheme="outline" class="mx-2 text-gray-400"></span>
              }
              <span class="text-gray-900 font-medium">{{ product.name }}</span>
            </nav>
          </div>
        </div>

        <div class="container mx-auto px-4 py-8">
          <div class="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div class="p-8">
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <!-- Product Images -->
                <div>
                  <!-- Main Image -->
                  <div class="mb-4">
                    <img
                      [src]="selectedImage || product.images[0]?.url || 'assets/images/placeholder.jpg'"
                      [alt]="product.name"
                      class="w-full h-96 object-contain rounded-2xl bg-gray-50"
                    />
                  </div>
                  
                  <!-- Thumbnails -->
                  @if (product.images.length > 1) {
                    <div class="grid grid-cols-4 gap-3">
                      @for (image of product.images; track image.id) {
                        <button
                          (click)="selectedImage = image.url"
                          [class]="'rounded-lg overflow-hidden border-2 ' + (selectedImage === image.url ? 'border-primary-500' : 'border-gray-200')"
                          class="p-1 hover:border-primary-300 transition-colors"
                        >
                          <img
                            [src]="image.url"
                            [alt]="image.altText"
                            class="w-full h-20 object-cover rounded"
                          />
                        </button>
                      }
                    </div>
                  }
                </div>

                <!-- Product Info -->
                <div>
                  <!-- Category & Brand -->
                  <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-3">
                      <span class="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium">
                        {{ product.category?.name || 'Uncategorized' }}
                      </span>
                      @if (product.isFeatured) {
                        <span class="px-3 py-1 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-600 rounded-full text-sm font-medium">
                          Featured
                        </span>
                      }
                    </div>
                    
                    <!-- Wishlist Button -->
                    <button
                      nz-button
                      nzType="text"
                      nzShape="circle"
                      (click)="toggleWishlist()"
                      class="text-gray-400 hover:text-red-500"
                    >
                      <span 
                        nz-icon 
                        [nzType]="isInWishlist ? 'heart' : 'heart-outline'" 
                        [nzTheme]="isInWishlist ? 'filled' : 'outline'"
                        class="text-xl"
                      ></span>
                    </button>
                  </div>

                  <!-- Title -->
                  <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ product.name }}</h1>

                  <!-- Rating -->
                  <div class="flex items-center gap-4 mb-6">
                    <div class="flex items-center">
                      <nz-rate 
                        [ngModel]="product.rating || 0" 
                        nzAllowHalf 
                        nzDisabled
                        class="text-lg"
                      ></nz-rate>
                      <span class="text-gray-600 ml-2">
                        {{ product.rating?.toFixed(1) || '0.0' }}
                      </span>
                    </div>
                    <span class="text-gray-500">•</span>
                    <span class="text-gray-600">{{ product.reviewCount || 0 }} reviews</span>
                    <span class="text-gray-500">•</span>
                    <span class="text-gray-600">{{ product.stockQuantity }} in stock</span>
                  </div>

                  <!-- Price -->
                  <div class="mb-6">
                    <div class="flex items-center gap-3">
                      <span class="text-4xl font-bold text-gray-900">
                        {{ product.price | currency:'USD':'symbol':'1.2-2' }}
                      </span>
                      @if (product.compareAtPrice && product.compareAtPrice > product.price) {
                        <span class="text-xl text-gray-500 line-through">
                          {{ product.compareAtPrice | currency:'USD':'symbol':'1.2-2' }}
                        </span>
                        <span class="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-bold">
                          Save {{ getDiscountPercentage() }}%
                        </span>
                      }
                    </div>
                    @if (product.tags?.length) {
                      <div class="flex flex-wrap gap-2 mt-3">
                        @for (tag of product.tags; track tag) {
                          <span class="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            {{ tag }}
                          </span>
                        }
                      </div>
                    }
                  </div>

                  <!-- Stock Status -->
                  @if (product.stockQuantity === 0) {
                    <nz-alert
                      nzType="error"
                      nzMessage="Out of Stock"
                      nzDescription="This product is currently out of stock. Check back later!"
                      class="mb-6"
                    ></nz-alert>
                  } @else if (product.stockQuantity < 10) {
                    <nz-alert
                      nzType="warning"
                      nzMessage="Low Stock"
                      [nzDescription]="'Only ' + product.stockQuantity + ' items left in stock!'"
                      class="mb-6"
                    ></nz-alert>
                  }

                  <!-- Description -->
                  <p class="text-gray-600 mb-8">{{ product.description }}</p>

                  <!-- Specifications -->
                  <div class="mb-8">
                    <h3 class="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                    <div class="grid grid-cols-2 gap-4">
                      @if (product.sku) {
                        <div>
                          <span class="text-sm text-gray-500">SKU</span>
                          <p class="font-medium">{{ product.sku }}</p>
                        </div>
                      }
                      @if (product.weight) {
                        <div>
                          <span class="text-sm text-gray-500">Weight</span>
                          <p class="font-medium">{{ product.weight }} kg</p>
                        </div>
                      }
                      @if (product.dimensions) {
                        <div>
                          <span class="text-sm text-gray-500">Dimensions</span>
                          <p class="font-medium">
                            {{ product.dimensions.length }} × {{ product.dimensions.width }} × {{ product.dimensions.height }} cm
                          </p>
                        </div>
                      }
                    </div>
                  </div>

                  <!-- Add to Cart Section -->
                  <div class="border-t pt-8">
                    <div class="flex items-center gap-4 mb-6">
                      <div class="flex items-center border rounded-lg">
                        <button
                          type="button"
                          class="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:text-gray-300"
                          (click)="decrementQuantity()"
                          [disabled]="quantity <= 1"
                        >
                          -
                        </button>
                        <span class="px-4 py-2 font-medium">{{ quantity }}</span>
                        <button
                          type="button"
                          class="px-4 py-2 text-gray-600 hover:text-gray-800"
                          (click)="incrementQuantity()"
                        >
                          +
                        </button>
                      </div>
                      
                      <button
                        nz-button
                        nzType="primary"
                        nzSize="large"
                        [disabled]="product.stockQuantity === 0"
                        [class]="product.stockQuantity === 0 ? 
                          'bg-gray-300 text-gray-500 cursor-not-allowed' : 
                          'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700'"
                        (click)="addToCart()"
                        class="flex-1 h-12 text-lg font-semibold"
                      >
                        @if (product.stockQuantity === 0) {
                          Out of Stock
                        } @else {
                          <span nz-icon nzType="shopping-cart" nzTheme="outline" class="mr-2"></span>
                          Add to Cart
                        }
                      </button>
                    </div>

                    <!-- Action Buttons -->
                    <div class="grid grid-cols-2 gap-3">
                      <button
                        nz-button
                        nzSize="large"
                        nzType="default"
                        class="border-gray-300 hover:border-gray-400"
                        (click)="buyNow()"
                      >
                        Buy Now
                      </button>
                      <button
                        nz-button
                        nzSize="large"
                        nzType="default"
                        class="border-gray-300 hover:border-gray-400"
                        (click)="shareProduct()"
                      >
                        <span nz-icon nzType="share-alt" nzTheme="outline" class="mr-2"></span>
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Tabs Section -->
            <div class="border-t">
              <nz-tabs nzType="line" nzSize="large" class="px-8">
                <!-- Description Tab -->
                <nz-tab nzTitle="Description">
                  <div class="py-8">
                    <div class="prose max-w-none">
                      <p class="text-gray-700 leading-relaxed">
                        {{ product.description }}
                      </p>
                      @if (product.metadata?.features) {
                        <div class="mt-6">
                          <h4 class="text-lg font-semibold text-gray-900 mb-4">Key Features</h4>
                          <ul class="grid grid-cols-2 gap-3">
                            @for (feature of product.metadata.features; track feature) {
                              <li class="flex items-start">
                                <span nz-icon nzType="check-circle" nzTheme="filled" class="text-green-500 mt-1 mr-2"></span>
                                <span>{{ feature }}</span>
                              </li>
                            }
                          </ul>
                        </div>
                      }
                    </div>
                  </div>
                </nz-tab>

                <!-- Reviews Tab -->
                <nz-tab nzTitle="Reviews">
                  <div class="py-8">
                    <div class="flex items-center justify-between mb-8">
                      <div>
                        <h4 class="text-lg font-semibold text-gray-900">Customer Reviews</h4>
                        <p class="text-gray-600">Average rating: {{ product.rating?.toFixed(1) || '0.0' }}</p>
                      </div>
                      <button
                        nz-button
                        nzType="primary"
                        (click)="writeReview()"
                      >
                        Write a Review
                      </button>
                    </div>

                    <!-- Reviews will be implemented here -->
                    <div class="text-center py-12">
                      <div class="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                        <span nz-icon nzType="message" nzTheme="outline" class="text-3xl text-gray-400"></span>
                      </div>
                      <p class="text-gray-500">No reviews yet. Be the first to review this product!</p>
                    </div>
                  </div>
                </nz-tab>

                <!-- Shipping Tab -->
                <nz-tab nzTitle="Shipping & Returns">
                  <div class="py-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Shipping Information</h4>
                        <ul class="space-y-3">
                          <li class="flex items-start">
                            <span nz-icon nzType="car" nzTheme="outline" class="text-primary-600 mt-1 mr-3"></span>
                            <div>
                              <p class="font-medium">Standard Shipping</p>
                              <p class="text-gray-600 text-sm">5-7 business days • $5.99</p>
                            </div>
                          </li>
                          <li class="flex items-start">
                            <span nz-icon nzType="rocket" nzTheme="outline" class="text-primary-600 mt-1 mr-3"></span>
                            <div>
                              <p class="font-medium">Express Shipping</p>
                              <p class="text-gray-600 text-sm">2-3 business days • $12.99</p>
                            </div>
                          </li>
                          <li class="flex items-start">
                            <span nz-icon nzType="gift" nzTheme="outline" class="text-primary-600 mt-1 mr-3"></span>
                            <div>
                              <p class="font-medium">Free Shipping</p>
                              <p class="text-gray-600 text-sm">On orders over $50</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 class="text-lg font-semibold text-gray-900 mb-4">Return Policy</h4>
                        <ul class="space-y-3">
                          <li class="flex items-start">
                            <span nz-icon nzType="undo" nzTheme="outline" class="text-primary-600 mt-1 mr-3"></span>
                            <div>
                              <p class="font-medium">30-Day Returns</p>
                              <p class="text-gray-600 text-sm">Easy returns within 30 days of delivery</p>
                            </div>
                          </li>
                          <li class="flex items-start">
                            <span nz-icon nzType="dollar" nzTheme="outline" class="text-primary-600 mt-1 mr-3"></span>
                            <div>
                              <p class="font-medium">Full Refund</p>
                              <p class="text-gray-600 text-sm">Refund issued to original payment method</p>
                            </div>
                          </li>
                          <li class="flex items-start">
                            <span nz-icon nzType="box-plot" nzTheme="outline" class="text-primary-600 mt-1 mr-3"></span>
                            <div>
                              <p class="font-medium">Free Returns</p>
                              <p class="text-gray-600 text-sm">Free return shipping on all orders</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </nz-tab>
              </nz-tabs>
            </div>
          </div>
        </div>
      } @else {
        <div class="container mx-auto px-4 py-12 text-center">
          <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <span nz-icon nzType="close-circle" nzTheme="outline" class="text-4xl text-gray-400"></span>
          </div>
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Product Not Found</h3>
          <p class="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <a 
            routerLink="/portal/products" 
            nz-button 
            nzType="primary"
          >
            Browse Products
          </a>
        </div>
      }
    </div>
  `
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;
  selectedImage = '';
  quantity = 1;
  isInWishlist = false;
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService,
    private cartStore: CartStore,
    private uiStore: UiStore
  ) {}

  ngOnInit(): void {
    this.loadProduct();
  }

  async loadProduct() {
    const productId = this.route.snapshot.params['id'];
    if (!productId) return;

    try {
      this.isLoading = true;
      this.product = await this.productsService.getProductById(productId).toPromise();
      if (this.product?.images.length) {
        this.selectedImage = this.product.images[0].url;
      }
    } catch (error) {
      this.uiStore.showToast('Failed to load product', 'error');
    } finally {
      this.isLoading = false;
    }
  }

  getDiscountPercentage(): number {
    if (!this.product?.compareAtPrice || this.product.compareAtPrice <= this.product.price) {
      return 0;
    }
    return Math.round(((this.product.compareAtPrice - this.product.price) / this.product.compareAtPrice) * 100);
  }

  incrementQuantity() {
    if (this.product && this.quantity < this.product.stockQuantity) {
      this.quantity++;
    }
  }

  decrementQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  async addToCart() {
    if (!this.product) return;

    try {
      await this.cartStore.addToCart(this.product.id, this.quantity);
      this.uiStore.showToast('Product added to cart!', 'success');
    } catch (error) {
      this.uiStore.showToast('Failed to add product to cart', 'error');
    }
  }

  toggleWishlist() {
    this.isInWishlist = !this.isInWishlist;
    this.uiStore.showToast(
      this.isInWishlist ? 'Added to wishlist' : 'Removed from wishlist',
      'success'
    );
  }

  buyNow() {
    // Implement buy now functionality
    this.uiStore.showToast('Buy now feature coming soon!', 'info');
  }

  shareProduct() {
    if (navigator.share) {
      navigator.share({
        title: this.product?.name,
        text: this.product?.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      this.uiStore.showToast('Link copied to clipboard!', 'success');
    }
  }

  writeReview() {
    this.uiStore.showToast('Review feature coming soon!', 'info');
  }
}