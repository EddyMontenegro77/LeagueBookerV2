import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { Referee } from '../models/referee/referee.model';

@Injectable({
  providedIn: 'root'
})
export class RefereeService {
  private apiUrl = apiEnvironment.apiUrl
  constructor(private http:HttpClient) { }

  createReferee(createplayer: Referee){
    return this.http.post(`${this.apiUrl}/referees/create`,createplayer)
  }

  getReferee(id:number){
    return this.http.get(`${this.apiUrl}/referees/${id}`)
  }
}
