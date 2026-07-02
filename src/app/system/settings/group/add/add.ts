import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticatorApi } from '../../../../_api/authenticator';
import { Unsubscribe } from '../../../../_helper/unsubscribe';
import { MessageService } from 'primeng/api';
import { GroupSignal } from '../../../../_signal/group';

@Component({
  selector: 'settings-group-add',
  standalone: false,
  templateUrl: './add.html',
  styleUrl: './add.css'
})
export class GroupAdd implements OnDestroy {

  loading:boolean = false;
  submitted:boolean = false;
  groupForm:FormGroup;

  constructor(
    private fb: FormBuilder,
    private authenticatorApi: AuthenticatorApi,
    private unsubscribe: Unsubscribe,
    private messageService: MessageService,
    private groupSignal: GroupSignal
  ){
    this.groupForm = this.fb.group({
      name: ['', Validators.required],
      status:['ACTIVE']
    });
  }

  get group(){ return this.groupForm.controls; }

  onSubmit(){
    this.submitted = true;
    this.loading = true;
    if(this.groupForm.invalid){
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please fill in required fields' });
      this.loading = false;
      return;
    }
    this.submitted = false;
    const addGroup = this.authenticatorApi.groupStore(this.groupForm.value).subscribe({
      next: (res:any) => {
        if(res.status == 'success'){
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Group added successfully' });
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
        this.groupForm.reset();
        this.groupForm.patchValue({status:'ACTIVE'});
        this.groupSignal.triggerUpdate();
      }
    });
    this.unsubscribe.add(addGroup);
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }

}
