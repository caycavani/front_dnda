import { provideTransloco } from '@ngneat/transloco';
import { AppTranslocoLoader } from './transloco.loader';

export function provideI18n() {
  return provideTransloco({
    config: {
      availableLangs: ['es-CO', 'en'],
      defaultLang: 'es-CO',
      reRenderOnLangChange: true,
      prodMode: true,
    },
    loader: AppTranslocoLoader,
  });
}
