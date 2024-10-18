import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user/user.model';
import { jwtDecode } from "jwt-decode";
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { LogInForm } from '../models/login/login.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { LoginResponse } from '../models/login/login-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = apiEnvironment.apiUrl
  private tokenKey: string = 'token';
  private user?: User;

  private authStatus = new BehaviorSubject<boolean>(this.isAuthenticated());

  constructor(private http:HttpClient, private router: Router) { }

  logIn(logInData: LogInForm): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, logInData);
  }

  setSession(token: string): void {
    localStorage.setItem(this.tokenKey, token);
    this.user = this.decodeToken(token);
    this.authStatus.next(true);
  }

  decodeToken(token: string): User {
    const decodedToken: any = jwtDecode(token);

    return {
      id: decodedToken.userId,
      email: decodedToken.email,
      name: decodedToken.name,
      sex: decodedToken.sex,
      image: decodedToken.image,
      authProvider: decodedToken.auth_provider,
      verified: decodedToken.verified
    } as User;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logOut(): void {
    localStorage.removeItem(this.tokenKey);
    this.user = undefined;
    this.router.navigate(['/login']);
  }

  getUserInfo(): User | undefined {
    return this.user;
  }

  getAuthStatus(): Observable<boolean> {
    return this.authStatus.asObservable();
  }
}
