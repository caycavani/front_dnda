import { Injectable, effect, inject } from '@angular/core';
import { TranslocoService } from '@ngneat/transloco';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private transloco = inject(TranslocoService);

  constructor() {
    this.init();
  }

  private init() {
    const browserLang = navigator.language;
    const supported = ['es-CO', 'en'];

    const lang = supported.includes(browserLang) ? browserLang : 'es-CO';

    this.transloco.setActiveLang(lang);
  }
}
