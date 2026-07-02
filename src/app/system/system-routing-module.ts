import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { Settings } from './settings/settings';
import { Fleetmanagement } from './fleetmanagement/fleetmanagement';
import { VehicleAdd } from './fleetmanagement/vehicle/add/add';

const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'settings', component: Settings },
  { path: 'fleet-management', component: Fleetmanagement },
  { path: 'fleet-management/vehicle/add', component: VehicleAdd }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SystemRoutingModule { }
