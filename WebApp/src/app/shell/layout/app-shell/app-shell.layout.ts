import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../../shared/ui/layout/header/header';
import { NavBar } from '../../../shared/ui/layout/nav-bar/nav-bar';
import { Footer } from '../../../shared/ui/layout/footer/footer';
import { LanguageService } from 'app/core/i18n/language.service';

@Component({
  selector: 'app-shell-layout',
  standalone: true,
  imports: [Header, NavBar, Footer, RouterOutlet],
  templateUrl: './app-shell.layout.html',
  styleUrl: './app-shell.layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShellComponent {
  private readonly lang = inject(LanguageService);
}
