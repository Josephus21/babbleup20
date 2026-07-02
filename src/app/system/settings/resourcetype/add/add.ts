import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticatorApi } from '../../../../_api/authenticator';
import { Unsubscribe } from '../../../../_helper/unsubscribe';
import { MessageService } from 'primeng/api';
import { ResourcetypeSignal } from '../../../../_signal/resourcetype';

@Component({
  selector: 'settings-resourcetype-add',
  standalone: false,
  templateUrl: './add.html',
  styleUrl: './add.css'
})
export class ResourceTypeAdd implements OnDestroy {

  loading:boolean = false;
  submitted:boolean = false;
  resourceTypeForm:FormGroup;

  constructor(
    private fb: FormBuilder,
    private authenticatorApi: AuthenticatorApi,
    private unsubscribe: Unsubscribe,
    private messageService: MessageService,
    private resourcetypeSignal: ResourcetypeSignal
  ){
    this.resourceTypeForm = this.fb.group({
      name: ['', Validators.required],
      description:[''],
      status:['ACTIVE']
    });
  }

  get resourceType(){ return this.resourceTypeForm.controls; }

  onSubmit(){
    this.submitted = true;
    this.loading = true;
    if(this.resourceTypeForm.invalid){
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please fill in required fields' });
      this.loading = false;
      return;
    }
    this.submitted = false;
    const addResourceType = this.authenticatorApi.resourceTypeStore(this.resourceTypeForm.value).subscribe({
      next: (res:any) => {
        if(res.status == 'success'){
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Resource type added successfully' });
        }
      },
      error: (err) => {
        console.log(err);
        if(err.error.status == 'validation-error'){
          this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.errors[0].message });
        }else{
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please check your input.' });
        }
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
        this.resourceTypeForm.reset();
        this.resourceTypeForm.patchValue({status:'ACTIVE'});
        this.resourcetypeSignal.triggerUpdate();
      }
    });
    this.unsubscribe.add(addResourceType);
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }

}
