import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: 'header.html',
  styleUrl: 'header.css',
  standalone: true,
})
export class Header {
  @Output() menuToggle = new EventEmitter<void>();
  title = 'Title of Heros';
}
