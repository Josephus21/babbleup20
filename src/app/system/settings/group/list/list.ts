import { Component, OnInit, OnDestroy, effect } from '@angular/core';
import { AuthenticatorApi } from '../../../../_api/authenticator';
import { Unsubscribe } from '../../../../_helper/unsubscribe';
import { GroupSignal } from '../../../../_signal/group';

@Component({
  selector: 'settings-group-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class GroupList implements OnInit, OnDestroy {

  groups:any = [];
  loading:boolean = false;
  visibleAddGroup:boolean = false;

  constructor(
    private authenticatorApi: AuthenticatorApi,
    private unsubscribe: Unsubscribe,
    private groupSignal: GroupSignal,
  ){
    effect(() => {
      if(this.groupSignal.groupsUpdated()){
        this.list();
      }
    });
  }

  list(){
    this.loading = true;
    const listGroups = this.authenticatorApi.groupList().subscribe({
      next: (res:any) => {
        if(res.status == 'success'){
          this.loading = false;
          this.groups = res.groups;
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
    this.unsubscribe.add(listGroups);
  }

  ngOnInit(): void {
    this.list();
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }

}
