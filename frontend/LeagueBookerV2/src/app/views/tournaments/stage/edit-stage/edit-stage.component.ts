import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import * as texts from '../../../../constants/EN/createStageEnTexts.json'
import { TournamentService } from '../../../../services/tournament.service';
import { stageForm } from '../../../../models/tournaments/stages/stage.model';
import { stageEditForm } from '../../../../models/tournaments/stages/stage-edit.model';

@Component({
  selector: 'app-edit-stage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-stage.component.html',
  styleUrls: ['./edit-stage.component.scss']
})
export class EditStageComponent implements OnInit {
  stageId: string = '';
  stageName: string = '';
  texts = texts;

  constructor(private route: ActivatedRoute, private tournamentService:TournamentService) {}

  ngOnInit(): void {
    this.stageId = this.route.snapshot.paramMap.get('id') || '';
    console.log('Stage ID:', this.stageId);
  }

  editStage() {
    console.log('Editing stage:', this.stageId);
    console.log('New Stage Name:', this.stageName);
    const stageData = new stageEditForm(parseInt(this.stageId), this.stageName)
    console.log(stageData)
    this.tournamentService.editStage(stageData)
  }

  deleteStage() {
    console.log('Deleting stage:', this.stageId);
    this.tournamentService.deleteStage(parseInt(this.stageId))
  }
}
