import { Component } from '@angular/core';
import * as texts from '../../constants/EN/matchEnTexts.json';
import { ActivatedRoute, Router } from '@angular/router';
import { MatchsService } from '../../services/matchs.service';
import { DragndropComponent } from '../dragndrop/dragndrop.component';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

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
  isDragEnabled: boolean = false;
  isCoachHome : boolean = false;
  isCoachAway: boolean = false;
  isOwnerHome: boolean = false;

  home_id: number = 0;
  away_id: number = 0;



  // Lista inicial de jugadores (cambia según home o away)
  HomePlayers = [
    //{ id: 1, name: 'Marc-André ter Stegen', number: 1, position: { x: null, y: null } },
    //{ id: 2, name: 'Jules Koundé', number: 23, position: { x: null, y: null } },
    // Otros jugadores...
  ];
  AwayPlayers = [
   // { id: 1, name: 'Musiala', number: 10, position: { x: null, y: null } },
    //{ id: 2, name: 'Haaland', number: 9, position: { x: null, y: null } },
    // Otros jugadores...
  ];

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchsService,
    private router: Router,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    
    const token = localStorage.getItem('token') || ''

    const id_logged = this.authService.decodeToken( token ).id

    const id = this.route.snapshot.paramMap.get('id') || '';
    this.matchService.getMatchById(id).subscribe((data: any) => {
      console.log(data)
      this.match = data.friendlyMatch;
      if(id_logged === data.friendlyMatch.owner_id){
        this.isOwnerHome = true
      }

      this.home_id = data.friendlyMatch.home_team_id
      this.away_id = data.friendlyMatch.away_team_id

      console.log(data.friendlyMatch.CoachHome)
      console.log(this.teamArrangement)
      if(id_logged === data.friendlyMatch.CoachHome){
        this.isCoachHome = true
        this.isDragEnabled = true
        
      }
      if(id_logged === data.friendlyMatch.CoachAway){
        this.isCoachAway = true
        this.isDragEnabled = true
      }


      this.matchService.getPlayersByTeamID(Number(this.home_id)).subscribe((data:any)=>{
      console.log(data)



      this.HomePlayers = data.players.map((player:any) => ({
        id: player.id,
        name: `${player.name} " ${player.nickname} "`,
        number: player.shirt_number,
        position: { x: player.position_x, y: player.position_y }
      }));

      this.toggleTeamArrangement()
      })

      this.matchService.getPlayersByTeamID(Number(this.away_id)).subscribe((data:any)=>{

      this.AwayPlayers = data.players.map((player:any) => ({
        id: player.id,
        name: `${player.name} " ${player.nickname} "`,
        number: player.shirt_number,
        position: { x: player.position_x, y: player.position_y }
      }));

      })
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
  onPlayersChange(updatedPlayers: any[], teamArrangement:boolean) {
    console.log(teamArrangement) // Si es True es el equipo local, si es False es el equipo visitante
    const id_team = teamArrangement ? this.home_id : this.away_id;
    console.log(id_team)

    const updatePlayers = updatedPlayers.map(player => ({ ...player, team_id: id_team }));

    this.players = updatedPlayers;
    console.log('Updated players:', this.players);

    this.matchService.updatePosition(updatePlayers).subscribe((res:any)=>{
      console.log(res)
    })

    
    
  }

  toggleDrop(): void {
    this.isDragEnabled = !this.isDragEnabled;
  }
}
