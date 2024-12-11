import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { FriendlyMatchForm } from '../models/matchs/friendly.model';
import { MatchForm } from '../models/matchs/match.model';

@Injectable({
  providedIn: 'root'
})
export class LeagueMatchesService {
  private apiUrl = apiEnvironment.apiUrl

  constructor(private http:HttpClient) { }



  getMatchById(id: string) {
    return this.http.get(`${this.apiUrl}/league/match/${id}`);
  }

  editMatch(matchData: MatchForm){

  }

  deleteMatch(id:number){

  }

  getPlayersByTeamID(id:number){
    return this.http.get(`${this.apiUrl}/league/players/${id}`)
  }
  updatePosition(data:any){
    return this.http.put(`${this.apiUrl}/league/updateposition`,data)
  }

  getStats(id:number){
    return this.http.get(`${this.apiUrl}/league/stats/${id}`)
  }

  updateStats(data: any){
    return this.http.post(`${this.apiUrl}/league/createEvent`,data)
  }

  getEvents(id:number){
    return this.http.get(`${this.apiUrl}/league/events/${id}`)
  }

  
}
