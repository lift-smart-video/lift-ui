// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpErrorResponse, HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from '../shared/services/auth/auth.service';
import { DataService } from '../shared/services/data/data.service';
import { NotifyService } from '../shared/services/notify/notify.service';


@Injectable({
  providedIn: 'root'
})
export class HttpInterceptorService implements HttpInterceptor {

  constructor(private authService: AuthService, private dataService: DataService, private notify: NotifyService) { }

  username: any = '';

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    this.checkIfTokenNotExpired();
    let token = this.authService.getToken();
    if (req.url.startsWith('/ui-gateway')) {
      if (this.authService.isLoggedIn() && token != null) {
        this.username = this.authService.getStorage().getItem('userName');
        const request = req.clone({
          headers: new HttpHeaders({
            'Authorization': 'Bearer ' + token,
            'username': this.username
          })
        });
        return next.handle(request).pipe(
          catchError(err => {
            if (err instanceof HttpErrorResponse && err.status === 401) {
              this.authService.logout();
            }
            return throwError(err);
          })
        );
      }
    }

    return next.handle(req);

  }

  checkIfTokenNotExpired() {
    let token = this.authService.getToken();
    if (token != null) {
      var expTime = this.dataService.getDecodedAccessToken().exp;
      if (expTime * 1000 < Date.now()) {
        this.notify.show({ title: 'ERROR', description: 'Your token is expired. Logging Out!!', timestamp: new Date() });
        this.authService.logout();
      }
    }
  }

}
