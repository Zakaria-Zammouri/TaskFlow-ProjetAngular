import { Component, computed, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { TaskColorPipe } from '../pipes/task-color-pipe';

export interface Task {
  id: number;
  title: string;
  dueDate: string;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, TaskColorPipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList {

  tasks = signal<Task[]>([]);

  count = computed(() => this.tasks().length);

  add(task?: Task) {
    const items = this.tasks();
    const newTask: Task = task ?? {
      id: items.length ? Math.max(...items.map(t => t.id)) + 1 : 1,
      title: `Nouvelle tâche ${items.length + 1}`,
      dueDate: new Date().toISOString().slice(0, 10)
    };

    // update : la nouvelle liste dépend de l'ancienne
    this.tasks.update(list => [...list, newTask]);
  }

  clear() {
    // set : on remplace directement par un tableau vide
    this.tasks.set([]);
  }
}