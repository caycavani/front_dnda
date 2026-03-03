import { Component, effect, inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { TranslocoService } from '@ngneat/transloco';

@Component({
  selector: 'app-notification-listener',
  standalone: true,
  template: '',
})
export class NotificationListenerComponent {
  private readonly toastr = inject(ToastrService);
  private readonly notifications = inject(NotificationService);
  private readonly i18n = inject(TranslocoService);

  constructor() {
    effect(() => {
      const n = this.notifications.notification();
      if (!n) return;

      const message = this.i18n.translate(n.message);

      if (n.type === 'success') this.toastr.success(message);
      if (n.type === 'error') this.toastr.error(message);
      if (n.type === 'info') this.toastr.info(message);
      if (n.type === 'warning') this.toastr.warning(message);

      this.notifications.clear();
    });
  }
}
