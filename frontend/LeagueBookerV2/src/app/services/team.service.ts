import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { TeamForm } from '../models/teams/team.model';
import { UploadResponse } from '../models/uploads/uploads-response.model';
import { map, switchMap } from 'rxjs';
import { TeamResponseForm } from '../models/teams/team-response.model';
import { TeamInvitationForm } from '../models/teams/tem-invitation.model';

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private apiUrl = apiEnvironment.apiUrl


  constructor(private http:HttpClient) { }

  createTeam(teamData: TeamForm){
    const formData = new FormData();


    Object.keys(teamData).forEach(key => {
      const value = (teamData as any)[key];

      if (value instanceof File) {
        formData.append(key, value, value.name);
      } else {
        formData.append(key, value);
      }
    });


    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/single/team`, formData).pipe(
      switchMap((uploadResponse : UploadResponse) => {
        const fileName = uploadResponse.fileName;

        formData.append('logoUrl', fileName);

        return this.http.post<TeamResponseForm>(`${this.apiUrl}/teams/create`, formData).pipe(
          map(( tournamentResponse : TeamResponseForm  )=> {
            return tournamentResponse
          })
        );
      })
    );



  }

  getTeamById(id: string) {
    return this.http.get(`${this.apiUrl}/teams/${id}`);
  }

  editTeam(teamData: TeamForm){

  }

  deleteTeam(id:number){

  }


  getAllTeams(){
    return this.http.get(`${this.apiUrl}/teams/`)
  }

  searchTeams(tournamentName:string){
    return this.http.get(`${this.apiUrl}/teams/search/${tournamentName}`)
  }
  searchTeamsCategory(tournamentName:string,category:['male','female','mixed']){
    return this.http.get(`${this.apiUrl}/teams/search/${tournamentName}/${category}`)
  }

  searchPlayers(playerName:string,category:['male','female','mixed']){
    return this.http.get(`${this.apiUrl}/players/search/${playerName}/${category}`)
  }
  searchCoaches(coachName:string){
    return this.http.get(`${this.apiUrl}/coaches/search/${coachName}`)
  }
  makeTeamPlayerInvitation(invitation:TeamInvitationForm){
    return this.http.post(`${this.apiUrl}/teaminvitation/create`,invitation)
  }
  getPlayersforTeam(id:number){
    return this.http.get(`${this.apiUrl}/teaminvitation/team/${id}`)
  }
}
