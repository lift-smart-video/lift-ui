// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';
import { DeviceViewDialogComponent } from './device-view-dialog/device-view-dialog.component';

const FEATURE_OPTIONS = ['GENERAL', 'VIDEO', 'EVENTS', 'AUDIO', 'PTZ', 'ADDITONAL', 'RECORDING',
  'ACCESS', 'ANALYTICS', 'TRANSCODE', 'THERMAL', 'SMOKE', 'METRICS', 'TEMPRETURE',
  'VOLTAGE', 'CURRENT', 'CAPACTITY', 'DECIBELS', 'NETWORKING'];
const ONVIF_OPTIONS = ['G', 'S', 'T', 'C', 'A', 'D', 'M'];
const MAX_RETRY = 3;

@Component({
  selector: 'app-devices',
  templateUrl: './devices.component.html',
  styleUrls: ['./devices.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)'))
    ])
  ]
})
export class DevicesComponent implements OnInit {

  constructor(private dataService: DataService, private router: Router, private route: ActivatedRoute,
    private dialog: MatDialog, private notify: NotifyService) { }

  networkId = '';
  showFilterOptions = false;
  showTable = false;

  availableNetworks: any = [];
  featureOptions = FEATURE_OPTIONS;
  onvifOptions = ONVIF_OPTIONS;

  selectedNetwork = '';
  selectedFeatures: string[] = [];
  selectedOnvif: string[] = [];

  displayedColumns = ['icon', 'name', 'uid', 'manufacturer', 'model', 'serial_number', 'firmware_version', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  expandedElement: any = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.initializeDeviceComponent();
  }

  initializeDeviceComponent() {
    this.networkId = this.route.snapshot.queryParams['network_id'];
    const queryParams = this.route.snapshot.queryParams;
    if (!!this.networkId && this.networkId != '') {
      this.showFilterOptions = false;
      this.showTable = true;
      this.getDeviceUnderNetwork(queryParams);
    } else {
      this.showFilterOptions = true;
      this.showTable = false;
      this.dataService.getAllNetworks().subscribe(
        (data: any) => {
          if (null != data && data.responseStatus == 'SUCCESS') this.availableNetworks = data.response;
        }, (err) => {
          console.log(err);
        }
      );
    }
  }

  private iconFor(element: any): string {
    const features = element.profile.features;
    if (features.find((item: string) => item == 'NETWORKING') != undefined) return 'router';
    if (features.find((item: string) => item == 'TRANSCODE') != undefined) return 'memory';
    return 'videocam';
  }

  private isCamera(element: any): boolean {
    return element.icon == 'videocam';
  }

  isCameraRow = (_: number, row: any) => this.isCamera(row);

  private setTableData(data: any[]) {
    this.dataSource.data = data;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  private decorateIcons(list: any[]) {
    list.forEach(element => element.icon = this.iconFor(element));
  }

  getDeviceUnderNetwork(queryParams: any) {
    let count = Number(window.sessionStorage.getItem('count') ?? '0');
    this.dataService.getAllDeviceUnderNetwork(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.decorateIcons(data.response);
          this.setTableData(data.response);
          window.sessionStorage.setItem('count', '0');
        } else if (null == data && count < MAX_RETRY) {
          window.sessionStorage.setItem('count', (count + 1).toString());
          this.initializeDeviceComponent();
        } else {
          this.setTableData([]);
          window.sessionStorage.setItem('count', '0');
        }
      }, (err) => {
        this.setTableData([]);
        this.notify.show({ title: 'ERROR', description: 'Unable to fetch Device Details!', timestamp: new Date() });
        console.log(err);
      }
    );
  }

  addNewDevice() {
    this.router.navigate(['/liftui/add-edit-device']);
  }

  filterDevice() {
    if (this.selectedFeatures.length == 0) {
      this.notify.show({ title: 'ERROR', description: 'Device Feature is mandatory!', timestamp: new Date() });
      return;
    }
    this.showTable = true;
    let count = Number(window.sessionStorage.getItem('count') ?? '0');
    let queryParams = new HttpParams();
    queryParams = queryParams.append('features', this.selectedFeatures.join(','));
    queryParams = queryParams.append('onvifProfiles', this.selectedOnvif.join(','));
    queryParams = queryParams.append('network_id', this.selectedNetwork);
    this.dataService.filterAllDevice(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.decorateIcons(data.response);
          this.setTableData(data.response);
          window.sessionStorage.setItem('count', '0');
        } else if (null == data && count < MAX_RETRY) {
          window.sessionStorage.setItem('count', (count + 1).toString());
          this.filterDevice();
        } else {
          this.setTableData([]);
          window.sessionStorage.setItem('count', '0');
        }
      }, (err) => {
        this.setTableData([]);
        this.notify.show({ title: 'ERROR', description: 'Unable to fetch Device Details!', timestamp: new Date() });
        console.log(err);
      }
    );
  }

  viewONVIFDetails(row: any) {
    let queryParams = { uid: row.uid };
    this.dataService.viewONVIFDetails(queryParams).subscribe(
      (data) => console.log(data),
      (err) => console.log(err)
    );
  }

  launchDeviceView(row: any) {
    let queryParams = new HttpParams();
    queryParams = queryParams.append('uid', row.uid);
    this.dataService.establishExternalPath(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          let streamUri = '';
          for (const element of data.response) {
            if (element.uri != null && (element.uri.toString().startsWith('rtsp') || element.uri.toString().endsWith('.m3u8'))) {
              streamUri = element.uri;
              break;
            }
          }
          if (streamUri) {
            this.dialog.open(DeviceViewDialogComponent, { data: { streamUri }, width: 'auto' });
          }
        } else if (null != data && data.responseStatus == 'FAILURE') {
          this.notify.show({ title: 'ERROR', description: 'Unable to open device view, Please try after some time!', timestamp: new Date() });
        }
      }, (err) => {
        console.log(err);
      }
    );
  }

  stringify(row: any): string {
    const copy = { ...row };
    delete copy.imageUrl;
    return JSON.stringify(copy);
  }

}
