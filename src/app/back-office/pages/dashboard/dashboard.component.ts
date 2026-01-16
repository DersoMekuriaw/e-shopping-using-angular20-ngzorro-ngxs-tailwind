// src/app/back-office/pages/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzBadgeModule } from 'ng-zorro-antd/badge';

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenueGrowth: number;
  orderGrowth: number;
}

interface RecentOrder {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  payment: string;
}

interface TopProduct {
  id: string;
  name: string;
  category: string;
  sales: number;
  revenue: number;
  stock: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NzGridModule,
    NzCardModule,
    NzStatisticModule,
    NzIconModule,
    NzButtonModule,
    NzListModule,
    NzProgressModule,
    NzTableModule,
    NzBadgeModule
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats = {
    totalRevenue: 15240,
    totalOrders: 1245,
    totalProducts: 356,
    totalCustomers: 892,
    revenueGrowth: 12.5,
    orderGrowth: 8.2
  };

  recentOrders: RecentOrder[] = [
    {
      id: 'ORD-001',
      customer: 'John Doe',
      date: '2024-01-15',
      amount: 299.99,
      status: 'delivered',
      payment: 'Paid'
    },
    {
      id: 'ORD-002',
      customer: 'Jane Smith',
      date: '2024-01-15',
      amount: 149.50,
      status: 'processing',
      payment: 'Paid'
    },
    {
      id: 'ORD-003',
      customer: 'Robert Johnson',
      date: '2024-01-14',
      amount: 89.99,
      status: 'shipped',
      payment: 'Pending'
    },
    {
      id: 'ORD-004',
      customer: 'Sarah Williams',
      date: '2024-01-14',
      amount: 459.99,
      status: 'pending',
      payment: 'Paid'
    },
    {
      id: 'ORD-005',
      customer: 'Michael Brown',
      date: '2024-01-13',
      amount: 199.99,
      status: 'delivered',
      payment: 'Paid'
    }
  ];

  topProducts: TopProduct[] = [
    {
      id: '1',
      name: 'Wireless Headphones',
      category: 'Electronics',
      sales: 156,
      revenue: 31200,
      stock: 45
    },
    {
      id: '2',
      name: 'Smart Watch Series 5',
      category: 'Electronics',
      sales: 89,
      revenue: 26700,
      stock: 12
    },
    {
      id: '3',
      name: 'Organic Coffee Beans',
      category: 'Food',
      sales: 234,
      revenue: 11700,
      stock: 156
    },
    {
      id: '4',
      name: 'Yoga Mat Premium',
      category: 'Fitness',
      sales: 78,
      revenue: 7800,
      stock: 34
    },
    {
      id: '5',
      name: 'Bluetooth Speaker',
      category: 'Electronics',
      sales: 45,
      revenue: 9000,
      stock: 23
    }
  ];

  ngOnInit(): void {
    // Load dashboard data
  }

  getStatusBadgeType(status: string): 'success' | 'processing' | 'warning' | 'error' | 'default' {
    switch (status) {
      case 'delivered': return 'success';
      case 'processing': return 'processing';
      case 'shipped': return 'warning';
      case 'pending': return 'error';
      default: return 'default';
    }
  }
}