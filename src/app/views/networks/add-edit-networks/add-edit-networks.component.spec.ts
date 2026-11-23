// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditNetworksComponent } from './add-edit-networks.component';

describe('AddEditNetworksComponent', () => {
  let component: AddEditNetworksComponent;
  let fixture: ComponentFixture<AddEditNetworksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditNetworksComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditNetworksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
