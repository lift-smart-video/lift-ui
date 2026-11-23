// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditAgentConfigurationComponent } from './add-edit-agent-configuration.component';

describe('AddEditAgentConfigurationComponent', () => {
  let component: AddEditAgentConfigurationComponent;
  let fixture: ComponentFixture<AddEditAgentConfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditAgentConfigurationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditAgentConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
