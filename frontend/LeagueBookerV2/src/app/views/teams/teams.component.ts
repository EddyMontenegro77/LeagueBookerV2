import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import * as texts from '../../constants/EN/teamsEnTexts.json'

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.scss'
})
export class TeamsComponent {
  texts = texts;

}
