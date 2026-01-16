// src/app/shared/components/empty-state/empty-state.component.ts
import { Component, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, NzEmptyModule, NzButtonModule],
  templateUrl: './empty-state.component.html'
})
export class EmptyStateComponent {
  @Input() image: 'default' | 'simple' | 'select' = 'simple';
  @Input() title = 'No Data';
  @Input() description = '';
  @Input() showAction = false;
  @Input() actionText = 'Add New';
  
  @Output() onAction = new EventEmitter<void>();
}