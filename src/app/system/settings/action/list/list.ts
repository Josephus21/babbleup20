import { Component, OnInit, OnDestroy, effect } from '@angular/core';
import { AuthenticatorApi } from '../../../../_api/authenticator';
import { Unsubscribe } from '../../../../_helper/unsubscribe';
import { ActionSignal } from '../../../../_signal/action';

@Component({
  selector: 'settings-action-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class ActionList implements OnInit, OnDestroy {

  actions:any = [];
  loading:boolean = false;
  visibleAddAction:boolean = false;

  constructor(
    private authenticatorApi: AuthenticatorApi,
    private unsubscribe: Unsubscribe,
    private actionSignal: ActionSignal
  ){
    effect(() => {
      if(this.actionSignal.actionsUpdated()){
        this.list();
      }
    });
  }

  list(){
    this.loading = true;
    const listActions = this.authenticatorApi.actionList().subscribe({
      next: (res:any) => {
        if(res.status == 'success'){
          this.loading = false;
          this.actions = res.actions;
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
    this.unsubscribe.add(listActions);
  }

  ngOnInit(): void {
    this.list();
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }

}
