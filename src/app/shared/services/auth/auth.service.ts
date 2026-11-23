// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../data/data.service';
import { NotifyService } from '../notify/notify.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router, private dataService: DataService, private notify: NotifyService) { }

  login(username: string, password: string, roleName: string) {
    let payload = { username: username, password: password, roleName: roleName };
    this.dataService.login(payload).subscribe(
      (data) => {
        if (data.responseStatus == 'FAILURE') {
          this.notify.show({ title: data.responseStatus, description: data.responseMessage, timestamp: new Date() });
        } else if (data.responseStatus == 'SUCCESS') {
          this.setToken(data.response.token);
          this.getStorage().setItem('userName', username);
          this.getStorage().setItem('menus', JSON.stringify(data.response.menus));
          this.router.navigate([JSON.parse(JSON.stringify(data.response.menus))[0].link]);
        } else {
          this.notify.show({ title: 'ERROR', description: 'Login Failed. Please try after some time!', timestamp: new Date() });
        }
      }, (err) => {
        this.notify.show({ title: 'ERROR', description: 'Login Failed. Please try after some time!', timestamp: new Date() });
      }
    );
  }

  setToken(token: any) {
    this.getStorage().setItem("authToken", token);
  }

  getToken() {
    return this.getStorage().getItem("authToken");
  }

  isLoggedIn() {
    return this.getToken() !== null;
  }

  logout() {
    this.getStorage().clear();
    this.router.navigate(["/liftui/login"]);
  }

  getStorage() {
    return window.sessionStorage;
  }

}
