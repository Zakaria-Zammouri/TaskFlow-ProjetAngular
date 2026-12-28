import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-app-header',
  styleUrl: './app-header.scss',
  templateUrl: './app-header.html',
})
export class AppHeader {

  // input : nombre de tâches envoyé par le parent (App)
  taskCount = input(0);
}