// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

@Component({
  selector: 'app-add-edit-security-groups',
  templateUrl: './add-edit-security-groups.component.html',
  styleUrls: ['./add-edit-security-groups.component.scss']
})
export class AddEditSecurityGroupsComponent implements OnInit {

  securityGroup = {
    groupName: null as any,
    userName: null as any,
    userPassword: null as any,
    adminName: null as any,
    adminPassword: null as any
  }

  displayedColumns = ['select', 'uid', 'name', 'model', 'serial_number'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  ngOnInit(): void {
    let queryParams = new HttpParams();
    queryParams = queryParams.append('features', '');
    queryParams = queryParams.append('onvifProfiles', '');
    queryParams = queryParams.append('network_id', '');
    this.dataService.filterAllDevice(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.dataSource.data = data.response;
        }
      }, (err) => {
        console.log(err);
      }
    );
  }

  isAllSelected() {
    return this.selection.selected.length === this.dataSource.data.length && this.dataSource.data.length > 0;
  }

  toggleAll() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }
    this.selection.select(...this.dataSource.data);
  }

  goToManageCredentials() {
    this.router.navigate(['/liftui/manageCredentials']);
  }

  disableSaveButton() {
    if (this.securityGroup.groupName == null || this.securityGroup.groupName == '') {
      return true;
    }
    return false;
  }

  saveSecurityGroupDetails() {
    const items = this.selection.selected.map((element: any) => element.uid);
    let element = {
      securityGroupName: this.securityGroup.groupName, credentialsDtos: [{
        userId: this.securityGroup.userName,
        password: this.securityGroup.userPassword,
        active: true,
        accessClass: 'USER'
      }, {
        userId: this.securityGroup.adminName,
        password: this.securityGroup.adminPassword,
        active: true,
        accessClass: 'ADMIN'
      }], deviceInfoList: items, active: true
    };
    this.dataService.saveCredentials(element).subscribe(
      (data: any) => {
        this.notify.show({ title: 'SUCCESS', description: 'Security Group saved successfully!', timestamp: new Date() });
        this.router.navigate(['/liftui/manageCredentials']);
      }, (err: any) => console.log(err)
    );
  }

}
