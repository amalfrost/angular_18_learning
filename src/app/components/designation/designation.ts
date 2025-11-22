import { Component, inject, OnInit } from '@angular/core';
import { MasterService } from '../../services/master.service';
import { ApiResponseModel } from '../../../model/interface/apiReseponse';
import { IDesignation } from '../../../model/interface/role';

@Component({
  selector: 'app-designation',
  imports: [],
  templateUrl: './designation.html',
  styleUrl: './designation.css',
})
export class Designation implements OnInit {

  masterService = inject(MasterService)
  isLoading: boolean = true

  designations: IDesignation[] = []
  ngOnInit(): void {
    this.masterService.getTodos
    this.masterService.getDesignations().subscribe((res: ApiResponseModel) => {
      this.designations = res.data
      this.isLoading = false
    }, error => {
      alert('api failed')
      this.isLoading = false
    })
  }

}
