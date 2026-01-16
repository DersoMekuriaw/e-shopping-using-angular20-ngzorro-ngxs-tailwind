// src/app/shared/components/toast-container/toast-container.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiStore } from '../../../core/services/state/ui.store';
import { ToastComponent } from '../toast/toast.component';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule, ToastComponent],
  templateUrl: './toast-container.component.html'
})
export class ToastContainerComponent implements OnInit {
  toastMessages = this.uiStore.toastMessages;

  constructor(private uiStore: UiStore) {}

  ngOnInit(): void {
    // Add theme class to body
    document.documentElement.setAttribute('data-theme', this.uiStore.currentTheme());
  }

  removeToast(toast: { message: string; type: 'success' | 'error' }) {
    this.uiStore.removeToast(toast);
  }
}