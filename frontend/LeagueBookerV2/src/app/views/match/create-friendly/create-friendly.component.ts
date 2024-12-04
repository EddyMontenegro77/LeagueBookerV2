import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import texts from '../../../constants/EN/createMatchEnTexts.json';
import { MatchForm } from '../../../models/matchs/match.model';
import { NgFor } from '@angular/common';
import { TeamService } from '../../../services/team.service';
import { MatchsService } from '../../../services/matchs.service';
import { Router } from '@angular/router';
import { FriendlyMatchForm } from '../../../models/matchs/friendly.model';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-create-friendly',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './create-friendly.component.html',
  styleUrl: './create-friendly.component.scss'
})
export class CreateFriendlyComponent {
  constructor(private teamService: TeamService, private friendlyMatchService : MatchsService,private router :Router, private authService: AuthService) { }

  texts = texts

  matchDate: string = "";
  matchTime: string = "";
  teamOne: string = "";
  teamTwo: string = "";
  teamOneId: string = '';
  teamTwoId: string = '';
  matchLocation: string = "";
  selectedTournament: string = ""; // No tournament = single friendly match OR add friendly category
  stageId:string = ""

  tournaments = ['Tournament A']
  teams :any[] =[];
  selectedTeams = {};
  stages = [{id:-1,name:"stage-1"}]

  ngOnInit(){

    this.teamService.getAllTeams().subscribe(
      (response: any) =>{
        this.teams = response.teams
        console.log(this.teams)
      }, (err)=>{
        console.error(err)
      }
    )
  }

  createMatch() {
    // Validations
    const token = localStorage.getItem('token') || ''

    const idcreador = this.authService.decodeToken( token ).id

    const newMatch = new FriendlyMatchForm(this.teamOneId, this.teamTwoId, this.matchDate, this.matchTime, this.matchLocation,idcreador);
    console.log(newMatch);

    this.friendlyMatchService.createFriendlyMatch(newMatch).subscribe(
      (response: any) => {
        // Asigna los datos a la variable 'tournaments'
        alert(response.status)
        this.router.navigate([`/calendar`]);
        },(error) => {
        console.error('Error fetching tournaments', error);
      }

  )


  }
  onTeamSelected(selectIndex: number, teamId: number): void {
    //this.selectedTeams[selectIndex] = teamId; // Guarda el ID del equipo seleccionado en el índice correspondiente
    console.log(this.selectedTeams); // Muestra los equipos seleccionados
  }

  /**
   * Convierte el nombre del equipo seleccionado al ID correspondiente.
   */
  onTeamChange(teamField: 'teamOne' | 'teamTwo', teamName: string) {
    const selectedTeam = this.teams.find((team) => team.name === teamName);
    if (teamField == 'teamOne') {
      this.teamOneId = selectedTeam ? selectedTeam.id : '';
    } else if (teamField == 'teamTwo') {
      this.teamTwoId = selectedTeam ? selectedTeam.id : '';
    }
    console.log(`${teamField} ID:`, teamField == 'teamOne' ? this.teamOneId : this.teamTwoId);
  }

}
