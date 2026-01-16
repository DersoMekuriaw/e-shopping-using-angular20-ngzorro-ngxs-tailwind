// src/app/shared/components/toast/toast.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './toast.component.html',
  styles: [`
    :host {
      display: block;
      animation: slideIn 0.3s ease-out;
    }
    
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `]
})
export class ToastComponent {
  @Input() type: 'success' | 'error' | 'warning' | 'info' = 'success';
  @Input() title = '';
  @Input() message = '';
  @Input() showClose = true;
  
  @Input() onClose: () => void = () => {};

  get containerClasses(): string {
    const base = 'rounded-lg p-4 shadow-lg border max-w-md mx-auto mb-3 ';
    switch (this.type) {
      case 'success': return base + 'bg-green-50 border-green-200';
      case 'error': return base + 'bg-red-50 border-red-200';
      case 'warning': return base + 'bg-yellow-50 border-yellow-200';
      case 'info': return base + 'bg-blue-50 border-blue-200';
      default: return base;
    }
  }

  get iconContainerClasses(): string {
    const base = 'flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ';
    switch (this.type) {
      case 'success': return base + 'bg-green-500';
      case 'error': return base + 'bg-red-500';
      case 'warning': return base + 'bg-yellow-500';
      case 'info': return base + 'bg-blue-500';
      default: return base;
    }
  }

  get titleClasses(): string {
    switch (this.type) {
      case 'success': return 'text-green-800';
      case 'error': return 'text-red-800';
      case 'warning': return 'text-yellow-800';
      case 'info': return 'text-blue-800';
      default: return 'text-gray-800';
    }
  }

  get messageClasses(): string {
    switch (this.type) {
      case 'success': return 'text-green-700';
      case 'error': return 'text-red-700';
      case 'warning': return 'text-yellow-700';
      case 'info': return 'text-blue-700';
      default: return 'text-gray-600';
    }
  }

  get closeButtonClasses(): string {
    const base = 'hover:opacity-75 focus:ring-2 focus:ring-offset-2 ';
    switch (this.type) {
      case 'success': return base + 'text-green-500 hover:text-green-700 focus:ring-green-500';
      case 'error': return base + 'text-red-500 hover:text-red-700 focus:ring-red-500';
      case 'warning': return base + 'text-yellow-500 hover:text-yellow-700 focus:ring-yellow-500';
      case 'info': return base + 'text-blue-500 hover:text-blue-700 focus:ring-blue-500';
      default: return base;
    }
  }
}