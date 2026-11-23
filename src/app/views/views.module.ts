// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DevicesComponent } from './devices/devices.component';
import { AddEditDeviceComponent } from './devices/add-edit-device/add-edit-device.component';
import { DevicesModule } from './devices/devices.module';
import { NetworksComponent } from './networks/networks.component';
import { ManageUsersComponent } from './users/manage-users/manage-users.component';
import { AddEditUserComponent } from './users/add-edit-user/add-edit-user.component';
import { ViewDetailedUserDetailsComponent } from './users/view-detailed-user-details/view-detailed-user-details.component';
import { AddRoleDetailsComponent } from './users/add-role-details/add-role-details.component';
import { AddNetworkDeviceDetailsComponent } from './users/add-network-device-details/add-network-device-details.component';
import { AiProvidersComponent } from './ai-providers/ai-providers.component';
import { ManagePartyComponent } from './manage-party/manage-party.component';
import { AddEditPartyComponent } from './manage-party/add-edit-party/add-edit-party.component';
import { AddEditNetworksComponent } from './networks/add-edit-networks/add-edit-networks.component';
import { ManageCredentialsComponent } from './manage-credentials/manage-credentials.component';
import { AddEditCredentialsComponent } from './manage-credentials/add-edit-credentials/add-edit-credentials.component';
import { AddEditSecurityGroupsComponent } from './manage-credentials/add-edit-security-groups/add-edit-security-groups.component';
import { AgentConfigurationComponent } from './agent-configuration/agent-configuration.component';
import { AddEditAgentConfigurationComponent } from './agent-configuration/add-edit-agent-configuration/add-edit-agent-configuration.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { AssignNetworkDeviceComponent } from './users/assign-network-device/assign-network-device.component';
import { MaterialModule } from '../shared/material.module';


@NgModule({
  declarations: [
    LoginComponent,
    DashboardComponent,
    NetworksComponent,
    ManageUsersComponent,
    AddEditUserComponent,
    ViewDetailedUserDetailsComponent,
    AddRoleDetailsComponent,
    AddNetworkDeviceDetailsComponent,
    AiProvidersComponent,
    ManagePartyComponent,
    AddEditPartyComponent,
    AddEditNetworksComponent,
    ManageCredentialsComponent,
    AddEditCredentialsComponent,
    AddEditSecurityGroupsComponent,
    AgentConfigurationComponent,
    AddEditAgentConfigurationComponent,
    UserManagementComponent,
    AssignNetworkDeviceComponent

  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    DevicesModule
  ]
})
export class ViewsModule { }
