import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import * as texts from '../../constants/EN/calendarEnTexts.json';

interface Match {
  id: string;
  teamOne: string;
  teamOneLogo: string;
  teamTwo: string;
  teamTwoLogo: string;
  time: string;
}

interface Event {
  date: string;
  matches: Match[];
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [RouterModule, NgFor],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss'
})
export class CalendarComponent {
  texts = texts;

  events: Event[] = [
    {
      date: '2024-09-20',
      matches: [
        {
          id: '1',
          teamOne: 'Equipo A',
          teamOneLogo: 'assets/logo-a.png',
          teamTwo: 'Equipo B',
          teamTwoLogo: 'assets/logo-b.png',
          time: '18:00'
        },
        {
          id: '2',
          teamOne: 'Equipo C',
          teamOneLogo: 'assets/logo-c.png',
          teamTwo: 'Equipo D',
          teamTwoLogo: 'assets/logo-d.png',
          time: '20:00'
        }
      ]
    },
    {
      date: '2024-09-21',
      matches: [
        {
          id: '1',
          teamOne: 'Equipo E',
          teamOneLogo: 'assets/logo-a.png',
          teamTwo: 'Equipo F',
          teamTwoLogo: 'assets/logo-b.png',
          time: '18:00'
        },
        {
          id: '2',
          teamOne: 'Equipo G',
          teamOneLogo: 'assets/logo-c.png',
          teamTwo: 'Equipo H',
          teamTwoLogo: 'assets/logo-d.png',
          time: '20:00'
        }
      ]
    },

  ];

  constructor() { }

  ngOnInit(): void {
  }

}
