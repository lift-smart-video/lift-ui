// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

// Replaces @eds/vanilla NotificationLog. Shows transient snackbar toasts.
const DEFAULT_DURATION_MS = 5000;

interface Notice {
  title: string;
  description: string;
  timestamp?: Date;
}

@Injectable({ providedIn: 'root' })
export class NotifyService {

  constructor(private snackBar: MatSnackBar) {}

  show(notice: Notice): void {
    const message = `${notice.title}: ${notice.description}`;
    this.snackBar.open(message, 'Close', { duration: DEFAULT_DURATION_MS });
  }
}
