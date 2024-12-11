import { Injectable } from '@angular/core';
import { TournamentForm } from '../models/tournaments/tournament.model';
import { TournamentResponseForm } from '../models/tournaments/tournament-response.model';
import { HttpClient } from '@angular/common/http';
import { apiEnvironment } from '../environments/apiEnvironment';
import { map, Observable, switchMap } from 'rxjs';
import { UploadResponse } from '../models/uploads/uploads-response.model';
import { stageForm } from '../models/tournaments/stages/stage.model';
import { StageResponseForm } from '../models/tournaments/stages/stage-response.model';
import { stageEditForm } from '../models/tournaments/stages/stage-edit.model';
import { TeamInvitationForm } from '../models/teams/tem-invitation.model';
import { TournamentInvitationForm } from '../models/tournaments/tem-invitation.model';

@Injectable({
  providedIn: 'root'
})
export class TournamentService {
  private apiUrl = apiEnvironment.apiUrl

  constructor(private http:HttpClient) { }

  createTournament(tournamentData: TournamentForm): Observable<TournamentResponseForm> {
    const formData = new FormData();


    Object.keys(tournamentData).forEach(key => {
      const value = (tournamentData as any)[key];

      if (value instanceof File) {
        formData.append(key, value, value.name);
      } else {
        formData.append(key, value);
      }
    });


    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/single/tournament`, formData).pipe(
      switchMap((uploadResponse : UploadResponse) => {
        const fileName = uploadResponse.fileName;

        formData.append('logoUrl', fileName);

        return this.http.post<TournamentResponseForm>(`${this.apiUrl}/tournaments/create`, formData).pipe(
          map(( tournamentResponse : TournamentResponseForm  )=> {
            return tournamentResponse
          })
        );
      })
    );


  }

  getTournamentById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/tournaments/${id}`);
  }


  inviteTeam(data:TournamentInvitationForm){
    
  }

  editTournament(tournamentData: TournamentForm){

  }

  deleteTournament(id:number){

  }

  createStage(stageForm: stageForm){
    return this.http.post<stageForm>(`${this.apiUrl}/stage/create/`,stageForm)
  }

  editStage(stageForm: stageEditForm){

  }

  deleteStage(id:number){

  }

  getAllTournament(){
    return this.http.get(`${this.apiUrl}/tournaments/`)
  }

  searchTournaments(tournamentName:string){
    return this.http.get(`${this.apiUrl}/tournaments/search/${tournamentName}`)
  }

  getAllTeamsofTournaments(id:string){
    return this.http.get(`${this.apiUrl}/tournamentinvitation/tournament/${id}`)
  }

  makeTournamentTeamInvitation(invitation:TournamentInvitationForm){
    return this.http.post(`${this.apiUrl}/tournamentinvitation/create`,invitation)
  }

  getCalendarTournament(id:number){
    return this.http.get(`${this.apiUrl}/league/${id}`)
  }

  createLeagueMatches(data:any){
    return this.http.post(`${this.apiUrl}/league/create`,data)
  }

  getCalendarTournamentElimination(id:number){
    return this.http.get(`${this.apiUrl}/elimination/matches/${id}`)
  }

  createEliminationMatches(data:any){
    return this.http.post(`${this.apiUrl}/elimination/createMatches`,data)
  }


}
