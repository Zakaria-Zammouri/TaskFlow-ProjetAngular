
import { Component } from '@angular/core';
import { Home } from './home/home';
import { About } from './about/about';
import { TaskList } from './task-list/task-list';
import { Catalogue } from './catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [Home, About, TaskList, Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  title = 'TaskFlow';

  canDelete = false;

  rename() {
    this.title = 'Mes tâches';
  }

}
