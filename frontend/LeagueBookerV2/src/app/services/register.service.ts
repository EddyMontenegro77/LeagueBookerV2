import { Injectable } from '@angular/core';
import { RegisterForm } from '../models/register/register.model';
import { RegisterResponse } from '../models/register/register-response.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiEnvironment } from '../environments/apiEnvironment';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = apiEnvironment.apiUrl

  constructor(private http:HttpClient) { }

  signUp(registerData:RegisterForm): Observable<RegisterResponse>{
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, registerData)
  }
}
