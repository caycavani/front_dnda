import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';

@Component({
  selector: 'app-notification-snack',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './/notification-snack.component.html',
  styleUrl: './notification-snack.component.scss',
})
export class NotificationSnackComponent {
  data = inject(MAT_SNACK_BAR_DATA);
  private readonly snackRef = inject(MatSnackBarRef);

  dismiss() {
    this.snackRef.dismiss();
  }
}
