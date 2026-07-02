import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared-module';

import { SystemRoutingModule } from './system-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Settings } from './settings/settings';
import { ResourceTypeList } from './settings/resourcetype/list/list';
import { ResourceTypeAdd } from './settings/resourcetype/add/add';
import { ActionList } from './settings/action/list/list';
import { ActionAdd } from './settings/action/add/add';
import { GroupList } from './settings/group/list/list';
import { GroupAdd } from './settings/group/add/add';
import { Fleetmanagement } from './fleetmanagement/fleetmanagement';
import { List } from './fleetmanagement/vehicle/list/list';
import { VehicleAdd } from './fleetmanagement/vehicle/add/add';
import { Info } from './fleetmanagement/vehicle/info/info';

@NgModule({
  declarations: [
    Dashboard,
    Settings,
    ResourceTypeList,
    ResourceTypeAdd,
    ActionList,
    ActionAdd,
    GroupList,
    GroupAdd,
    List,
    VehicleAdd,
    Info,
    Fleetmanagement
  ],
  imports: [
    CommonModule,
    SharedModule,
    SystemRoutingModule
  ]
})
export class SystemModule { }
