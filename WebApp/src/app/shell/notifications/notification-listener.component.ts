import { Component, effect, inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { NotificationService } from 'app/core/ui/notifications/notification.service';

@Component({
  selector: 'app-notification-listener',
  standalone: true,
  template: '',
})
export class NotificationListenerComponent {
  private toastr = inject(ToastrService);
  private notifications = inject(NotificationService);

  constructor() {
    effect(() => {
      const n = this.notifications.notification();

      if (!n) return;

      if (n.type === 'success') this.toastr.success(n.message);
      if (n.type === 'error') this.toastr.error(n.message);
      if (n.type === 'info') this.toastr.info(n.message);
      if (n.type === 'warning') this.toastr.warning(n.message);

      this.notifications.clear();
    });
  }
}
