import { inject, Pipe, PipeTransform } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { TranslocoService } from '@ngneat/transloco';

@Pipe({
  standalone: true,
  name: 'formError',
  pure: false,
})
export class FormErrorPipe implements PipeTransform {
  private readonly transloco = inject(TranslocoService);

  transform(control: AbstractControl, customKey?: string): string {
    if (!control.errors || !control.touched) return '';

    console.log('errors:', control.errors);
    console.log('touched:', control.touched);
    console.log('key:', customKey ?? this.getErrorKey(control));

    const lang = this.transloco.getActiveLang();
    console.log('activeLang:', lang);

    const translation = this.transloco.getTranslation(lang);
    console.log('translation keys:', Object.keys(translation).slice(0, 5));

    if (!translation || Object.keys(translation).length === 0) return '';

    return this.transloco.translate(this.getErrorKey(control), this.getParams(control));
  }

  private getErrorKey(control: AbstractControl): string {
    if (control.errors!['required']) return 'validation.required';
    if (control.errors!['email']) return 'validation.email';
    if (control.errors!['minlength']) return 'validation.minlength';
    if (control.errors!['maxlength']) return 'validation.maxlength';
    if (control.errors!['pattern']) return 'validation.pattern';
    return 'validation.invalid';
  }

  private getParams(control: AbstractControl): Record<string, unknown> {
    if (control.errors!['minlength']) return { min: control.errors!['minlength'].requiredLength };
    if (control.errors!['maxlength']) return { max: control.errors!['maxlength'].requiredLength };
    return {};
  }
}
