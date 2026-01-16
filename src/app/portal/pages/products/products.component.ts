// src/app/portal/pages/products/products.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Params } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSliderModule } from 'ng-zorro-antd/slider';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { ProductsService, ProductFilter } from '../../../core/services/api/products.service';
import { CartStore } from '../../../core/services/state/cart.store';
import { UiStore } from '../../../core/services/state/ui.store';
import { Product, Category } from '../../../core/models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NzGridModule,
    NzInputModule,
    NzSelectModule,
    NzSliderModule,
    NzButtonModule,
    NzIconModule,
    NzSpinModule,
    NzEmptyModule,
    ProductCardComponent,
    PaginationComponent
  ],
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  categories: Category[] = [];
  totalItems = 0;
  currentPage = 1;
  pageSize = 12;
  viewMode: 'grid' | 'list' = 'grid';
  isLoading = false;
  
  priceRange = [0, 5000];
  filters: ProductFilter = {
    search: '',
    categoryId: undefined,
    minPrice: 0,
    maxPrice: 5000,
    sortBy: 'newest',
    page: 0,
    size: 12,
    featured: false
  };

  sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'name', label: 'Name: A to Z' },
    { value: 'name_desc', label: 'Name: Z to A' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private productsService: ProductsService,
    private cartStore: CartStore,
    private uiStore: UiStore,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
    
    // Listen for query params changes
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        this.handleQueryParams(params);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  async loadCategories() {
    try {
      this.categories = await this.productsService.getCategories().toPromise() || [];
    } catch (error) {
      this.uiStore.showToast('Failed to load categories', 'error');
    }
  }

  async loadProducts() {
    try {
      this.isLoading = true;
      const response = await this.productsService.getProducts(this.filters).toPromise();
      this.products = response?.content || [];
      this.totalItems = response?.totalElements || 0;
      this.currentPage = (response?.number || 0) + 1;
    } catch (error) {
      this.uiStore.showToast('Failed to load products', 'error');
    } finally {
      this.isLoading = false;
    }
  }

  handleQueryParams(params: Params) {
    this.filters.search = params['search'] || '';
    this.filters.categoryId = params['categoryId'] || undefined;
    this.currentPage = params['page'] ? parseInt(params['page']) : 1;
    this.filters.page = this.currentPage - 1;
    this.loadProducts();
  }

  onFilterChange() {
    this.filters.page = 0;
    this.currentPage = 1;
    this.loadProducts();
  }

  onPriceRangeChange() {
    this.filters.minPrice = this.priceRange[0];
    this.filters.maxPrice = this.priceRange[1];
    this.onFilterChange();
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.filters.page = page - 1;
    this.loadProducts();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onPageSizeChange(size: number) {
    this.pageSize = size;
    this.filters.size = size;
    this.onFilterChange();
  }

  clearFilters() {
    this.filters = {
      search: '',
      categoryId: undefined,
      minPrice: 0,
      maxPrice: 5000,
      sortBy: 'newest',
      page: 0,
      size: this.pageSize,
      featured: false
    };
    this.priceRange = [0, 5000];
    this.loadProducts();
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
    this.uiStore.showToast('Added to wishlist', 'success');
  }
} 