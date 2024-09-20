import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import texts from '../../../constants/EN/createMatchEnTexts.json';
import { MatchForm } from '../../../models/matchs/match.model';
import { NgFor } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-match',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './edit-match.component.html',
  styleUrl: './edit-match.component.scss'
})
export class EditMatchComponent {
  constructor(private route:ActivatedRoute) {

  }

  ngOnInit(){
    this.route.paramMap.subscribe(params => {
      const id = params.get('id'); // ID match
      console.log(id);

    });

    // Bring info of match from id

    // Bring stages for select
  }

  texts = texts

  matchDate: string = "";
  matchTime: string = "";
  teamOne: string = "";
  teamTwo: string = "";
  matchLocation: string = "";
  selectedTournament: string = ""; // No tournament = single friendly match OR add friendly category
  stageId: string = ""

  tournaments = ['Tournament A']
  teams = ['Team A']
  stages = [{id:-1,name:"stage-1"}]


  editMatch() {
    // Validations

    const edittedMatch = new MatchForm(this.selectedTournament, parseFloat(this.stageId), this.teamOne, this.teamTwo, this.matchDate, this.matchTime, this.matchLocation);
    console.log(edittedMatch);

  }
}
