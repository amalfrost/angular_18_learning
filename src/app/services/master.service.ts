import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponseModel } from '../../model/interface/apiReseponse';
import { TaskItem } from '../../model/interface/role';

@Injectable({
  providedIn: 'root',
})
export class MasterService {

  constructor(private http: HttpClient) {

  }

  getDesignations(): Observable<ApiResponseModel> {
    return this.http.get<ApiResponseModel>('https://freeapi.miniprojectideas.com/api/ClientStrive/GetAllDesignation')
  }

  getTodos(): Observable<ApiResponseModel> {
    return this.http.get<ApiResponseModel>('https://freeapi.miniprojectideas.com/api/JWT/GetAllTaskList')
  }

  addTodos(task: TaskItem): Observable<ApiResponseModel> {
    return this.http.post<ApiResponseModel>(
      'https://freeapi.miniprojectideas.com/api/JWT/CreateNewTask',
      task
    );
  }

}
