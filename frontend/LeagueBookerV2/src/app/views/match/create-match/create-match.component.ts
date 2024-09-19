import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import texts from '../../../constants/EN/createMatchEnTexts.json';
import { MatchForm } from '../../../models/matchs/match.model';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-create-match',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './create-match.component.html',
  styleUrls: ['./create-match.component.scss']
})
export class CreateMatchComponent {
  texts = texts

  matchDate: string = "";
  matchTime: string = "";
  teamOne: string = "";
  teamTwo: string = "";
  matchLocation: string = "";
  selectedTournament: string = ""; // No tournament = single friendly match OR add friendly category
  stageId:string = ""

  tournaments = ['Tournament A']
  teams = ['Team A']
  stages = [{id:-1,name:"stage-1"}]


  createMatch() {
    // Validations

    const newMatch = new MatchForm(this.selectedTournament, parseInt(this.stageId), this.teamOne, this.teamTwo, this.matchDate, this.matchTime, this.matchLocation);
    console.log(newMatch);

  }
}
