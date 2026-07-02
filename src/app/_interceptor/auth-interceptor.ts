import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { SecurityService } from '../_security/security';
import { from, Observable, throwError } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

export function authInterceptor(
  req: HttpRequest<any>,
  next: HttpHandlerFn
): Observable<any> {
  const securityService = inject(SecurityService);
  const router = inject(Router);  
  return from(securityService.getValidToken()).pipe(
    switchMap(token => {
      if (token) {
        req = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        });
      }
      return next(req);
    }),
    catchError(error => {
      if (error.status === 401) {
        // If we get a 401, clear the token and redirect to login
        securityService.clearToken();
        router.navigate(['/account/login']);
      }
      return throwError(() => error);
    })
  );
}