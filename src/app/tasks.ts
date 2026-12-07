import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from './task';

@Injectable({ providedIn: 'root' })
export class Tasks {
  private readonly url = 'http://localhost:55419/todos';

  constructor(private readonly http: HttpClient) {}

  index(archived = false): Observable<Task[]> {
    return this.http.get<Task[]>(this.url, { params: { archived } });
  }

  post(task: Task): Observable<Task> {
    return this.http.post<Task>(this.url, task);
  }

  put(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.url}/${task.id}`, task);
  }

  delete(task: Task): Observable<void> {
    return this.http.delete<void>(`${this.url}/${task.id}`);
  }
}
