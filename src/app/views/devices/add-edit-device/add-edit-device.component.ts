// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

const FEATURE_OPTIONS = [
  'GENERAL', 'VIDEO', 'EVENTS', 'AUDIO', 'PTZ', 'ADDITONAL', 'RECORDING', 'ACCESS',
  'ANALYTICS', 'TRANSCODE', 'THERMAL', 'SMOKE', 'METRICS', 'TEMPRETURE', 'VOLTAGE',
  'CURRENT', 'CAPACTITY', 'DECIBELS', 'NETWORKING', 'DISCOVERY', 'PREVIEW'
];

@Component({
  selector: 'app-add-edit-device',
  templateUrl: './add-edit-device.component.html',
  styleUrls: ['./add-edit-device.component.scss']
})
export class AddEditDeviceComponent implements OnInit {

  constructor(private route: ActivatedRoute, private dataService: DataService, private router: Router,
    private notify: NotifyService) { }

  deviceId: string = '';
  if_id: string = '';
  purpose: string = '';
  mac_identifier: string = '';

  featureOptions = FEATURE_OPTIONS;
  selectedFeatures: string[] = [];
  selectedNetwork = '';
  availableNetworks: any = [];

  device = {
    uid: null as any,
    name: null as any,
    manufacturer: null as any,
    model: null as any,
    serial_number: null as any,
    hardware_id: null as any,
    features: null as any,
    networkId: null as any,
    active: false,
    identifiers: [] as any[]
  }

  ngOnInit(): void {
    this.dataService.getAllNetworks().subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') this.availableNetworks = data.response;
      }, (err) => {
        console.log(err);
      }
    );

    this.deviceId = this.route.snapshot.params['id'];
  }

  disableSaveButton() {
    return false;
  }

  addIdentifiers() {
    this.if_id = 'I' + (this.device.identifiers.length + 1);
    this.device.identifiers.push({ if_id: this.if_id, purpose: this.purpose, mac_identifier: this.mac_identifier });
    this.if_id = '';
    this.purpose = '';
    this.mac_identifier = '';
  }

  deleteIdentifierByIndex(i: number) {
    this.device.identifiers.splice(i, 1);
  }

  addDevice() {
    this.device.features = this.selectedFeatures;
    this.device.networkId = this.selectedNetwork;
    this.dataService.addDevice(this.device).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.notify.show({ title: 'SUCCESS', description: 'Device added successfully!', timestamp: new Date() });
          this.router.navigate(['/liftui/devices']);
        }
      }, (err: any) => {
        console.log(err);
      }
    );
  }

}
