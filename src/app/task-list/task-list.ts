import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { TaskColorPipe } from '../pipes/task-color-pipe';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, TaskColorPipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList {

  tasks: { id: number, title: string, dueDate: string }[] = [
    {
      id: 1,
      title: 'Lire le cours Angular',
      dueDate: '2026-11-15'
    },
    {
      id: 2,
      title: 'Installer le CLI',
      dueDate: '2026-11-16'
    },
    {
      id: 3,
      title: 'Créer TaskFlow',
      dueDate: '2026-11-17'
    }
  ];

}