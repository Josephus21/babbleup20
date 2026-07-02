import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticatorApi } from '../../../../_api/authenticator';
import { Unsubscribe } from '../../../../_helper/unsubscribe';
import { MessageService } from 'primeng/api';
import { ActionSignal } from '../../../../_signal/action';

@Component({
  selector: 'settings-action-add',
  standalone: false,
  templateUrl: './add.html',
  styleUrl: './add.css'
})
export class ActionAdd implements OnDestroy {

  loading:boolean = false;
  submitted:boolean = false;
  actionForm:FormGroup;

  constructor(
    private fb: FormBuilder,
    private authenticatorApi: AuthenticatorApi,
    private unsubscribe: Unsubscribe,
    private messageService: MessageService,
    private actionSignal: ActionSignal
  ){
    this.actionForm = this.fb.group({
      name: ['', Validators.required],
      description:[''],
    });
  }

  get action(){ return this.actionForm.controls; }

  onSubmit(){
    this.submitted = true;
    this.loading = true;
    if(this.actionForm.invalid){
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please fill in required fields' });
      this.loading = false;
      return;
    }
    this.submitted = false;
    const addAction = this.authenticatorApi.actionStore(this.actionForm.value).subscribe({
      next: (res:any) => {
        if(res.status == 'success'){
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Action added successfully' });
        }
      },
      error: (err) => {
        console.log(err);
        if(err.error.status == 'validation-error'){
          this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.errors[0].message });
        }else{
          this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error });
        }
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
        this.actionForm.reset();
        this.actionSignal.triggerUpdate();
      }
    });
    this.unsubscribe.add(addAction);
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }

}
