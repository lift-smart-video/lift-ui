// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpParams } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { DataService } from 'src/app/shared/services/data/data.service';

// Item shown in the dual-list transfer controls.
interface TransferItem {
  id: any;
  title: string;
  raw: any;
}

@Component({
  selector: 'app-add-network-device-details',
  templateUrl: './add-network-device-details.component.html',
  styleUrls: ['./add-network-device-details.component.scss']
})
export class AddNetworkDeviceDetailsComponent implements OnInit {

  userDetails: any = { roleDetails: [] };

  constructor(private dataService: DataService) { }

  // Value the parent wizard reads back.
  selectedRole = '';

  networkAvailable: TransferItem[] = [];
  networkAssigned: TransferItem[] = [];
  deviceAvailable: TransferItem[] = [];
  deviceAssigned: TransferItem[] = [];

  networkPicked: TransferItem[] = [];
  devicePicked: TransferItem[] = [];

  ngOnInit(): void {
    this.dataService.getAllNetworks().subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.networkAvailable = data.response.map((e: any) => ({ id: e.network_id, title: e.netid + ' | ' + e.network_id, raw: e }));
        }
        this.loadDevices();
      }, (err) => {
        console.log(err);
      }
    );
  }

  private loadDevices(): void {
    let queryParams = new HttpParams();
    queryParams = queryParams.append('features', '');
    queryParams = queryParams.append('onvifProfiles', '');
    queryParams = queryParams.append('network_id', '');
    this.dataService.filterAllDevice(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.deviceAvailable = data.response.map((e: any) => ({ id: e.uid, title: e.uid + ' | ' + e.name, raw: e }));
        }
      }, (err) => {
        console.log(err);
      }
    );
  }

  @Input() public set userDetailsData(data: any) {
    if (!!data) {
      this.userDetails = data;
    }
  }

  // Outputs consumed by the parent wizard (raw backend objects).
  get networkOutput(): any[] {
    return this.networkAssigned.map(i => i.raw);
  }

  get deviceOutput(): any[] {
    return this.deviceAssigned.map(i => i.raw);
  }

  private move(items: TransferItem[], from: TransferItem[], to: TransferItem[]): { from: TransferItem[]; to: TransferItem[] } {
    const ids = new Set(items.map(i => i.id));
    return {
      from: from.filter(i => !ids.has(i.id)),
      to: [...to, ...items]
    };
  }

  assignNetworks(): void {
    const res = this.move(this.networkPicked, this.networkAvailable, this.networkAssigned);
    this.networkAvailable = res.from;
    this.networkAssigned = res.to;
    this.networkPicked = [];
  }

  unassignNetworks(): void {
    const res = this.move(this.networkPicked, this.networkAssigned, this.networkAvailable);
    this.networkAssigned = res.from;
    this.networkAvailable = res.to;
    this.networkPicked = [];
  }

  assignDevices(): void {
    const res = this.move(this.devicePicked, this.deviceAvailable, this.deviceAssigned);
    this.deviceAvailable = res.from;
    this.deviceAssigned = res.to;
    this.devicePicked = [];
  }

  unassignDevices(): void {
    const res = this.move(this.devicePicked, this.deviceAssigned, this.deviceAvailable);
    this.deviceAssigned = res.from;
    this.deviceAvailable = res.to;
    this.devicePicked = [];
  }

  resetForm(): void {
    this.selectedRole = '';
    this.networkAvailable = [...this.networkAvailable, ...this.networkAssigned];
    this.networkAssigned = [];
    this.deviceAvailable = [...this.deviceAvailable, ...this.deviceAssigned];
    this.deviceAssigned = [];
    this.networkPicked = [];
    this.devicePicked = [];
  }

}
