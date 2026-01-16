// src/app/shared/components/loading-spinner/loading-spinner.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule, NzSpinModule],
  template: `
    <div 
      [class]="containerClasses"
      [class.fixed]="fullScreen"
    >
      <div class="text-center">
        <nz-spin [nzSize]="size"></nz-spin>
        <p *ngIf="message" class="mt-4 text-gray-600 text-sm">
          {{ message }}
        </p>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class LoadingSpinnerComponent {
  @Input() size: 'small' | 'default' | 'large' = 'default';
  @Input() fullScreen = false;
  @Input() message = '';
  @Input() backgroundColor = 'bg-white/75';

  get containerClasses(): string {
    let classes = 'flex items-center justify-center ';
    
    if (this.fullScreen) {
      classes += 'fixed inset-0 z-50 ';
    } else {
      classes += 'p-8 ';
    }
    
    classes += this.backgroundColor;
    
    return classes;
  }
}