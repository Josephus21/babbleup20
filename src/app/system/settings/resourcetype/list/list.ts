import { Component, OnInit, OnDestroy, effect } from '@angular/core';
import { AuthenticatorApi } from '../../../../_api/authenticator';
import { Unsubscribe } from '../../../../_helper/unsubscribe';
import { ResourcetypeSignal } from '../../../../_signal/resourcetype';

@Component({
  selector: 'settings-resourcetype-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class ResourceTypeList implements OnInit, OnDestroy {

  loading:boolean = false;
  resourceTypes:any = [];

  constructor(
    private authenticatorApi: AuthenticatorApi,
    private unsubscribe: Unsubscribe,
    private resourcetypeSignal: ResourcetypeSignal
  ){
    effect(() => {
      if(this.resourcetypeSignal.resourcetypesUpdated()){
        this.list();
      }
    });
  }

  list(){
    this.loading = true;
    const listResourceTypes = this.authenticatorApi.resourceTypeList().subscribe({
      next: (res:any) => {
        if(res.status == 'success'){
          this.loading = false;
          this.resourceTypes = res.resourceTypes;
        }
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      },
      complete: () => {
        console.log('complete');
      }
    });
    this.unsubscribe.add(listResourceTypes);
  }

  ngOnInit(): void {
    this.list();
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }

}
