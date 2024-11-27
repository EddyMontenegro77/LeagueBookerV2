import { Component } from '@angular/core';
import * as texts from '../../constants/EN/matchEnTexts.json';
import { ActivatedRoute, Router } from '@angular/router';
import { MatchsService } from '../../services/matchs.service';
import { DragndropComponent } from '../dragndrop/dragndrop.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-match',
  standalone: true,
  imports: [DragndropComponent, NgIf],
  templateUrl: './match.component.html',
  styleUrls: ['./match.component.scss']
})
export class MatchComponent {
  texts = texts;
  teamArrangement = false;
  match: any = {};
  players: any = {};
  isDragEnabled: boolean = true;

  // Lista inicial de jugadores (cambia según home o away)
  HomePlayers = [
    { id: 1, name: 'Marc-André ter Stegen', number: 1, position: { x: null, y: null } },
    { id: 2, name: 'Jules Koundé', number: 23, position: { x: null, y: null } },
    // Otros jugadores...
  ];
  AwayPlayers = [
    { id: 1, name: 'Musiala', number: 10, position: { x: null, y: null } },
    { id: 2, name: 'Haaland', number: 9, position: { x: null, y: null } },
    // Otros jugadores...
  ];

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.matchService.getMatchById(id).subscribe((data: any) => {
      this.match = data.friendlyMatch;
      //this.HomePlayers = this.match.homePlayers; // Carga los jugadores iniciales
      //this.AwayPlayers = this.match.awayPlayers;
      this.players = this.HomePlayers
    });
  }

  toggleTeamArrangement() {
    this.teamArrangement = !this.teamArrangement;

    // Cambiar jugadores según el equipo seleccionado
    this.players = !this.teamArrangement ? this.AwayPlayers : this.HomePlayers;
  }

  startStream() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.router.navigateByUrl(`/broadcast/${id}`);
  }

  viewStream() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.router.navigateByUrl(`/stream/${id}`);
  }

  // Manejar cambios emitidos por el Drag and Drop
  onPlayersChange(updatedPlayers: any[]) {
    this.players = updatedPlayers;
    console.log('Updated players:', this.players);
  }

  toggleDrop(): void {
    this.isDragEnabled = !this.isDragEnabled;
  }
}
