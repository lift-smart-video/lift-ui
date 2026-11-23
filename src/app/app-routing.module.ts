// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './views/login/login.component';
import { AuthLayoutComponent } from './shared/auth-layout/auth-layout.component';
import { AuthGuard } from './shared/services/auth/auth.guard';
import { DashboardComponent } from './views/dashboard/dashboard.component';
import { DevicesComponent } from './views/devices/devices.component';
import { AddEditDeviceComponent } from './views/devices/add-edit-device/add-edit-device.component';
import { NetworksComponent } from './views/networks/networks.component';
import { ManageUsersComponent } from './views/users/manage-users/manage-users.component';
import { AddEditUserComponent } from './views/users/add-edit-user/add-edit-user.component';
import { ViewDetailedUserDetailsComponent } from './views/users/view-detailed-user-details/view-detailed-user-details.component';
import { AiProvidersComponent } from './views/ai-providers/ai-providers.component';
import { ManagePartyComponent } from './views/manage-party/manage-party.component';
import { AddEditPartyComponent } from './views/manage-party/add-edit-party/add-edit-party.component';
import { AddEditNetworksComponent } from './views/networks/add-edit-networks/add-edit-networks.component';
import { ManageCredentialsComponent } from './views/manage-credentials/manage-credentials.component';
import { AddEditCredentialsComponent } from './views/manage-credentials/add-edit-credentials/add-edit-credentials.component';
import { AddEditSecurityGroupsComponent } from './views/manage-credentials/add-edit-security-groups/add-edit-security-groups.component';
import { AgentConfigurationComponent } from './views/agent-configuration/agent-configuration.component';
import { AddEditAgentConfigurationComponent } from './views/agent-configuration/add-edit-agent-configuration/add-edit-agent-configuration.component';
import { UserManagementComponent } from './views/user-management/user-management.component';
import { AssignNetworkDeviceComponent } from './views/users/assign-network-device/assign-network-device.component';

const routes: Routes = [

  { path: '', redirectTo: 'liftui/login', pathMatch: 'full' },
  { path: 'liftui/login', component: LoginComponent, title: 'Login' },
  {
    path: '', component: AuthLayoutComponent, canActivate: [AuthGuard], children: [
      {
        path: 'liftui/dashboard',
        component: DashboardComponent,
        title: 'Dashboard'
      }, {
        path: 'liftui/devices',
        component: DevicesComponent,
        title: 'Devices'
      }, {
        path: 'liftui/add-edit-device',
        component: AddEditDeviceComponent,
        title: 'Add/Edit Device'
      }, {
        path: 'liftui/networks',
        component: NetworksComponent,
        title: 'Networks'
      }, {
        path: 'liftui/userManagement',
        component: UserManagementComponent,
        title: 'User Management'
      }, {
        path: 'liftui/addEditUser',
        component: AddEditUserComponent,
        title: 'Add/Edit User'
      }, {
        path: 'liftui/detailedUserDetails',
        component: ViewDetailedUserDetailsComponent,
        title: 'View Detailed User Details'
      }, {
        path: 'liftui/aiProviders',
        component: AiProvidersComponent,
        title: 'AI Providers'
      }, {
        path: 'liftui/addEditParty',
        component: AddEditPartyComponent,
        title: 'Add/Edit Party'
      }, {
        path: 'liftui/addEditNetwork',
        component: AddEditNetworksComponent,
        title: 'Add/Edit Network'
      }, {
        path: 'liftui/manageCredentials',
        component: ManageCredentialsComponent,
        title: 'Manage Credentials'
      }, {
        path: 'liftui/addEditCredentials',
        component: AddEditCredentialsComponent,
        title: 'Add/Edit Credentials'
      }, {
        path: 'liftui/addEditSecurityGroups',
        component: AddEditSecurityGroupsComponent,
        title: 'Add/Edit Security Groups'
      }, {
        path: 'liftui/agentConfiguration',
        component: AgentConfigurationComponent,
        title: 'Agent Configuration'
      }, {
        path: 'liftui/addEditAgentConfiguration',
        component: AddEditAgentConfigurationComponent,
        title: 'Add/Edit Agent Configuration'
      }, {
        path: 'liftui/assignNetworkDevice',
        component: AssignNetworkDeviceComponent,
        title: 'Assign Network and Device'
      }
    ]
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
