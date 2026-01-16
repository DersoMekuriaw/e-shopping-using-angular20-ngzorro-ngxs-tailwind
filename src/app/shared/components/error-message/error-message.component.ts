// src/app/shared/components/error-message/error-message.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule, NzAlertModule, NzButtonModule],
  template: `
    <nz-alert
      [nzType]="type"
      [nzMessage]="title"
      [nzDescription]="description"
      [nzShowIcon]="showIcon"
      class="mb-4"
    >
      <ng-container *ngIf="showAction && actionText">
        <button
          *ngIf="type === 'error'"
          nz-button
          nzType="primary"
          nzDanger
          nzSize="small"
          class="mt-2"
          (click)="onAction.emit()"
        >
          {{ actionText }}
        </button>
        <button
          *ngIf="type !== 'error'"
          nz-button
          nzType="primary"
          nzSize="small"
          class="mt-2"
          (click)="onAction.emit()"
        >
          {{ actionText }}
        </button>
      </ng-container>
    </nz-alert>
  `
})
export class ErrorMessageComponent {
  @Input() type: 'success' | 'info' | 'warning' | 'error' = 'error';
  @Input() title = 'Error';
  @Input() description = 'An unexpected error occurred. Please try again.';
  @Input() showIcon = true;
  @Input() showAction = false;
  @Input() actionText = 'Try Again';
  
  @Output() onAction = new EventEmitter<void>();
}