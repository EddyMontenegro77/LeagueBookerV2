import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import texts from '../../../constants/EN/createMatchEnTexts.json';
import { MatchForm } from '../../../models/matchs/match.model';
import { NgFor } from '@angular/common';
import { TeamService } from '../../../services/team.service';

@Component({
  selector: 'app-create-friendly',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './create-friendly.component.html',
  styleUrl: './create-friendly.component.scss'
})
export class CreateFriendlyComponent {
  constructor(private teamService: TeamService) { }

  texts = texts

  matchDate: string = "";
  matchTime: string = "";
  teamOne: string = "";
  teamTwo: string = "";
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

    const newMatch = new MatchForm(this.selectedTournament, parseInt(this.stageId), this.teamOne, this.teamTwo, this.matchDate, this.matchTime, this.matchLocation);
    console.log(newMatch);

  }
  onTeamSelected(selectIndex: number, teamId: number): void {
    //this.selectedTeams[selectIndex] = teamId; // Guarda el ID del equipo seleccionado en el índice correspondiente
    console.log(this.selectedTeams); // Muestra los equipos seleccionados
  }
}
