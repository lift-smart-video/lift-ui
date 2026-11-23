// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpParams } from '@angular/common/http';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from 'src/app/shared/services/data/data.service';
import * as L from 'leaflet';

// Melbourne fallback center used when no device locations are available.
const FALLBACK_CENTER: L.LatLngExpression = [-37.8136, 144.9631];
const FALLBACK_ZOOM = 10;
const WORLD_CENTER: L.LatLngExpression = [0, 0];
const WORLD_ZOOM = 2;
const TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

// Leaflet's default marker asset paths break under Angular's bundler; point to CDN.
const ICON_BASE = 'https://unpkg.com/leaflet@1.9.4/dist/images/';
const defaultIcon = L.icon({
  iconUrl: ICON_BASE + 'marker-icon.png',
  iconRetinaUrl: ICON_BASE + 'marker-icon-2x.png',
  shadowUrl: ICON_BASE + 'marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, AfterViewInit {

  constructor(private dataService: DataService) { }

  dashboardData: any = {};
  private map: L.Map | null = null;

  ngOnInit(): void {
    let decodedToken = this.dataService.getDecodedAccessToken();
    let queryParams = new HttpParams();
    queryParams = queryParams.append('rolename', decodedToken.roleName);
    this.dataService.getDashboardData(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.dashboardData = data.response;
          this.populateDashboardMap();
        }
      }, (err: any) => {
        console.log(err);
      }
    );
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  // Create the Leaflet map once the view (map container) exists.
  private initMap(): void {
    const mapElement = document.getElementById('default-map');
    if (!mapElement || this.map) {
      return;
    }
    this.map = L.map(mapElement).setView(WORLD_CENTER, WORLD_ZOOM);
    L.tileLayer(TILE_URL, {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
    this.populateDashboardMap();
  }

  // Plot device locations as markers. Replaces EDS GeographicalViewChart.
  private populateDashboardMap(): void {
    if (!this.map || !this.dashboardData.locations) {
      return;
    }

    const locations = this.dashboardData.locations as any[];
    if (locations.length === 0) {
      this.map.setView(WORLD_CENTER, WORLD_ZOOM);
      return;
    }

    locations.forEach((element) => {
      const longitude = Number(element.point.toString().split('|')[0]);
      const latitude = Number(element.point.toString().split('|')[1]);
      L.marker([latitude, longitude], { icon: defaultIcon }).addTo(this.map as L.Map).bindPopup(element.value);
    });
    this.map.setView(FALLBACK_CENTER, FALLBACK_ZOOM);
  }

}
