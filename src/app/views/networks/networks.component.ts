// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

@Component({
  selector: 'app-networks',
  templateUrl: './networks.component.html',
  styleUrls: ['./networks.component.scss']
})
export class NetworksComponent implements OnInit {

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  displayedColumns = ['network_id', 'plmn_id', 'snssai_id', 'visible', 'actions'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.initializeNetworkComponent();
  }

  initializeNetworkComponent() {
    this.dataService.getAllNetworks().subscribe(
      (data: any) => {
        if (!!data && data.responseStatus == 'SUCCESS') {
          this.setTableData(data.response);
        }
      }, (err) => {
        this.setTableData([]);
        this.notify.show({ title: 'ERROR', description: 'Unable to fetch Network Details!', timestamp: new Date() });
        console.log(err);
      }
    );
  }

  private setTableData(data: any[]) {
    this.dataSource.data = data;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  addNewNetwork() {
    this.router.navigate(['/liftui/addEditNetwork']);
  }

  showDevicesInNetwork(row: any) {
    window.sessionStorage.setItem('activeTab', '/liftui/devices');
    this.router.navigate(['/liftui/devices'], { queryParams: { network_id: row.network_id, cb_visible_0: true, cb_visible_1: true, cb_visible_2: true } });
  }

}
