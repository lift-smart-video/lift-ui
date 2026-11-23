// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, OnInit } from '@angular/core';
import { DataService } from 'src/app/shared/services/data/data.service';

const PRIVILEGE_OPTIONS = [
  'ALL', 'DEVICE_CREATE', 'DEVICE_READ', 'DEVICE_UPDATE', 'DEVICE_DELETE',
  'LOCATION_CREATE', 'LOCATION_READ', 'LOCATION_UPDATE', 'LOCATION_DELETE',
  'NETWORK_CREATE', 'NETWORK_READ', 'NETWORK_UPDATE', 'NETWORK_DELETE',
  'ROLE_CREATE', 'ROLE_READ', 'ROLE_UPDATE', 'ROLE_DELETE',
  'APP_CREATE', 'APP_READ', 'APP_UPDATE', 'APP_DELETE',
  'DEVICE_ADMIN', 'DEVICE_OPERATE', 'DEVICE_USE', 'DEVICE_DIRECT', 'DEVICE_INDIRECT'
];

@Component({
  selector: 'app-add-role-details',
  templateUrl: './add-role-details.component.html',
  styleUrls: ['./add-role-details.component.scss']
})
export class AddRoleDetailsComponent implements OnInit {

  constructor(private dataService: DataService) { }

  allRoleTypes: any = [];
  privilegeOptions = PRIVILEGE_OPTIONS;

  // Values the parent wizard reads back.
  selectedRoleType = '';
  selectedPrivileges: string[] = [];

  roleDetails = { role: null as any, name: '', adminVisibility: true, deleted: null, status: 'active', privileges: [] as any[] };

  ngOnInit(): void {
    this.dataService.getRoleTypes().subscribe(
      (data: any) => {
        if (!!data && data.responseStatus == 'SUCCESS') {
          this.allRoleTypes = data.response;
        }
      }, (err) => {
        console.log(err);
      }
    );
  }

  resetForm(): void {
    this.roleDetails.name = '';
    this.selectedRoleType = '';
    this.selectedPrivileges = [];
  }

}
