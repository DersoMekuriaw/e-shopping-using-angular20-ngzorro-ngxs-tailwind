// src/app/shared/directives/currency.directive.ts
import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appCurrency]'
})
export class CurrencyDirective {
  @Input() currency = 'USD';
  @Input() locale = 'en-US';

  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event'])
  onInput(event: any): void {
    const value = event.target.value.replace(/[^0-9.]/g, '');
    const formatted = new Intl.NumberFormat(this.locale, {
      style: 'currency',
      currency: this.currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(parseFloat(value) || 0);
    
    this.el.nativeElement.value = formatted;
  }
}