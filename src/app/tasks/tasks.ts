import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  newTask: Task = { title: '', deadline: '', completed: false, archived: false };
  error = '';
  busy = false;

  constructor(private readonly service: TasksService) {}

  ngOnInit(): void {
    this.service.index().subscribe({
      next: (tasks) => (this.tasks = tasks),
      error: () => (this.error = 'Nie udało się pobrać zadań.'),
    });
  }

  addTask(): void {
    const title = this.newTask.title.trim();
    if (!title || this.busy) return;

    this.busy = true;
    this.error = '';
    this.service.post({ ...this.newTask, title }).subscribe({
      next: (task) => {
        this.tasks = [...this.tasks, task];
        this.newTask = { title: '', deadline: '', completed: false, archived: false };
        this.busy = false;
      },
      error: () => {
        this.error = 'Nie udało się dodać zadania.';
        this.busy = false;
      },
    });
  }

  handleChange(task: Task): void {
    this.busy = true;
    this.error = '';
    this.service.put(task).subscribe({
      next: () => (this.busy = false),
      error: () => {
        task.completed = !task.completed;
        this.error = 'Nie udało się zapisać statusu.';
        this.busy = false;
      },
    });
  }

  archiveCompleted(): void {
    const completed = this.tasks.filter((task) => task.completed);
    if (!completed.length || this.busy) return;

    this.busy = true;
    this.error = '';
    forkJoin(completed.map((task) => this.service.put({ ...task, archived: true }))).subscribe({
      next: () => {
        this.ngOnInit();
        this.busy = false;
      },
      error: () => {
        this.error = 'Nie udało się zarchiwizować wszystkich zadań.';
        this.ngOnInit();
        this.busy = false;
      },
    });
  }
}
