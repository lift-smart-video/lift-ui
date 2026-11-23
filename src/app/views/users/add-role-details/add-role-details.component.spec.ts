// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRoleDetailsComponent } from './add-role-details.component';

describe('AddRoleDetailsComponent', () => {
  let component: AddRoleDetailsComponent;
  let fixture: ComponentFixture<AddRoleDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddRoleDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddRoleDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
