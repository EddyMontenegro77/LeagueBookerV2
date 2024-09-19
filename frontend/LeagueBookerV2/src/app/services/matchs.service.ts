import { Injectable } from '@angular/core';
import { apiEnvironment } from '../environments/apiEnvironment';
import { HttpClient } from '@angular/common/http';
import { map, switchMap } from 'rxjs';
import { MatchForm } from '../models/matchs/match.model';

@Injectable({
  providedIn: 'root'
})
export class MatchsService {
  private apiUrl = apiEnvironment.apiUrl

  constructor(private http:HttpClient) { }

  createMatch(matchData: MatchForm){

  }

  editMatch(matchData: MatchForm){

  }

  deleteMatch(id:number){

  }
}
