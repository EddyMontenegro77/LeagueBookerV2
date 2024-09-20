import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import * as texts from '../../../constants/EN/tournamentEnTexts.json'
import { TournamentService } from '../../../services/tournament.service';
import { apiEnvironment } from '../../../environments/apiEnvironment';


@Component({
  selector: 'app-tournament',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './tournament.component.html',
  styleUrl: './tournament.component.scss'
})
export class TournamentComponent {
  texts = texts
  notFound:boolean = false
  tournament: any = {};
  teamName: string = '';
  searchResults: any[] = [];
  id:string = ""

  constructor(private route:ActivatedRoute, private tournamentsService:TournamentService) {  }

  ngOnInit(){
    // GET ID FROM URL
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id') || ''; // ID tournament
      console.log(this.id);
      // Get tournament info
      this.tournamentsService.getTournamentById((this.id)).subscribe(
        (reposnse:any)=>{
          console.log(reposnse)
          this.tournament= reposnse.tournament
          this.tournament.logo_url = `${apiEnvironment.apiUrl}/images/tournament/${reposnse.tournament.logo_url}`
        },(error)=>{
          console.error(error)
        }
      )
    });
  }

  searchTeam() {
    console.log('Searching for team:', this.teamName);
    // Search teams
    this.tournamentsService.searchTeam(this.teamName) // Search teams
    if(this.searchResults.length == 0)
      this.notFound = true
    else{
      this.notFound = false
    }
  }

  addTeam(teamId: number) {
    console.log('Adding team:', teamId);
    this.tournamentsService.addTeam(teamId)
  }
}
