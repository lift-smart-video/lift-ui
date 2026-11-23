// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDetailedUserDetailsComponent } from './view-detailed-user-details.component';

describe('ViewDetailedUserDetailsComponent', () => {
  let component: ViewDetailedUserDetailsComponent;
  let fixture: ComponentFixture<ViewDetailedUserDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewDetailedUserDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDetailedUserDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
