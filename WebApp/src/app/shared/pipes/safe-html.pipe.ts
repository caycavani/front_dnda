import { inject, Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import DOMPurify from 'dompurify';

/**
 * Pipe que sanitiza HTML crudo antes de renderizarlo en el DOM.
 * Usa DOMPurify para eliminar XSS, luego bypassSecurityTrustHtml de Angular
 * para que el template pueda usarlo con [innerHTML].
 *
 * Uso: <div [innerHTML]="email.body | safeHtml"></div>
 */
@Pipe({
  standalone: true,
  name: 'safeHtml',
})
export class SafeHtmlPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(value: string | null | undefined): SafeHtml {
    const clean = DOMPurify.sanitize(value ?? '', {
      USE_PROFILES: { html: true },
      ADD_ATTR: ['style', 'class', 'dir', 'lang'],
      FORCE_BODY: true,
    });
    return this.sanitizer.bypassSecurityTrustHtml(clean);
  }
}
