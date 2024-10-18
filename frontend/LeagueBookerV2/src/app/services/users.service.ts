import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { UserProfile } from '../models/user/userprofile.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private apiUrl = apiEnvironment.apiUrl;

  constructor(private http: HttpClient) {}

  getUserById(id: string): Observable<{ user: UserProfile }> {
    return this.http.get<{ user: UserProfile }>(`${this.apiUrl}/users/${id}`);
  }
}
