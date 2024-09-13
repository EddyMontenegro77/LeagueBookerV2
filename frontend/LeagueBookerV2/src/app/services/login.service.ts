import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { LogInForm } from '../models/login/login.model';
import { Observable } from 'rxjs';
import { LoginResponse } from '../models/login/login-response.model';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private apiUrl = apiEnvironment.apiUrl

  constructor(private http:HttpClient) { }

  logIn(logInData: LogInForm): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, logInData);
  }
}
