import { Component } from '@angular/core';
import { Header } from './header/header';
import { sidebar } from './sidebar/sidebar';
import { footer } from './footer/footer';

@Component({
  selector: 'app-root',
  templateUrl: 'app.html',
  imports: [Header, sidebar, footer],
  styleUrls: ['app.css'],
})
export class App {
  sidebarOpen = false;
  title = 'Title of Heros';
  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
