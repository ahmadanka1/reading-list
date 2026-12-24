import { Component, signal } from '@angular/core';
import { ReadingList } from './reading-list/reading-list';

@Component({
  selector: 'app-root',
  imports: [ReadingList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('reading-list');
}
