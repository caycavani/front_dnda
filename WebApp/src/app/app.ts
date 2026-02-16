import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SessionService } from './core/auth/session/session.service';
import { NavigationService } from './shell/navigation/navigation.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  protected readonly title = signal('Correspondencia DNDA');

  private session = inject(SessionService);
  private navigation = inject(NavigationService);

  ngOnInit(): void {
    this.session.restoreFromStorage();

    this.navigation.rebuild();
  }
}
