// src/app/portal/pages/orders/orders.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { OrdersService } from '../../../core/services/api/orders.service';
import { UiStore } from '../../../core/services/state/ui.store';
import { Order, OrderStatus } from '../../../core/models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NzTableModule,
    NzButtonModule,
    NzBadgeModule,
    NzIconModule,
    NzSelectModule,
    NzCardModule,
    NzEmptyModule,
    NzSpinModule,
    PaginationComponent
  ],
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  totalItems = 0;
  currentPage = 1;
  pageSize = 10;
  isLoading = false;
  
  searchQuery = '';
  statusFilter: OrderStatus | null = null;
  fromDate = '';
  
  statusOptions = [
    { value: 'PENDING', label: 'Pending' },
    { value: 'PROCESSING', label: 'Processing' },
    { value: 'SHIPPED', label: 'Shipped' },
    { value: 'DELIVERED', label: 'Delivered' },
    { value: 'CANCELLED', label: 'Cancelled' }
  ];

  constructor(
    private ordersService: OrdersService,
    private uiStore: UiStore
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  async loadOrders(): Promise<void> {
    try {
      this.isLoading = true;
      
      const params: any = {
        page: this.currentPage - 1,
        size: this.pageSize
      };
      
      if (this.searchQuery) {
        params.search = this.searchQuery;
      }
      
      if (this.statusFilter) {
        params.status = this.statusFilter;
      }
      
      if (this.fromDate) {
        params.fromDate = this.fromDate;
      }
      
      const response = await this.ordersService.getOrders(params).toPromise();
      this.orders = response?.content || [];
      this.totalItems = response?.totalElements || 0;
    } catch (error) {
      this.uiStore.showToast('Failed to load orders', 'error');
    } finally {
      this.isLoading = false;
    }
  }

  onSearch(): void {
    // Debounced search will be implemented
    this.currentPage = 1;
    this.loadOrders();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadOrders();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.loadOrders();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.statusFilter = null;
    this.fromDate = '';
    this.currentPage = 1;
    this.loadOrders();
  }

  getStatusBadgeType(status: OrderStatus): 'default' | 'processing' | 'success' | 'error' | 'warning' {
    switch (status) {
      case 'PENDING': return 'warning';
      case 'PROCESSING': return 'processing';
      case 'SHIPPED': return 'default';
      case 'DELIVERED': return 'success';
      case 'CANCELLED': return 'error';
      default: return 'default';
    }
  }

  getStatusLabel(status: OrderStatus): string {
    return status.charAt(0) + status.slice(1).toLowerCase();
  }

  canCancel(order: Order): boolean {
    return order.status === 'PENDING' || order.status === 'PROCESSING';
  }

  canReorder(order: Order): boolean {
    return order.status === 'DELIVERED' || order.status === 'CANCELLED';
  }

  async cancelOrder(orderId: string): Promise<void> {
    try {
      await this.ordersService.cancelOrder(orderId).toPromise();
      this.uiStore.showToast('Order cancelled successfully', 'success');
      this.loadOrders();
    } catch (error) {
      this.uiStore.showToast('Failed to cancel order', 'error');
    }
  }

  async reorder(orderId: string): Promise<void> {
    this.uiStore.showToast('Reorder feature coming soon!', 'info');
  }
}