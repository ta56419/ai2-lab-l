import { Component, OnInit } from '@angular/core';
import { Task } from '../task';
import { Tasks } from '../tasks';

@Component({
  selector: 'app-archive',
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive implements OnInit {
  tasks: Task[] = [];
  error = '';
  busy = false;

  constructor(private readonly service: Tasks) {}

  ngOnInit(): void {
    this.service.index(true).subscribe({
      next: (tasks) => (this.tasks = tasks),
      error: () => (this.error = 'Nie udało się pobrać archiwum.'),
    });
  }

  delete(task: Task): void {
    if (this.busy) return;
    this.busy = true;
    this.error = '';
    this.service.delete(task).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((entry) => entry.id !== task.id);
        this.busy = false;
      },
      error: () => {
        this.error = 'Nie udało się usunąć zadania.';
        this.busy = false;
      },
    });
  }
}
