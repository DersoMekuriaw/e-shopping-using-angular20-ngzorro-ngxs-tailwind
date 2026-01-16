// src/app/shared/pipes/currency.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currency'
})
export class CurrencyPipe implements PipeTransform {
  transform(
    value: number, 
    currencyCode: string = 'USD',
    display: 'symbol' | 'code' | 'name' = 'symbol',
    digitsInfo: string = '1.2-2'
  ): string {
    if (value == null) return '';
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      currencyDisplay: display,
      minimumFractionDigits: parseInt(digitsInfo.split('.')[1]?.split('-')[0]) || 2,
      maximumFractionDigits: parseInt(digitsInfo.split('.')[1]?.split('-')[1]) || 2
    }).format(value);
  }
}