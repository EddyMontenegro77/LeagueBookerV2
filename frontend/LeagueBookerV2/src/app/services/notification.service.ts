import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { InvitationRequestDTO } from '../models/players/updateInvitation.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = apiEnvironment.apiUrl
  constructor(private http:HttpClient) { }

  getInvitations(id:number){
    return this.http.get(`${this.apiUrl}/teaminvitation/player/${id}`)
  }

  acceptInvitation(id:number,playerid:number,data:InvitationRequestDTO){
    return this.http.put(`${this.apiUrl}/teaminvitation/edit/${playerid}/${id}`,data)
  }

  getInvisTournaments(id:number){
    return this.http.get(`${this.apiUrl}/tournamentinvitation/owner/${id}`)
  }
}
