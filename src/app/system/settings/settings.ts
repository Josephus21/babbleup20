import { Component, OnInit, OnDestroy } from '@angular/core';
import { HeaderSignal } from '../../_signal/header';
import { AuthenticatorApi } from '../../_api/authenticator';
import { Unsubscribe } from '../../_helper/unsubscribe';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-settings',
  standalone: false,
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings implements OnInit, OnDestroy{

  visibleAddResourceType:boolean = false;
  visibleAddAction:boolean = false;
  visibleAddPolicySet:boolean = false;
  visibleAddGroup:boolean = false;
  loadingStoreDefaultPolicySet:boolean = false;

  policySet:any;

  constructor(
    private headerSignal: HeaderSignal,
    private authenticatorApi: AuthenticatorApi,
    private unsubscribe: Unsubscribe,
    private messageService: MessageService
  ){}

  getDefaultPolicySet(){
    const policySet = this.authenticatorApi.getDefaultPolicySet().subscribe({
      next: (result:any) => {
        if(result.status == 'success'){
          this.policySet = result.policySet;
        }
      },
      error: (error:any) => {
        console.log(error);
      },
      complete: () => {
        console.log('complete');
      }
    });
    this.unsubscribe.add(policySet);
  }

  createDefaultPolicySet(){
    this.loadingStoreDefaultPolicySet = true;
    const policySet = this.authenticatorApi.defaultPolicySet().subscribe({
      next: (result:any) => {
        if(result.status == 'success'){
          this.messageService.add({severity:'success', summary:'Success', detail:'Default policy set created successfully'});
        }
      },
      error: (error:any) => {
        console.log(error);
        this.messageService.add({severity:'error', summary:'Error', detail:'Failed to create default policy set'});
      },
      complete: () => {
        console.log('complete');
        this.loadingStoreDefaultPolicySet = false;
        this.visibleAddPolicySet = false;
        this.getDefaultPolicySet();
      }
    });
    this.unsubscribe.add(policySet);
  }

  ngOnInit(): void {
    this.headerSignal.setHeaderData('Settings');
    this.getDefaultPolicySet();
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }
}