import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SessionFacade } from './core/session/application/session.facade';
import { NotificationListenerComponent } from "./shell/notifications/notification-listener.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NotificationListenerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('Correspondencia DNDA');
}
