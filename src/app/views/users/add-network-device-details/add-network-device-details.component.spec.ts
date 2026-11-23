// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNetworkDeviceDetailsComponent } from './add-network-device-details.component';

describe('AddNetworkDeviceDetailsComponent', () => {
  let component: AddNetworkDeviceDetailsComponent;
  let fixture: ComponentFixture<AddNetworkDeviceDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddNetworkDeviceDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNetworkDeviceDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
