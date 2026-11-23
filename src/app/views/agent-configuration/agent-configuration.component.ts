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
  selector: 'app-agent-configuration',
  templateUrl: './agent-configuration.component.html',
  styleUrls: ['./agent-configuration.component.scss']
})
export class AgentConfigurationComponent implements OnInit {

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  displayedColumns = ['macAddress', 'agentId', 'agentSchedule', 'configurationCheckSchedule',
    'sslVerification', 'forceProcess', 'hasScheduleUpdated', 'blacklistedIps'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.dataService.fetchAllAgentConfigurations().subscribe(
      (data: any) => {
        if (!!data && data.responseStatus == 'SUCCESS') {
          this.setTableData(data.response);
        } else {
          this.notify.show({ title: 'ERROR', description: 'Unable to fetch Agent Configurations. Please try after some time!', timestamp: new Date() });
          this.setTableData([]);
        }
      }, (err: any) => {
        console.log(err);
        this.notify.show({ title: 'ERROR', description: 'Unable to fetch Agent Configurations. Please try after some time!', timestamp: new Date() });
        this.setTableData([]);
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

  addNewConfiguration() {
    this.router.navigate(['/liftui/addEditAgentConfiguration']);
  }

}
