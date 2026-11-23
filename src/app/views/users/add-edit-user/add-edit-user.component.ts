// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, ViewChild } from '@angular/core';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';
import { AddRoleDetailsComponent } from '../add-role-details/add-role-details.component';
import { AddNetworkDeviceDetailsComponent } from '../add-network-device-details/add-network-device-details.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-edit-user',
  templateUrl: './add-edit-user.component.html',
  styleUrls: ['./add-edit-user.component.scss']
})
export class AddEditUserComponent {

  userDetails = {
    contactDetails: { type: 'PRIMARY', details: null as any, adminVisibility: true, deleted: null, status: '' },
    authorities: { type: 'LOCAL', clear: null, hash: '', via: null, deleted: null, status: 'active' },
    password: '',
    roleDetails: [] as any[]
  }

  status = '';
  confirmPassword = '';
  passwordMismatch = false;

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  @ViewChild('addRoleDetails') addRoleDetails: AddRoleDetailsComponent | undefined;
  @ViewChild('addNetworkDeviceDetails') addNetworkDeviceDetails: AddNetworkDeviceDetailsComponent | undefined;

  confirmPasswordChange() {
    this.passwordMismatch = this.userDetails.authorities.hash != this.confirmPassword;
  }

  disableSaveAndProceedButton() {
    if (this.userDetails.contactDetails.details == null || this.userDetails.contactDetails.details == '') {
      return true;
    } else if (this.status == '') {
      return true;
    } else if (this.userDetails.authorities.hash == '') {
      return true;
    } else if (this.confirmPassword == '' || this.confirmPassword != this.userDetails.authorities.hash) {
      return true;
    }
    return false;
  }

  saveUserDetails() {
    this.userDetails.contactDetails.status = this.status.toLowerCase();
    if (this.addNetworkDeviceDetails != null) {
      this.addNetworkDeviceDetails.userDetailsData = this.userDetails;
    }
  }

  deleteRoleByIndex(i: number) {
    this.userDetails.roleDetails.splice(i, 1);
  }

  validateRoleDetails() {
    let errorMessage = '';
    if (!this.addRoleDetails?.selectedRoleType) {
      errorMessage = 'Role is mandatory';
    } else if (this.addRoleDetails.roleDetails.name == '') {
      errorMessage = 'Role Name is mandatory';
    } else if (!this.addRoleDetails?.selectedPrivileges || this.addRoleDetails.selectedPrivileges.length == 0) {
      errorMessage = 'Priviliges is mandatory';
    }

    if (errorMessage != '') {
      this.notify.show({ title: 'ERROR', description: errorMessage, timestamp: new Date() });
      return false;
    }
    return true;
  }

  saveRoleDetails() {
    if (this.validateRoleDetails()) {
      let roleElement = JSON.parse(JSON.stringify(this.addRoleDetails?.roleDetails));
      roleElement.role = this.addRoleDetails?.selectedRoleType;
      roleElement['networks'] = [];
      roleElement['devices'] = [];
      roleElement.privileges = [...(this.addRoleDetails?.selectedPrivileges ?? [])];
      this.userDetails.roleDetails.push(roleElement);
      this.addRoleDetails?.resetForm();
    }
  }

  cancelUserCreation() {
    this.userDetails = {
      contactDetails: { type: 'PRIMARY', details: null, adminVisibility: true, deleted: null, status: '' },
      authorities: { type: 'LOCAL', clear: null, hash: '', via: null, deleted: null, status: 'active' },
      password: '',
      roleDetails: [] as any[]
    };
    this.router.navigate(['/liftui/userManagement']);
  }

  validataNetworkAndDeviceDetails() {
    let errorMessage = '';
    if (!this.addNetworkDeviceDetails?.selectedRole) {
      errorMessage = 'Role is mandatory';
    } else if (!this.addNetworkDeviceDetails?.networkOutput || this.addNetworkDeviceDetails.networkOutput.length == 0) {
      errorMessage = 'Network is mandatory';
    } else if (!this.addNetworkDeviceDetails?.deviceOutput || this.addNetworkDeviceDetails.deviceOutput.length == 0) {
      errorMessage = 'Device is mandatory';
    }

    if (errorMessage != '') {
      this.notify.show({ title: 'ERROR', description: errorMessage, timestamp: new Date() });
      return false;
    }
    return true;
  }

  saveNetworkAndDeviceDetails() {
    if (this.validataNetworkAndDeviceDetails()) {
      this.userDetails.roleDetails.forEach((element: any) => {
        if (element.name == this.addNetworkDeviceDetails?.selectedRole) {
          element['networks'] = JSON.parse(JSON.stringify(this.addNetworkDeviceDetails?.networkOutput));
          element['devices'] = JSON.parse(JSON.stringify(this.addNetworkDeviceDetails?.deviceOutput));
          this.addNetworkDeviceDetails?.resetForm();
        }
      });
    }
  }

  deleteNetworkDeviceMapping(element: any) {
    this.userDetails.roleDetails.forEach((roleDetail: any) => {
      if (roleDetail.role == element.role && roleDetail.name == element.name) {
        roleDetail.networks = [];
        roleDetail.devices = [];
      }
    });
  }

  submitRequest() {
    this.userDetails.password = this.userDetails.authorities.hash;
    this.dataService.addUser(this.userDetails).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.notify.show({ title: 'SUCCESS', description: 'User added successfully!', timestamp: new Date() });
          this.router.navigate(['/liftui/userManagement']);
        }
      }, (err) => {
        console.log(err);
      }
    );
  }

}
