// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth/auth.service';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  constructor(private router: Router, private authService: AuthService, private dataService: DataService,
    private notify: NotifyService) { }

  userName: string = '';
  password: string = '';
  selectedRole: string = '';
  rolesList: any = [];

  ngOnInit(): void {
    this.dataService.getRoles().subscribe(
      (data) => {
        this.rolesList = data;
      }, (err) => {
        this.notify.show({ title: 'ERROR', description: 'Unable to fetch Roles. Please try after some time!', timestamp: new Date() });
      }
    );
  }

  login() {
    this.authService.login(this.userName, this.password, this.selectedRole);
  }

}
