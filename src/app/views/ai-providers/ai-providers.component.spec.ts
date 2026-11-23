// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiProvidersComponent } from './ai-providers.component';

describe('AiProvidersComponent', () => {
  let component: AiProvidersComponent;
  let fixture: ComponentFixture<AiProvidersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AiProvidersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiProvidersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
