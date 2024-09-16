import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import * as texts from '../../constants/EN/tournamentsEnTexts.json'

@Component({
  selector: 'app-tournaments',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './tournaments.component.html',
  styleUrl: './tournaments.component.scss'
})
export class TournamentsComponent {
  texts = texts;
}

