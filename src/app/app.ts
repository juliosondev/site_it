import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Globo } from './globo/globo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Globo
    ],
  templateUrl: './app.html',
  styleUrls: [
    '../assets/css/plugins.css',
    '../assets/css/style.css'
  ],
  encapsulation: ViewEncapsulation.None 
})
export class App {
  imagePath = 'assets/images/banner.jpg';
  imagePath1 = 'assets/images/screens/screen-6.jpg';
  
  protected readonly title = signal('site-it');
}
