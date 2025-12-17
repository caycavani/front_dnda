import { Injectable } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class ValidationService {
  shouldShowError(form: FormGroup, controlName: string): boolean {
    const control = form.get(controlName);
    return !!(control && control.touched && control.invalid);
  }

  getValidationMessage(
    form: FormGroup,
    controlName: string,
    messages: Record<string, any>
  ): string {
    const control = form.get(controlName);
    if (!control?.touched || !control?.errors) return '';

    const errorKey = Object.keys(control.errors)[0];
    const messageConfig = messages?.[controlName]?.[errorKey];

    if (!messageConfig) return 'Campo inválido';

    return typeof messageConfig === 'function'
      ? messageConfig(control.errors[errorKey])
      : messageConfig;
  }
}
