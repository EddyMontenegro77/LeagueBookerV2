import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import * as texts from '../../../../constants/EN/createStageEnTexts.json'
import { TournamentService } from '../../../../services/tournament.service';
import { stageForm } from '../../../../models/tournaments/stages/stage.model';

@Component({
  selector: 'app-create-stage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-stage.component.html',
  styleUrls: ['./create-stage.component.scss']
})
export class CreateStageComponent implements OnInit {
  tournamentId: string = '';
  stageName: string = '';
  texts = texts;

  constructor(private route: ActivatedRoute, private tournamentService:TournamentService, private router: Router) {}

  ngOnInit(): void {
    this.tournamentId = this.route.snapshot.paramMap.get('id') || '';
    console.log('Tournament ID:', this.tournamentId);
  }

  createStage() {
    const stageData = new stageForm(parseInt(this.tournamentId), this.stageName)
    console.log(stageData)
    this.tournamentService.createStage(stageData).subscribe(
      (response: any) => {
        // Asigna los datos a la variable 'tournaments'
        alert(response.status)
        this.router.navigate([`/tournament/${this.tournamentId}`]);
        },(error) => {
        console.error('Error fetching tournaments', error);
      }
    )
  }
}
