import { Component, computed, output, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { TaskColorPipe } from '../pipes/task-color-pipe';
import { Modal } from '../modal/modal';

export interface Task {
  id: number;
  title: string;
  dueDate: string;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, TaskColorPipe, Modal],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList {

  tasks = signal<Task[]>([]);

  count = computed(() => this.tasks().length);

  // output : transmet le nombre de tâches au parent (App)
  countChange = output<number>();

  // Tâche affichée dans la modale + état d'ouverture
  selectedTask = signal<Task | null>(null);
  modalOpen = signal(false);

  openDetails(task: Task) {
    this.selectedTask.set(task);
    this.modalOpen.set(true);
  }

  add(task?: Task) {
    const items = this.tasks();
    const newTask: Task = task ?? {
      id: items.length ? Math.max(...items.map(t => t.id)) + 1 : 1,
      title: `Nouvelle tâche ${items.length + 1}`,
      dueDate: new Date().toISOString().slice(0, 10)
    };

    // update : la nouvelle liste dépend de l'ancienne
    this.tasks.update(list => [...list, newTask]);
    this.countChange.emit(this.tasks().length);
  }

  remove(id: number) {
    this.tasks.update(list => list.filter(t => t.id !== id));
    this.countChange.emit(this.tasks().length);
  }

  clear() {
    // set : on remplace directement par un tableau vide
    this.tasks.set([]);
    this.countChange.emit(this.tasks().length);
  }
}