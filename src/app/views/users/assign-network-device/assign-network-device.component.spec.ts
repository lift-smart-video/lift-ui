// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignNetworkDeviceComponent } from './assign-network-device.component';

describe('AssignNetworkDeviceComponent', () => {
  let component: AssignNetworkDeviceComponent;
  let fixture: ComponentFixture<AssignNetworkDeviceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignNetworkDeviceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignNetworkDeviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
