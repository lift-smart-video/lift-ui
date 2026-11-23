// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SelectionModel } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

@Component({
  selector: 'app-assign-network-device',
  templateUrl: './assign-network-device.component.html',
  styleUrls: ['./assign-network-device.component.scss']
})
export class AssignNetworkDeviceComponent implements OnInit {

  details: any;
  availableNetworks: any = [];
  allRoles: any = [];
  selectedRole: any = null;
  selectedNetwork: any = null;
  displayDevices: boolean = false;
  roleNetworkDeviceList: any = [];
  allocatedDevice: any = [];

  displayedColumns = ['select', 'uid', 'name', 'model', 'serial_number'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  constructor(private route: ActivatedRoute, private dataService: DataService, private router: Router,
    private notify: NotifyService) {
    this.route.queryParams.subscribe(params => {
      this.details = params['details'];
    });
  }

  ngOnInit(): void {
    if (!this.details) {
      console.log('no params');
      return;
    }

    let queryParams = new HttpParams();
    queryParams = queryParams.append('userName', this.details.replace('email://', ''));
    this.dataService.fetchAllRolesForUser(queryParams).subscribe(
      (data: any) => {
        if (!!data && data.responseStatus == 'SUCCESS') this.allRoles = data.response;
      }, (err) => console.log(err)
    );

    queryParams = new HttpParams();
    queryParams = queryParams.append('details', this.details);
    this.dataService.fetchAllocatedDevices(queryParams).subscribe(
      (data: any) => {
        if (!!data && data.responseStatus == 'SUCCESS') this.allocatedDevice = data.response;
      },
      (err: any) => console.log(err)
    );

    this.dataService.getAllNetworks().subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') this.availableNetworks = data.response;
      }, (err) => console.log(err)
    );
  }

  populateAvailableDevices(element: any, type: string) {
    this.displayDevices = false;
    this.selection.clear();
    this.dataSource.data = [];

    if (type == 'network') {
      this.selectedNetwork = element;
    } else if (type == 'role') {
      this.selectedRole = element;
    }

    if (this.selectedNetwork == null || this.selectedRole == null) {
      return;
    }

    let queryParams = { networkId: this.selectedNetwork.netid, roleName: this.dataService.getDecodedAccessToken().roleName };
    this.dataService.getNetworkDevices(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.displayDevices = true;
          this.dataSource.data = data.response;
          data.response.forEach((row: any) => {
            if (this.allocatedDevice.indexOf(row.uid) != -1) {
              this.selection.select(row);
            }
          });
        }
      }, (err) => console.log(err)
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

  disableSaveButton() {
    return false;
  }

  saveNetworkAndDevice() {
    this.displayDevices = false;
    const selected = JSON.parse(JSON.stringify(this.selection.selected));
    let flag = false;
    this.roleNetworkDeviceList.forEach((element: any) => {
      if (element.role.name == this.selectedRole.name && element.network.netid == this.selectedNetwork.netid) {
        element.devices = selected;
        flag = true;
      }
    });
    if (!flag) {
      this.roleNetworkDeviceList.push({
        role: JSON.parse(JSON.stringify(this.selectedRole)),
        network: JSON.parse(JSON.stringify(this.selectedNetwork)),
        devices: selected
      });
    }
    this.selection.clear();
    this.dataSource.data = [];
  }

  submit() {
    let items: { roleName: any; networkDevices: { network: any; devices: any; }[]; }[] = [];
    this.roleNetworkDeviceList.forEach((element: any) => {
      const devices = element.devices.map((d: any) => d.uid);
      items.push({ roleName: element.role.name, networkDevices: [{ network: element.network.netid, devices: devices }] });
    });
    this.dataService.assignNetworkAndDevice(items).subscribe(
      (data: any) => {
        if (!!data && data.responseStatus == 'SUCCESS') {
          this.notify.show({ title: 'SUCCESS', description: 'Device assigned successfully!!', timestamp: new Date() });
          this.router.navigate(['/liftui/userManagement']);
        }
      }, (err: any) => console.log(err)
    );
  }

  deleteMapping(element: any, i: any) {
    this.roleNetworkDeviceList.splice(i, 1);
  }

}
