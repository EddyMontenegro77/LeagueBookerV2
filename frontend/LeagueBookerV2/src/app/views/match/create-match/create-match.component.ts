import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import texts from '../../../constants/EN/createMatchEnTexts.json';
import { MatchForm } from '../../../models/matchs/match.model';
import { NgFor } from '@angular/common';
import { TeamService } from '../../../services/team.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-create-match',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './create-match.component.html',
  styleUrls: ['./create-match.component.scss']
})
export class CreateMatchComponent {

  constructor(private teamService: TeamService, private route:ActivatedRoute) { }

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

    // GET ID FROM URL
    this.route.paramMap.subscribe(params => {
      const id = params.get('id'); // ID TOURNAMENT
      console.log(id);

    });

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
