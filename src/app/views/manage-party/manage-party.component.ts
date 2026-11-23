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
  selector: 'app-manage-party',
  templateUrl: './manage-party.component.html',
  styleUrls: ['./manage-party.component.scss']
})
export class ManagePartyComponent implements OnInit {

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  displayedColumns = ['contactid', 'details', 'validated', 'status', 'created', 'updated'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.dataService.fetchAllParties().subscribe(
      (data: any) => {
        this.setTableData(!!data && data.responseStatus == 'SUCCESS' ? data.response : []);
      }, (err: any) => {
        this.setTableData([]);
        this.notify.show({ title: 'ERROR', description: 'Unable to fetch Party Details. Please try after some time!', timestamp: new Date() });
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

  addNewParty() {
    this.router.navigate(['/liftui/addEditParty']);
  }

}
