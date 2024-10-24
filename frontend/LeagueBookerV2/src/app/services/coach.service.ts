import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { CoachDTO } from '../models/coach/coach.model';

@Injectable({
  providedIn: 'root'
})
export class CoachService {
  private apiUrl = apiEnvironment.apiUrl
  constructor(private http:HttpClient) { }

  createCoach(createplayer: CoachDTO){
    return this.http.post(`${this.apiUrl}/coaches/create`,createplayer)
  }

  getCoach(id:number){
    return this.http.get(`${this.apiUrl}/coaches/${id}`)
  }
}
