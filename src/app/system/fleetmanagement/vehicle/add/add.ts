import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FleetManagementApi } from '../../../../_api/fleetmanagement';
import { Unsubscribe } from '../../../../_helper/unsubscribe';

@Component({
  selector: 'app-add',
  standalone: false,
  templateUrl: './add.html',
  styleUrl: './add.css'
})
export class VehicleAdd implements OnInit, OnDestroy {

  makeList: any = [];

  constructor(
    private fleetManagementApi: FleetManagementApi,
    private unsubscribe: Unsubscribe
  ){}

  vehicleMakeList(){
    const list = this.fleetManagementApi.vehicleMakeList().subscribe({
      next: (result:any) => {
        if(result.status === 'success'){
          this.makeList = result.data;
        }
      },
      error: (error) => {
        console.error(error);
      },
      complete: () => {
        console.log('complete');
      }
    })
    this.unsubscribe.add(list);
  }

  ngOnInit(): void {
    this.vehicleMakeList();
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }

}
