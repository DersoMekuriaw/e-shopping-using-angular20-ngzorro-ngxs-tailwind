// src/app/shared/utils/order-utils.ts
import { Order, OrderStatus } from '../../core/models/order.model';

export class OrderUtils {
  static getStatusColor(status: OrderStatus): string {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'PROCESSING': return 'bg-blue-100 text-blue-800';
      case 'SHIPPED': return 'bg-indigo-100 text-indigo-800';
      case 'DELIVERED': return 'bg-green-100 text-green-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  static getStatusIcon(status: OrderStatus): string {
    switch (status) {
      case 'PENDING': return 'clock-circle';
      case 'PROCESSING': return 'sync';
      case 'SHIPPED': return 'car';
      case 'DELIVERED': return 'check-circle';
      case 'CANCELLED': return 'close-circle';
      default: return 'info-circle';
    }
  }

  static canCancel(order: Order): boolean {
    return order.status === 'PENDING' || order.status === 'PROCESSING';
  }

  static canReorder(order: Order): boolean {
    return order.status === 'DELIVERED' || order.status === 'CANCELLED';
  }

  static getEstimatedDeliveryDate(orderDate: Date): Date {
    const deliveryDate = new Date(orderDate);
    deliveryDate.setDate(deliveryDate.getDate() + 7); // 7 days delivery
    return deliveryDate;
  }

  static formatOrderNumber(orderNumber: string): string {
    return `ORDER-${orderNumber.toUpperCase()}`;
  }
}