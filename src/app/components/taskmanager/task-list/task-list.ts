import { Component, input } from '@angular/core';
import { TaskType } from '../taskmanager.services/task.service';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {

  heading = input.required<string>()
  tasks = input.required<TaskType[]>()
}
