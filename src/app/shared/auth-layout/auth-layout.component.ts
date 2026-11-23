// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NavItem } from 'src/app/model/NavItem';
import { DataService } from '../services/data/data.service';
import { NotifyService } from '../services/notify/notify.service';
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-auth-layout',
  templateUrl: './auth-layout.component.html',
  styleUrls: ['./auth-layout.component.scss']
})
export class AuthLayoutComponent implements OnInit {

  constructor(private authService: AuthService, private router: Router, private route: ActivatedRoute,
    private dataService: DataService, private notify: NotifyService) { }

  userName = window.sessionStorage.getItem('userName');
  decodedToken: any = null;

  navItems = new Array<NavItem>();

  allRoles: any = [];
  availableRoles: any = [];
  currentRole: string = '';

  ngOnInit(): void {

    this.navItems = this.dataService.getSideMenu();
    if (this.navItems.length == 0) {
      this.authService.logout();
    }

    if (null != this.userName) {
      this.decodedToken = this.dataService.getDecodedAccessToken();
      let queryParams = new HttpParams();
      queryParams = queryParams.append('userName', this.userName);
      this.dataService.fetchAllRolesForUser(queryParams).subscribe(
        (data: any) => {
          if (!!data && data.responseStatus == 'SUCCESS') {
            this.allRoles = data.response as any[];
            let tempArr = data.response as any[];
            tempArr.forEach(item => {
              if (item.name == this.decodedToken.roleName) {
                this.currentRole = item.name;
              } else {
                this.availableRoles.push(item);
              }
            })
          }
        }, (err) => {
          console.log(err);
        }
      );
    }

  }

  logout() {
    this.authService.logout();
  }

  navigateTo(element: string) {
    var currentUrl = this.router.url;
    this.router.navigate([element]);
    this.navItems.forEach(navItem => {
      if (navItem.link == element) {
        navItem.active = true;
        window.sessionStorage.setItem('activeTab', navItem.link);
      } else {
        navItem.active = false;
      }
    });
    if (currentUrl.indexOf(element + '?') != -1) {
      document.location.href = element;
    }
  }

  // Switch active role. Triggered from the profile menu.
  roleChange(roleName: string): void {
    if (!roleName) {
      return;
    }
    let decodedToken = this.dataService.getDecodedAccessToken();
    let payload = { username: decodedToken.userName, password: decodedToken.authority, roleName: roleName };
    this.dataService.login(payload).subscribe(
      (data) => {
        if (data.responseStatus == 'FAILURE') {
          this.notify.show({ title: 'ERROR', description: 'Unable to switch role. Please try after some time!', timestamp: new Date() });
        } else if (data.responseStatus == 'SUCCESS') {
          this.availableRoles = [];
          this.authService.setToken(data.response.token);
          this.authService.getStorage().setItem('menus', JSON.stringify(data.response.menus));
          var currentUrl = this.router.url
          let reload = false;
          if (currentUrl == '/liftui/dashboard') {
            reload = true;
          }
          this.router.navigate([JSON.parse(JSON.stringify(data.response.menus))[0].link]);
          this.navigateTo(data.response.menus[0].link);
          if (reload) {
            window.location.reload();
          }

          decodedToken = this.dataService.getDecodedAccessToken();
          let tempArr = this.allRoles as any[];
          tempArr.forEach(item => {
            if (item.name == decodedToken.roleName) {
              this.currentRole = item.name;
            } else {
              this.availableRoles.push(item);
            }
          });
        }
      }, (err) => {
        this.notify.show({ title: 'ERROR', description: 'Unable to switch role. Please try after some time!', timestamp: new Date() });
      }
    );
  }

}
