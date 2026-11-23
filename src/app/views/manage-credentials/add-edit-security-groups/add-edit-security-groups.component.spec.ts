// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditSecurityGroupsComponent } from './add-edit-security-groups.component';

describe('AddEditSecurityGroupsComponent', () => {
  let component: AddEditSecurityGroupsComponent;
  let fixture: ComponentFixture<AddEditSecurityGroupsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditSecurityGroupsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditSecurityGroupsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
