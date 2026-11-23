// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

// Confirmation dialog content. Opened via MatDialog. Replaces @eds/vanilla Dialog.
export interface WarnDialogData {
  title: string;
  message: string;
}

@Component({
  selector: 'app-warn-dialog',
  templateUrl: './warn-dialog.component.html',
  styleUrls: ['./warn-dialog.component.scss']
})
export class WarnDialogComponent {

  title: string;
  message: string;

  constructor(@Inject(MAT_DIALOG_DATA) data: WarnDialogData) {
    this.title = data?.title ?? '';
    this.message = data?.message ?? '';
  }
}
