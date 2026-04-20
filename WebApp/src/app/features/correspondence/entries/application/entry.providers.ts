import { Provider } from '@angular/core';
import { CORRESPONDENCE_MODAL_PROVIDERS } from 'app/features/correspondence/_shared/application/correspondence-modal.providers';
import { CorrespondenceListViewModel } from './view-models/correspondence-list.viewmodel';
import { EntriesStatusViewModel } from './view-models/entries-status.viewmodel';

export const ENTRY_PROVIDERS: Provider[] = [
  // All modal dependencies (repositories, use cases, facade)
  ...CORRESPONDENCE_MODAL_PROVIDERS,

  // Entries-specific page ViewModels
  CorrespondenceListViewModel,
  EntriesStatusViewModel,
];
