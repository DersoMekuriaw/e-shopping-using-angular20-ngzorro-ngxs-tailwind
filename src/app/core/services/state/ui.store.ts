// src/app/core/services/state/ui.store.ts
import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

interface UiState {
  isLoading: boolean;
  sidebarOpen: boolean;
  notifications: Notification[];
  currentTheme: 'light' | 'dark';
  toastMessages: { message: string; type: 'success' | 'error' }[];
}

@Injectable({ providedIn: 'root' })
export class UiStore {
  private state = signal<UiState>({
    isLoading: false,
    sidebarOpen: false,
    notifications: [],
    currentTheme: (localStorage.getItem('theme') as 'light' | 'dark') || 'light',
    toastMessages: []
  });

  // Selectors
  isLoading = () => this.state().isLoading;
  sidebarOpen = () => this.state().sidebarOpen;
  notifications = () => this.state().notifications;
  currentTheme = () => this.state().currentTheme;
  unreadNotifications = () => this.state().notifications.filter(n => !n.read);

  // Actions
  setLoading(loading: boolean) {
    this.state.update(state => ({ ...state, isLoading: loading }));
  }

  toggleSidebar() {
    this.state.update(state => ({ ...state, sidebarOpen: !state.sidebarOpen }));
  }

  addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false
    };
    
    this.state.update(state => ({
      ...state,
      notifications: [newNotification, ...state.notifications.slice(0, 9)]
    }));
  }

  markNotificationAsRead(id: string) {
    this.state.update(state => ({
      ...state,
      notifications: state.notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      )
    }));
  }

  clearNotifications() {
    this.state.update(state => ({ ...state, notifications: [] }));
  }

  toggleTheme() {
    const newTheme = this.state().currentTheme === 'light' ? 'dark' : 'light';
    this.state.update(state => ({ ...state, currentTheme: newTheme }));
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  }

  showToast(message: string, type: 'success' | 'error' = 'success') {
    const toast = { message, type };
    this.state.update(state => ({
      ...state,
      toastMessages: [...state.toastMessages, toast]
    }));
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      this.state.update(state => ({
        ...state,
        toastMessages: state.toastMessages.filter(t => t !== toast)
      }));
    }, 5000);
  }

  removeToast(toast: { message: string; type: 'success' | 'error' }) {
    this.state.update(state => ({
      ...state,
      toastMessages: state.toastMessages.filter(t => t !== toast)
    }));
  }
}