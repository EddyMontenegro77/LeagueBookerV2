import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { PlayerDTO } from '../models/players/createplayer.model';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {

  private apiUrl = apiEnvironment.apiUrl
  constructor(private http:HttpClient) { }

  createPlayer(createplayer: PlayerDTO){
    return this.http.post(`${this.apiUrl}/players/create`,createplayer)
  }

  getPlayer(id:number){
    return this.http.get(`${this.apiUrl}/players/${id}`)
  }
}
