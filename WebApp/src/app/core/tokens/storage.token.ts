import { InjectionToken } from '@angular/core';

export interface KeyValueStorage {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export const STORAGE = new InjectionToken<KeyValueStorage>('STORAGE');
