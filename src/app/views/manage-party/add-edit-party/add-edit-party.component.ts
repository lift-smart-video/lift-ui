// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

const PRIVILEGE_OPTIONS = [
  'DEVICE_CREATE', 'DEVICE_READ', 'DEVICE_UPDATE', 'DEVICE_DELETE',
  'LOCATION_CREATE', 'LOCATION_READ', 'LOCATION_UPDATE', 'LOCATION_DELETE',
  'NETWORK_CREATE', 'NETWORK_READ', 'NETWORK_UPDATE', 'NETWORK_DELETE',
  'ROLE_CREATE', 'ROLE_READ', 'ROLE_UPDATE', 'ROLE_DELETE',
  'APP_CREATE', 'APP_READ', 'APP_UPDATE', 'APP_DELETE',
  'DEVICE_ADMIN', 'DEVICE_OPERATE', 'DEVICE_USE', 'DEVICE_DIRECT', 'DEVICE_INDIRECT'
];

@Component({
  selector: 'app-add-edit-party',
  templateUrl: './add-edit-party.component.html',
  styleUrls: ['./add-edit-party.component.scss']
})
export class AddEditPartyComponent {

  partyDetails = {
    contactDetails: { type: 'PRIMARY', details: null as any, adminVisibility: true, deleted: null, status: '' },
    authorities: { type: 'LOCAL', clear: null, hash: '', via: null, deleted: null, status: 'active' },
    password: '',
    roleName: '',
    privileges: [] as any
  }

  privilegesOptions = PRIVILEGE_OPTIONS;
  selectedPrivileges: string[] = [];
  status = '';
  confirmPassword = '';
  passwordMismatch = false;

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  confirmPasswordChange() {
    this.passwordMismatch = this.partyDetails.authorities.hash != this.confirmPassword;
  }

  savePartyDetails() {
    this.partyDetails.contactDetails.status = this.status.toLowerCase();
    this.partyDetails.password = this.partyDetails.authorities.hash;
    this.partyDetails.privileges = this.selectedPrivileges;
    this.dataService.addParty(this.partyDetails).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.notify.show({ title: 'SUCCESS', description: 'Party added successfully!', timestamp: new Date() });
          this.router.navigate(['/liftui/userManagement']);
        }
      }, (err: any) => {
        console.log(err);
      }
    );
  }

  disableSaveButton() {
    if (this.partyDetails.contactDetails.details == null || this.partyDetails.contactDetails.details == '') {
      return true;
    } else if (this.status == '') {
      return true;
    } else if (this.partyDetails.authorities.hash == '') {
      return true;
    } else if (this.confirmPassword == '' || this.confirmPassword != this.partyDetails.authorities.hash) {
      return true;
    } else if (this.partyDetails.roleName == null || this.partyDetails.roleName == '') {
      return true;
    } else if (this.selectedPrivileges.length == 0) {
      return true;
    }
    return false;
  }

}
