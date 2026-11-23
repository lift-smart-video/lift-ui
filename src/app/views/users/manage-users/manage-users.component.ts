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
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.scss']
})
export class ManageUsersComponent implements OnInit {

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  displayedColumns = ['contactid', 'details', 'validated', 'status', 'created', 'updated', 'actions'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.dataService.fetchAllUsers().subscribe(
      (data: any) => {
        if (!!data && data.responseStatus == 'SUCCESS') {
          this.setTableData(data.response);
        }
      }, (err: any) => {
        this.notify.show({ title: 'ERROR', description: 'Unable to fetch User Details. Please try after some time!', timestamp: new Date() });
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

  addNewUser() {
    this.router.navigate(['/liftui/addEditUser']);
  }

  showDetailedUserDetails(row: any) {
    this.router.navigate(['/liftui/detailedUserDetails'], { queryParams: { details: row.details } });
  }

  addDeviceAndNetwork(row: any) {
    this.router.navigate(['/liftui/assignNetworkDevice'], { queryParams: { details: row.details } });
  }

}
