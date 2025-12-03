import { VALIDATION_MESSAGES } from './validation-messages.const';
import { AbstractControl } from '@angular/forms';

export type ValidationMessages = Record<string, string | ((error: any) => string)>;

export class ValidationUtils {
  /**
   * Obtiene mensaje de error para un control
   */
  static getErrorMessage(
    control: AbstractControl | null,
    customMessages?: ValidationMessages
  ): string {
    if (!control?.touched || !control?.errors) return '';

    const errorKey = Object.keys(control.errors)[0];

    if (customMessages?.[errorKey]) {
      const message = customMessages[errorKey];
      return typeof message === 'function' ? message(control.errors[errorKey]) : message;
    }

    const genericMessage =
      VALIDATION_MESSAGES.generic[errorKey as keyof typeof VALIDATION_MESSAGES.generic];
    if (genericMessage) {
      return typeof genericMessage === 'function'
        ? genericMessage(control.errors[errorKey])
        : genericMessage;
    }

    return `Error en el campo: ${errorKey}`;
  }

  /**
   * Verifica si un control tiene error
   */
  static hasError(control: AbstractControl | null): boolean {
    return !!(control?.touched && control?.invalid);
  }
}
