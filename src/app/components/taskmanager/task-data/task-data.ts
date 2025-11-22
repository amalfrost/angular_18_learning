import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../taskmanager.services/task.service';

@Component({
  selector: 'app-task-data',
  imports: [ReactiveFormsModule],
  templateUrl: './task-data.html',
  styleUrl: './task-data.css',
})
export class TaskData implements OnInit {

  ngOnInit(): void {
    this.getTodos()
  }

  getTodos() {
    const data = this.taskService.getAllTodos()
    console.log(data)
  }

  inputTask: string = '';

  taskService = inject(TaskService)
  taskForm = new FormGroup({

    task: new FormControl('', {
      nonNullable: true
    }),
    todo: new FormControl('Todo', {
      nonNullable: true
    }),
  })

  onSubmit() {
    const data = this.taskForm.getRawValue()
    console.log("data :", data)
    this.taskService.addTasks(data.task, data.todo)


    this.taskForm.reset()
  }
}
