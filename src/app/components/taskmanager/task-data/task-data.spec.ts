import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskData } from './task-data';

describe('TaskData', () => {
  let component: TaskData;
  let fixture: ComponentFixture<TaskData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
