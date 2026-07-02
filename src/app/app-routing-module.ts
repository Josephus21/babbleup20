import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountModule } from './account/account-module';
import { SystemModule } from './system/system-module';

import { Account } from './layout/account/account';
import { System } from './layout/system/system';

const routes: Routes = [
  { path: '', redirectTo: '/account/login', pathMatch: 'full' },
  { path: 'account', component: Account, loadChildren: () => AccountModule },
  { path: 'system', component: System, loadChildren: () => SystemModule }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
