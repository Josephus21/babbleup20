import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared-module';

import { AccountRoutingModule } from './account-routing-module';
import { Login } from './login/login';
import { Logout } from './logout/logout';


@NgModule({
  declarations: [
    Login,
    Logout
  ],
  imports: [
    CommonModule,
    AccountRoutingModule,
    SharedModule
  ]
})
export class AccountModule { }
