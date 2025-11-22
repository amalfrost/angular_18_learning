import { Injectable, signal } from '@angular/core';

export interface TaskType {
  todo: string;
  status: string
}
@Injectable({
  providedIn: 'root',
})
export class TaskService {

  tasks = signal<TaskType[]>([]);

  addTasks(todo: string, status: string) {
    this.tasks.update((previousState) => {

      const updatedTasks = [
        ...previousState,
        { todo, status }
      ];

      // Save to localStorage
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));

      return updatedTasks;
    });
  }

  getAllTodos() {
    const data = localStorage.getItem('tasks');
    return data ? JSON.parse(data) : [];
  }



}
