import { Injectable, signal } from '@angular/core';
import { Notification } from './notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _notification = signal<Notification | null>(null);
  notification = this._notification.asReadonly();

  show(notification: Notification) {
    this._notification.set(notification);
  }

  clear() {
    this._notification.set(null);
  }
}
