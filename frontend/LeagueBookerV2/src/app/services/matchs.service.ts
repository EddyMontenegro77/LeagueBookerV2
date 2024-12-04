import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { map, switchMap } from 'rxjs';
import { MatchForm } from '../models/matchs/match.model';
import { FriendlyMatchForm } from '../models/matchs/friendly.model';

@Injectable({
  providedIn: 'root'
})
export class MatchsService { //Friendly
  private apiUrl = apiEnvironment.apiUrl

  constructor(private http:HttpClient) { }

  getAllFriendlyMatch(){
    return this.http.get(`${this.apiUrl}/friendlymatch`)
  }

  getMatchById(id: string) {
    return this.http.get(`${this.apiUrl}/friendlymatch/${id}`);
  }

  createFriendlyMatch(matchData: FriendlyMatchForm){
    return this.http.post(`${this.apiUrl}/friendlymatch/create`,matchData)
  }

  editMatch(matchData: MatchForm){

  }

  deleteMatch(id:number){

  }
  getPlayersByTeamID(id:number){
    return this.http.get(`${this.apiUrl}/friendlymatch/players/${id}`)
  }
  updatePosition(data:any){
    return this.http.put(`${this.apiUrl}/friendlymatch/updateposition`,data)
  }

  getStats(id:number){
    return this.http.get(`${this.apiUrl}/friendlymatch/stats/${id}`)
  }

  updateStats(data: any){
    return this.http.post(`${this.apiUrl}/friendlymatch/createEvent`,data)
  }

  getEvents(id:number){
    return this.http.get(`${this.apiUrl}/friendlymatch/events/${id}`)
  }
}
