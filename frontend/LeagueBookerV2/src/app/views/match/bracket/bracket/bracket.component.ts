import { Component, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as texts from '../../../../constants/EN/bracketEnTexts.json'
import { NgFor } from '@angular/common';
import { TournamentService } from '../../../../services/tournament.service';

declare var $: any;

@Component({
  selector: 'app-bracket',
  standalone: true,
  imports: [NgFor],
  templateUrl: './bracket.component.html',
  styleUrl: './bracket.component.scss'
})
export class BracketComponent {
  constructor(private route:ActivatedRoute, private router:Router, private tournamentService: TournamentService) {  }
  texts = texts
  teams:any[] = []

  bracketData = {
    teams: [
      ["Hola", "Adios"],
      ["Team C", "Team D"],
      ["Hola", "Adios"],
      ["Team C", "Team D"],

    ],
    results: [

      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ]
  };

  resizeParameters = {
    teamWidth: 100,     // Ancho de los equipos
    scoreWidth: 100,    // Ancho de los puntajes
    matchMargin: 100,   // Margen entre partidos
    roundMargin: 100,   // Margen entre rondas
    init: this.bracketData // Datos de inicialización
  };

  matches:any[] = [
    /*{ round: 'Jornada 1', match: 'Team A vs Team B', link: '/match/1' },
    { round: 'Jornada 1', match: 'Team C vs Team D', link: '/match/1' },
    { round: 'Jornada 2', match: 'Winner of Match 1 vs Winner of Match 2', link: '/match/1' },
    { round: 'Jornada 2', match: 'Loser of Match 1 vs Loser of Match 2', link: '/match/1' }*/
  ];

  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id') || ''; // Tournament ID

    this.tournamentService.getCalendarTournamentElimination(Number(id)).subscribe((data:any)=>{
      console.log(data.matches)
      this.matches = data.matches
      this.matches.forEach((match:any) =>{
        match.link =  `/match/${match.id_league}`
      })
      const teams = this.matches.map(match => [match.nameHome.trim(), match.awayName.trim()]);
      const results = this.matches.map(match => [match.score_home, match.score_away]);
      this.bracketData.teams = teams
      this.bracketData.results = results
      this.ngAfterViewInit()

    })
  }

  ngAfterViewInit(): void {
    $(document).ready(() => {
      $('#bracket').bracket(this.resizeParameters);
    });
  }

  navigateToMatch(link: string) {
    this.router.navigate([link]);
  }
}
