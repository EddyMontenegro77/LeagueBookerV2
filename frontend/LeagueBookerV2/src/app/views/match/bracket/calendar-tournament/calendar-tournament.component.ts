import { Component } from '@angular/core';
import * as texts from '../../../../constants/EN/bracketEnTexts.json'
import { ActivatedRoute, Router } from '@angular/router';
import { NgFor } from '@angular/common';
import { TournamentService } from '../../../../services/tournament.service';

@Component({
  selector: 'app-calendar-tournament',
  standalone: true,
  imports: [NgFor],
  templateUrl: './calendar-tournament.component.html',
  styleUrl: './calendar-tournament.component.scss'
})
export class CalendarTournamentComponent {
  constructor(private route:ActivatedRoute, private router:Router, private tournamentService: TournamentService) {  }
  texts = texts;

  matches :any[] = [] ;
   /* { round: 'Jornada 1', match: 'Team A vs Team B', link: '/match/1' },
    { round: 'Jornada 1', match: 'Team C vs Team D', link: '/match/1' },
    { round: 'Jornada 2', match: 'Winner of Match 1 vs Winner of Match 2', link: '/match/1' },
    { round: 'Jornada 2', match: 'Loser of Match 1 vs Loser of Match 2', link: '/match/1' }*/
 

  navigateToMatch(link: string) {
    this.router.navigate([link]);
  }

  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id')

    this.tournamentService.getCalendarTournament(Number(id)).subscribe((data:any)=>{
      console.log(data.matches)


      
      this.matches = data.matches
      console.log(this.matches)

      this.matches.forEach(match =>{
        match.link =  `/leaguematch/${match.id_league}`
      })

    })

  }
}
