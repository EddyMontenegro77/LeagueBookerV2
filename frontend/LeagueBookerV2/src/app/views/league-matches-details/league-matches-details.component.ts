import { Component } from '@angular/core';
import * as texts from '../../constants/EN/matchEnTexts.json';
import { ActivatedRoute, Router } from '@angular/router';
import { MatchsService } from '../../services/matchs.service';
import { DragndropComponent } from '../dragndrop/dragndrop.component';
import { CommonModule, NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import * as bootstrap from 'bootstrap';
import { LeagueMatchesService } from '../../services/league-matches.service';

@Component({
  selector: 'app-match',
  standalone: true,
  imports: [DragndropComponent, NgIf,CommonModule,ReactiveFormsModule],
  templateUrl: './league-matches-details.component.html',
  styleUrls: ['./league-matches-details.component.scss']
})
export class MatchLeagueComponent {
  constructor(
    private route: ActivatedRoute,
    private leagueMatchService: LeagueMatchesService,
    private router: Router,
    private authService: AuthService,
    private fb: FormBuilder,
  ) {}
  texts = texts;
  teamArrangement = false;
  match: any = {};
  players: any = {};
  allPlayers: any[] = []
  isDragEnabled: boolean = false;
  isCoachHome : boolean = false;
  isCoachAway: boolean = false;
  isOwnerHome: boolean = false;

  isReferee: boolean = false;
  isCreator: boolean = false;

  home_id: number = 0;
  away_id: number = 0;

  homeStats: any = {}
  awayStats: any = {}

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

  eventForm!: FormGroup 

  teams : any []=[]
  eventTypes = ['goal', 'yellow card', 'red card', 'free kick', 'corner', 'foul', 'offside'];

  eventsOfMatch : any[]= [
    /*{ id: 1, match_id: 13, team_id: 15, player_id: 28, event_type: 'goal', minute: 5 },
    { id: 2, match_id: 13, team_id: 14, player_id: 23, event_type: 'goal', minute: 6 },*/
    // Otros eventos...
  ];




  ngOnInit(): void {
    
    const token = localStorage.getItem('token') || ''

    const id_logged = this.authService.decodeToken( token ).id

    const id = this.route.snapshot.paramMap.get('id') || '';
    this.leagueMatchService.getMatchById(id).subscribe((data: any) => {
      console.log(data)
      this.match = data.friendlyMatch;
      if(id_logged === data.friendlyMatch.owner_id){
        this.isOwnerHome = true
      }

      this.home_id = data.friendlyMatch.home_team_id
      this.away_id = data.friendlyMatch.away_team_id

      this.teams.push({"id": this.home_id, "name":data.friendlyMatch.HomeName}, 
                      {"id": this.away_id, "name":data.friendlyMatch.AwayName})

      if(id_logged === data.friendlyMatch.CoachHome){
        this.isCoachHome = true
        this.isDragEnabled = true
        
      }
      if(id_logged === data.friendlyMatch.CoachAway){
        this.isCoachAway = true
        this.isDragEnabled = true
      }


      this.leagueMatchService.getPlayersByTeamID(Number(this.home_id)).subscribe((data:any)=>{
      console.log(data)



      this.HomePlayers = data.players.map((player:any) => ({
        id: player.id,
        name: `${player.name} " ${player.nickname} "`,
        number: player.shirt_number,
        position: { x: player.position_x, y: player.position_y }
      }));
      this.allPlayers.push(...this.HomePlayers);

      this.toggleTeamArrangement()
      }) 

      this.leagueMatchService.getPlayersByTeamID(Number(this.away_id)).subscribe((data:any)=>{

      this.AwayPlayers = data.players.map((player:any) => ({
        id: player.id,
        name: `${player.name} " ${player.nickname} "`,
        number: player.shirt_number,
        position: { x: player.position_x, y: player.position_y }
      }));
      this.allPlayers.push(...this.AwayPlayers);

      })
      //this.HomePlayers = this.match.homePlayers; // Carga los jugadores iniciales
      //this.AwayPlayers = this.match.awayPlayers;


      console.log(this.allPlayers, "hola")


      //STATS

      this.leagueMatchService.getStats(Number(id)).subscribe((data:any)=>{
        this.awayStats=data.statsOfMatch.awayStats
        this.homeStats = data.statsOfMatch.homeStats
      })

      if(data.friendlyMatch.referee_id === id_logged){
        this.isReferee = true
      }
      if(data.friendlyMatch.creator === id_logged){
        this.isCreator = true
      }
    });

    this.eventForm = this.fb.group({
      teamId: [null, Validators.required],  // El equipo debe ser seleccionado
      playerId: [null, Validators.required],  // El jugador debe ser seleccionado
      eventType: [null, Validators.required],  // El tipo de evento debe ser seleccionado
      minute: [null, [Validators.required, Validators.min(1), Validators.max(120)]]  // Validación de minuto (1 a 90)
    });

    this.leagueMatchService.getEvents(Number(id)).subscribe((data:any)=>{
      this.eventsOfMatch = data.eventsOfMatch
    } , (err:any)=>{
      console.log(err)
    })



  }

  openModal() {
    const modalElement = document.getElementById('statsModal');
    const modal = new bootstrap.Modal(modalElement!);
    modal.show();
  }

  submitEvent() {

    console.log(this.eventForm!.value)

    if (this.eventForm!.valid) {
      const id = this.route.snapshot.paramMap.get('id') || '';
      const eventData = { ...this.eventForm.value, matchId: id }; 
      console.log('Event Data:', eventData);
      this.eventForm
      this.leagueMatchService.updateStats(eventData).subscribe((data:any)=>{
        console.log(data)

        const modalElement = document.getElementById('statsModal');
        if (modalElement) {
          const modalInstance = bootstrap.Modal.getInstance(modalElement); // Obtén la instancia existente
          if (modalInstance) {
            modalInstance.hide(); // Cierra el modal
          }
        }
        
      }, err=>{
        console.log(err)
      })
    } else {
      console.log('Invalid form');
    }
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

    this.leagueMatchService.updatePosition(updatePlayers).subscribe((res:any)=>{
      console.log(res)
    })

    
    
  }

  toggleDrop(): void {
    this.isDragEnabled = !this.isDragEnabled;
  }
}
