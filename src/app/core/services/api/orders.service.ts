// src/app/core/services/api/orders.service.ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Order } from '../../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private api = inject(ApiService);

  getOrders(params?: any): Observable<{ 
    content: Order[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
  }> {
    return this.api.get('/orders/history', params);
  }

  getOrderById(id: string): Observable<Order> {
    return this.api.get<Order>(`/orders/${id}`);
  }

  createOrder(orderData: any): Observable<Order> {
    return this.api.post<Order>('/orders/create', orderData);
  }

  cancelOrder(id: string): Observable<void> {
    return this.api.delete<void>(`/orders/cancel/${id}`);
  }

  updateOrderStatus(orderId: string, status: string): Observable<Order> {
    return this.api.put<Order>(`/orders/${orderId}/status`, { status });
  }
} 