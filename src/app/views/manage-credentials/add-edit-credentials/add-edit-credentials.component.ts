// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

@Component({
  selector: 'app-add-edit-credentials',
  templateUrl: './add-edit-credentials.component.html',
  styleUrls: ['./add-edit-credentials.component.scss']
})
export class AddEditCredentialsComponent implements OnInit {

  credentials = {
    userName: null as any,
    userPassword: null as any,
    adminName: null as any,
    adminPassword: null as any
  }

  allDevices: any = [];
  selectedDevice = '';

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  ngOnInit(): void {
    let queryParams = new HttpParams();
    queryParams = queryParams.append('features', '');
    queryParams = queryParams.append('onvifProfiles', '');
    queryParams = queryParams.append('network_id', '');
    this.dataService.filterAllDevice(queryParams).subscribe((data: any) => {
      if (null != data && data.responseStatus == 'SUCCESS') {
        this.allDevices = data.response;
      }
    }, (err: any) => {
      console.log(err);
    });
  }

  goToManageCredentials() {
    this.router.navigate(['/liftui/manageCredentials']);
  }

  disableSaveButton() {
    return false;
  }

  saveCredentials() {
    let element = {
      deviceId: this.selectedDevice.split('|')[0].trim(), credentialsDtos: [{
        userId: this.credentials.userName,
        password: this.credentials.userPassword,
        active: true,
        accessClass: 'USER'
      }, {
        userId: this.credentials.adminName,
        password: this.credentials.adminPassword,
        active: true,
        accessClass: 'ADMIN'
      }], active: true
    };
    this.dataService.saveCredentials(element).subscribe(
      (data: any) => {
        this.notify.show({ title: 'SUCCESS', description: 'Credentials saved successfully!', timestamp: new Date() });
        this.router.navigate(['/liftui/manageCredentials']);
      }, (err: any) => console.log(err)
    );
  }

}
