import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import * as texts from '../../constants/EN/calendarEnTexts.json';
import { MatchsService } from '../../services/matchs.service';
import { apiEnvironment } from '../../environments/apiEnvironment';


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

  /*events: Event[] = [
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

  ];*/
  events : any[] = []

  constructor(private matchService: MatchsService) { }

  ngOnInit(): void {
    this.matchService.getAllFriendlyMatch().subscribe(
      (response:any)=>{
        console.log(response)

        this.events = response.friendlyMatches
        this.events.forEach(event => {
          event.matches.forEach((match:any) => {
              // Modificas los logos de los equipos
              match.t1logo = `${apiEnvironment.apiUrl}/images/team/${match.t1logo}`;
              match.t2logo = `${apiEnvironment.apiUrl}/images/team/${match.t2logo}`;
          });
      });
      

      },(error)=>{
        console.error(error)
      }
    )
  }

}
