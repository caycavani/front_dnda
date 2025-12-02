import { ChangeDetectionStrategy, Component } from '@angular/core'; 
import { Footer } from '../footer/footer'; 
import { Header } from '../header/header';
import { NavBar } from '../nav-bar/nav-bar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-work-space',
  standalone: true,
  imports: [Header, NavBar, Footer, RouterOutlet],
  templateUrl: './work-space.html',
  styleUrl: './work-space.scss', 
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkSpace {

}
