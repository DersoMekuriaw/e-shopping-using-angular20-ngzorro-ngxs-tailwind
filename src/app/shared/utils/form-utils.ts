// src/app/shared/utils/form-utils.ts
import { FormGroup, FormArray } from '@angular/forms';

export class FormUtils {
  static markAllAsTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      
      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markAllAsTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  static getErrorMessage(control: any): string {
    if (control.hasError('required')) {
      return 'This field is required';
    }
    if (control.hasError('email')) {
      return 'Please enter a valid email address';
    }
    if (control.hasError('minlength')) {
      const requiredLength = control.errors?.['minlength']?.requiredLength;
      return `Minimum ${requiredLength} characters required`;
    }
    if (control.hasError('maxlength')) {
      const requiredLength = control.errors?.['maxlength']?.requiredLength;
      return `Maximum ${requiredLength} characters allowed`;
    }
    if (control.hasError('pattern')) {
      return 'Invalid format';
    }
    if (control.hasError('mismatch')) {
      return 'Values do not match';
    }
    if (control.hasError('phone')) {
      return 'Please enter a valid phone number';
    }
    if (control.hasError('creditCard')) {
      return 'Please enter a valid credit card number';
    }
    if (control.hasError('min')) {
      const min = control.errors?.['min']?.min;
      return `Value must be at least ${min}`;
    }
    if (control.hasError('max')) {
      const max = control.errors?.['max']?.max;
      return `Value must be at most ${max}`;
    }
    
    return 'Invalid value';
  }
}