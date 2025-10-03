import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/components/header/header';
import { FooterComponent } from './components/footer/footer';
import { CocktailsComponent } from './views/cocktails/cocktails/cocktails';
import {seedData} from './shared/data/seed';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, FooterComponent, CocktailsComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
   constructor() {
     //seedData();
   }
}
