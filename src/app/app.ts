
import { Component, signal } from '@angular/core';
import { AppHeader } from './app-header/app-header';
import { TaskList } from './task-list/task-list';
import { Catalogue } from './catalogue/catalogue';
import { SignupData, SignupForm } from './signup-form/signup-form';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppHeader, TaskList, Catalogue, SignupForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'TaskFlow';
  canDelete = false;

  // Signal du parent lié au model() "name" du formulaire
  userName = signal('');

  // Dernier formulaire reçu (pour tester l'output)
  lastSignup = signal<SignupData | null>(null);

  onSignup(data: SignupData) {
    this.lastSignup.set(data);
  }

  rename() {
    this.title = 'TaskFlow';
  }
}
