import { Component } from '@angular/core';
import { TaskList } from './task-list/task-list';
import { Catalogue } from './catalogue/catalogue';
import { Home } from './home/home';
import { About } from './about/about';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskList, Catalogue, Home, About],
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