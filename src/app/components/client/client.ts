import { Component } from '@angular/core';
import { LifeCycle } from "../life-cycle/life-cycle";
import { Todo } from "../todo/todo";

@Component({
  selector: 'app-client',
  imports: [LifeCycle, Todo],
  templateUrl: './client.html',
  styleUrl: './client.css',
})
export class Client {

}
