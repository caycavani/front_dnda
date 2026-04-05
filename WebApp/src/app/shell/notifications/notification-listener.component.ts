import { Component, effect, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoService } from '@ngneat/transloco';
import { NotificationSnackComponent } from 'app/core/ui/notifications/notification-snack.component';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-notification-listener',
  standalone: true,
  imports: [MatSnackBarModule],
  template: '',
})
export class NotificationListenerComponent {
  private readonly snackBar = inject(MatSnackBar);
  private readonly notifications = inject(NotificationService);
  private readonly i18n = inject(TranslocoService);

  constructor() {
    effect(() => {
      const n = this.notifications.notification();
      if (!n) return;

      this.i18n
        .selectTranslate(n.message)
        .pipe(take(1))
        .subscribe((message) => {
          this.snackBar.openFromComponent(NotificationSnackComponent, {
            data: { message, detail: n.detail ?? null },
            duration: n.duration ?? 5000,
            horizontalPosition: n.horizontal ?? 'right',
            verticalPosition: n.vertical ?? 'top',
            panelClass: [`snack-${n.type}`],
          });
        });

      this.notifications.clear();
    });
  }
}
