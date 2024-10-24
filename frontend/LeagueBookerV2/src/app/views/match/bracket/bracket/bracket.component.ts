import { Component, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as texts from '../../../../constants/EN/bracketEnTexts.json'
import { NgFor } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-bracket',
  standalone: true,
  imports: [NgFor],
  templateUrl: './bracket.component.html',
  styleUrl: './bracket.component.scss'
})
export class BracketComponent {
  constructor(private route:ActivatedRoute, private router:Router) {  }
  texts = texts

  bracketData = {
    teams: [
      ["Team A", "Team B"],
      ["Team C", "Team D"],
      ["Team E", "Team F"],
      ["Team G", "Team H"],
    ],
    results: [
      [         // Firts phase
        [1, 2], // Team A vs Team B
        [3, 4],  // Team C vs Team D
        [2, 1],
        [1, 2]
      ],
      [         // second phase
        [5, 6],
        [3, 2]
      ],
      [
        [2, 1], //Final
        [3, 2]  // 3rd and 4th place
      ]
    ]
  };

  resizeParameters = {
    teamWidth: 100,     // Ancho de los equipos
    scoreWidth: 100,    // Ancho de los puntajes
    matchMargin: 100,   // Margen entre partidos
    roundMargin: 100,   // Margen entre rondas
    init: this.bracketData // Datos de inicialización
  };

  matches = [
    { round: 'Jornada 1', match: 'Team A vs Team B', link: '/match/1' },
    { round: 'Jornada 1', match: 'Team C vs Team D', link: '/match/1' },
    { round: 'Jornada 2', match: 'Winner of Match 1 vs Winner of Match 2', link: '/match/1' },
    { round: 'Jornada 2', match: 'Loser of Match 1 vs Loser of Match 2', link: '/match/1' }
  ];

  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id') || ''; // Tournament ID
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
