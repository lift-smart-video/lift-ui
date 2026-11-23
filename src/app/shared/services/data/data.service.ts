// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Params } from '@angular/router';
import { NavItem } from 'src/app/model/NavItem';
import { jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private http: HttpClient) { }

  getNetworks() {
    return this.http.get('/api/networkList');
  }

  getDeviceUnderNetwork(queryParams: Params) {
    return this.http.get('/api/deviceUnderNetwork', { params: queryParams });
  }

  getTimeLineData(): Object {
    return [
      {
        "timestamp": "2020-02-20T00:00:00Z",
        "title": "3 candidate screeners",
        "content": "<p class='description'>Johan Eriksson, Tobias Almkvist, Ramakanta Mora</p>"
      },
      {
        "timestamp": "2020-03-01T00:00:00Z",
        "title": "First interview",
        "content": "<p class='description'>Johan Eriksson</p><span class='status'>Rejected</span>"
      },
      {
        "timestamp": "2020-03-01T00:00:00Z",
        "title": "Process completion communication",
        "content": "<p class='description'>Automated email sent</p>"
      },
      {
        "timestamp": "2020-03-04T00:00:00Z",
        "title": "First interview",
        "content": "<p class='description'>Ramakanta Mora</p><span class='status'>On hold</span>"
      }
    ];
  }

  getDefaultMapData() {
    return {
      "nodes": [
        {
          "key": 1,
          "name": "620 Victoria St, Richmond, VIC, 3121",
          "icon": "icon-camera-cctv",
          "y": -37.811749,
          "x": 145.010910
        }
      ]
    };
  }

  getSideMenu(): Array<NavItem> {
    var activeTab = window.sessionStorage.getItem('activeTab');
    let menus = window.sessionStorage.getItem('menus');
    if (null != menus) {
      var sideMenu = new Array<NavItem>();
      var menuArr = JSON.parse(menus.toString());
      for (let index = 0; index < menuArr.length; index++) {
        let menu: NavItem = Object.assign(new NavItem, menuArr[index]);
        if (index == 0) {
          if (null == activeTab) {
            menu.active = true;
            window.sessionStorage.setItem('activeTab', menu.link);
            activeTab = menu.link;
          } else if (null != activeTab && menu.link == activeTab) {
            menu.active = true;
          } else {
            menu.active = false;
          }
        } else if (null != activeTab && menu.link == activeTab) {
          menu.active = true;
        } else {
          menu.active = false;
        }
        sideMenu.push(menu);
      }
      return sideMenu;
    } else {
      return [];
    }
  }

  filterDevice(queryParams: Params) {
    return this.http.get('/api/filterDevice', { params: queryParams });
  }

  viewONVIFDetails(queryParams: Params) {
    return this.http.get('/api/device/onvif', { params: queryParams })
  }

  login(payload: { username: string; password: string; }) {
    return this.http.post<any>('/ui-gateway/login', payload);
  }

  getRoles() {
    return this.http.get<any>('/ui-gateway/roles');
  }

  getAllNetworks() {
    return this.http.get('/ui-gateway/networkList');
  }

  getAllDeviceUnderNetwork(queryParams: Params) {
    return this.http.get('/ui-gateway/deviceUnderNetwork', { params: queryParams });
  }

  filterAllDevice(queryParams: Params) {
    return this.http.get('/ui-gateway/filterDevice', { params: queryParams });
  }

  fetchAllRolesForUser(queryParams: Params) {
    return this.http.get('/ui-gateway/fetchAllRolesForUser', { params: queryParams })
  }

  getDecodedAccessToken(): any {
    try {
      let authToken = window.sessionStorage.getItem('authToken');
      if (null != authToken) {
        return jwtDecode(authToken);
      }
    } catch (Error) {
      return null;
    }
  }

  generateToken(payload: { username: any; password: any; roleName: any; }) {
    return this.http.post<any>('/ui-gateway/generateToken', payload);
  }

  fetchAllUsers() {
    return this.http.get('/ui-gateway/fetchAllUsers');
  }

  getRoleTypes() {
    return this.http.get('/ui-gateway/getRoleTypes');
  }

  getPrivileges() {
    return this.http.get('/ui-gateway/getPrivileges');
  }

  addUser(userDetails: { contactDetails: { type: string; details: null; adminVisibility: boolean; deleted: null; status: string; }; authorities: { type: string; clear: null; hash: string; via: null; deleted: null; status: string; }; roleDetails: any[]; }) {
    return this.http.post<any>('/ui-gateway/admin/addUser', userDetails);
  }

  fetchDetailedUserDetails(queryParams: Params) {
    return this.http.get('/ui-gateway/fetchDetailedUserDetails', { params: queryParams })
  }

  getDashboardData(queryParams: Params) {
    return this.http.get('/ui-gateway/getDashboardData', { params: queryParams })
  }

  establishExternalPath(queryParams: HttpParams) {
    return this.http.get('/ui-gateway/establishExternalPath', { params: queryParams })
  }

  getStream(queryParams: HttpParams) {
    return this.http.get('/streamingServer/getStream', { params: queryParams });
  }

  closeStream(queryParams: HttpParams) {
    return this.http.get<any>('/streamingServer/closeStream', { params: queryParams });
  }

  fetchAllParties() {
    return this.http.get('/ui-gateway/fetchAllParties');
  }

  addParty(partyDetails: { contactDetails: { type: string; details: null; adminVisibility: boolean; deleted: null; status: string; }; authorities: { type: string; clear: null; hash: string; via: null; deleted: null; status: string; }; password: string; roleName: string; }) {
    return this.http.post<any>('/ui-gateway/admin/addParty', partyDetails);
  }

  addNetwork(networkDetails: { network_id: null; plmn_id: null; snssai_id: null; visible: boolean; }) {
    return this.http.post<any>('/ui-gateway/addNetwork', networkDetails);
  }

  fetchAllCredentials() {
    return this.http.get('/ui-gateway/credentials');
  }

  fetchAllSecurityGroups() {
    return this.http.get('/ui-gateway/securityGroups');
  }

  fetchAllAgentConfigurations() {
    return this.http.get('/ui-gateway/fetchAllAgentConfigurations');
  }

  saveCredentials(element: any) {
    return this.http.post<any>('/ui-gateway/credentials/v2', element);
  }

  saveSecurityGroupDetails(element: any) {
    return this.http.post<any>('/ui-gateway/securityGroups', element);
  }

  saveAgentConfiguration(agentConfiguration: { macAddress: null; agentId: null; agentSchedule: null; configurationCheckSchedule: null; sslVerification: boolean; forceProcess: boolean; hasScheduleUpdated: boolean; blacklistedIps: null; }) {
    return this.http.post<any>('/ui-gateway/saveAgentConfiguration', agentConfiguration);
  }

  fetchNetworkDeviceMapping(queryParams: HttpParams) {
    return this.http.get('/ui-gateway/fetchNetworkDeviceMapping', { params: queryParams })
  }

  assignNetworkAndDevice(item: any) {
    return this.http.post<any>('/ui-gateway/assignNetworkAndDevice', item);
  }

  addDevice(device: { uid: null; name: null; manufacturer: null; model: null; serial_number: null; hardware_id: null; features: null; networkId: null; active: boolean; identifiers: any[]; }) {
    return this.http.post<any>('/ui-gateway/devices', device);
  }

  fetchAllocatedDevices(queryParams: HttpParams) {
    return this.http.get('/ui-gateway/fetchAllocatedDevices', { params: queryParams })
  }

  getNetworkDevices(queryParams: { networkId: any; roleName: any; }) {
    return this.http.get('/ui-gateway/getNetworkDevices', { params: queryParams })
  }

}
