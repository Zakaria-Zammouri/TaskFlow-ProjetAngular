
import { Component } from '@angular/core';
import { AppHeader } from './app-header/app-header';
import { TaskList } from './task-list/task-list';
import { Catalogue } from './catalogue/catalogue';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppHeader, TaskList, Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'TaskFlow';
  canDelete = false;

  rename() {
    this.title = 'TaskFlow';
  }
}
