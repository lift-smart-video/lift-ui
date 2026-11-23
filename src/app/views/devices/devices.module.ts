// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DevicesComponent } from './devices.component';
import { AddEditDeviceComponent } from './add-edit-device/add-edit-device.component';
import { DeviceViewDialogComponent } from './device-view-dialog/device-view-dialog.component';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../shared/material.module';

@NgModule({
  declarations: [DevicesComponent,
    AddEditDeviceComponent,
    DeviceViewDialogComponent],
  imports: [
    CommonModule,
    FormsModule,
    MaterialModule
  ]
})
export class DevicesModule { }
