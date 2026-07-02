import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { SecurityService } from '../_security/security';

@Injectable({
  providedIn: 'root'
})
export class UserApi {
  private apiUrl = environment.apiUser;
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private readonly AUTH_HEADER = 'Authorization';

  constructor(
    private http: HttpClient,
    private router: Router,
    private securityService: SecurityService
  ) {
    this.checkAuthStatus();
  }

  list(){
    return this.http.get(environment.apiUser + 'user/list', {withCredentials: true})
  }

  login(data: any): Observable<boolean> {
    return this.http.post<{ token: string }>(`${this.apiUrl}login/gfx`, data).pipe(
      switchMap(response => {
        if (!response?.token) {
          return throwError(() => new Error('No token received'));
        }
        return this.securityService.storeToken(response.token);
      }),
      map(() => {
        this.isAuthenticatedSubject.next(true);
        return true;
      }),
      catchError(error => {
        console.error('Login error:', error);
        this.logout();
        return throwError(() => error);
      })
    );
  }

  /**
   * Logout the current user
   */
  logout(): void {
    this.securityService.clearToken();
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/account/login']);

  }

  /**
   * Check if user is authenticated
   */
  get isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Get the current auth token
   */
  getToken(): Observable<string | null> {
    return this.securityService.getValidToken();
  }

  /**
   * Observable of authentication state
   */
  get isAuthenticated$(): Observable<boolean> {
    return this.isAuthenticatedSubject.asObservable();
  }

  /**
   * Check the current auth status
   */
  private checkAuthStatus(): void {
    this.getToken().subscribe({
      next: (token) => {
        this.isAuthenticatedSubject.next(!!token);
      },
      error: () => {
        this.isAuthenticatedSubject.next(false);
      }
    });
  }

  /**
   * Get auth headers for API requests
   */
  getAuthHeaders(): Observable<HttpHeaders> {
    return this.getToken().pipe(
      map(token => {
        let headers = new HttpHeaders();
        if (token) {
          headers = headers.set(this.AUTH_HEADER, `Bearer ${token}`);
        }
        return headers;
      })
    );
  }

  /**
   * Handle API errors
   */
  private handleError(error: any): Observable<never> {
    if (error.status === 401) {
      this.logout();
    }
    return throwError(() => error);
  }

  refreshToken(token:string){
    return this.http.post(environment.apiUser + 'refresh-token', {token: token}, {withCredentials: true})
  }

}
