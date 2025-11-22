import { Component, inject, Inject, OnInit } from '@angular/core';
import { MasterService } from '../../services/master.service';
import { IDesignation, TaskItem } from '../../../model/interface/role';
import { ApiResponseModel } from '../../../model/interface/apiReseponse';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
// type todos = {
//   todo: string;
//   status: boolean;
//   id:string;
// }
export class Todo implements OnInit {

  masterService = inject(MasterService)
  isLoading: boolean = true

  task = {
    "itemId": 1898129,
    "taskName": "strinaknakxng",
    "taskDescription": "jxnajna",
    "dueDate": "2025-11-21T22:17:47.174Z",
    "createdOn": "2025-11-21T22:17:47.174Z",
    "isCompleted": true,
    "tags": "string",
    "completedOn": "2025-11-21T22:17:47.174Z"
  }
  designations: IDesignation[] = []
  todos: TaskItem[] = []
  ngOnInit(): void {
    this.masterService.getTodos().subscribe((res: ApiResponseModel) => {
      this.todos = res.data
    })

    this.masterService.addTodos(this.task).subscribe({
      next: (res) => {
        console.log('Task created:', res);
        // you can reset the form or reload list here
      },
      error: (err) => {
        console.error('Error creating task:', err);
      }
    });
  }




}
