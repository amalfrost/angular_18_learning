import { Component, computed, inject } from '@angular/core';
import { TaskData } from "./task-data/task-data";
import { TaskList } from "./task-list/task-list";
import { TaskService } from './taskmanager.services/task.service';

@Component({
  selector: 'app-taskmanager',
  imports: [TaskData, TaskList],
  templateUrl: './taskmanager.html',
  styleUrl: './taskmanager.css',
})
export class Taskmanager {
  taskService = inject(TaskService)

  tasks = this.taskService.tasks;

  todoItems = computed(() => {
    const taskItems = this.tasks()
    console.log(taskItems)
    return taskItems.filter(x => x.status === 'Todo')
  })
  inProgressItems = computed(() => {
    const taskItems = this.tasks()
    console.log(taskItems)
    return taskItems.filter(x => x.status === 'InProgress')
  })
  completedItems = computed(() => {
    const taskItems = this.tasks()
    console.log(taskItems)
    return taskItems.filter(x => x.status === 'Completed')
  })
}
