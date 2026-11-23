// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DataService } from 'src/app/shared/services/data/data.service';

@Component({
  selector: 'app-manage-credentials',
  templateUrl: './manage-credentials.component.html',
  styleUrls: ['./manage-credentials.component.scss']
})
export class ManageCredentialsComponent implements OnInit {

  constructor(private dataService: DataService, private router: Router) { }

  credColumns = ['credId', 'userId', 'password', 'active', 'deviceId', 'deviceName', 'securityGroupId'];
  sgColumns = ['sgId', 'groupName', 'active', 'credentialsId', 'deviceId', 'deviceName'];

  credSource = new MatTableDataSource<any>([]);
  sgSource = new MatTableDataSource<any>([]);

  @ViewChild('credPaginator') credPaginator!: MatPaginator;
  @ViewChild('credSort') credSort!: MatSort;
  @ViewChild('sgPaginator') sgPaginator!: MatPaginator;
  @ViewChild('sgSort') sgSort!: MatSort;

  ngOnInit(): void {
    this.dataService.fetchAllCredentials().subscribe((data: any) => {
      this.credSource.data = (!!data && data.responseStatus == 'SUCCESS') ? data.response : [];
      this.credSource.paginator = this.credPaginator;
      this.credSource.sort = this.credSort;
    }, (err: any) => {
      console.log(err);
    });

    this.dataService.fetchAllSecurityGroups().subscribe((data: any) => {
      this.sgSource.data = (!!data && data.responseStatus == 'SUCCESS') ? data.response : [];
      this.sgSource.paginator = this.sgPaginator;
      this.sgSource.sort = this.sgSort;
    }, (err) => {
      console.log(err);
    });
  }

  addNewCredentials() {
    this.router.navigate(['/liftui/addEditCredentials']);
  }

  addNewSecurityGroup() {
    this.router.navigate(['/liftui/addEditSecurityGroups']);
  }

}
