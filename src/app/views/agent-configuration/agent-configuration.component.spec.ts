// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentConfigurationComponent } from './agent-configuration.component';

describe('AgentConfigurationComponent', () => {
  let component: AgentConfigurationComponent;
  let fixture: ComponentFixture<AgentConfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgentConfigurationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
