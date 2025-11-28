import { Component } from '@angular/core';
import { Footer } from '../Shared/footer/footer'; 
import { Header } from '../Shared/header/header';
import { NavBar } from '../Shared/nav-bar/nav-bar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-admin',
  imports: [Header, NavBar, Footer, RouterOutlet],
  templateUrl: './main-admin.html',
  styleUrl: './main-admin.css',
  standalone: true
})
export class MainAdmin {

}
