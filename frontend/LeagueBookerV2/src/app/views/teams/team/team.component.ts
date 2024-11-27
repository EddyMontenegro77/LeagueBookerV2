import { Component } from '@angular/core';
import * as texts from '../../../constants/EN/teamEnTexts.json';
import { ActivatedRoute } from '@angular/router';
import { TeamService } from '../../../services/team.service';
import { CommonModule } from '@angular/common';
import { apiEnvironment } from '../../../environments/apiEnvironment';
import { FormsModule } from '@angular/forms';
import { TeamInvitationForm } from '../../../models/teams/tem-invitation.model';
import { AuthService } from '../../../services/auth.service';


@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss'],
})
export class TeamComponent {
  texts = texts;
  team: any = {};
  currentCompetitions: any[] = [];
  allCompetitions: any[] = [];
  playerSearch: string = '';
  coachSearch: string = '';
  searchResults: any[] = [];
  coachResults: any[] = [];
  isTeamOwner: boolean= false;
  teamOwnerId : number=0;
  dummyPlayers = [
    { id: 1, name: 'Lionel Messi' },
    { id: 2, name: 'Cristiano Ronaldo' },
    { id: 3, name: 'Neymar Jr' },
    { id: 4, name: 'Kylian Mbappé' },
    { id: 5, name: 'Kevin De Bruyne' },
  ];
  dummyCoaches = [
    { id: 1, name: 'Pep Guardiola' },
    { id: 2, name: 'Jürgen Klopp' },
    { id: 3, name: 'Zinedine Zidane' },
    { id: 4, name: 'Carlo Ancelotti' },
    { id: 5, name: 'Thomas Tuchel' },
  ];

  constructor(private route: ActivatedRoute, private teamService: TeamService, private authService: AuthService) {}

  ngOnInit(): void {

    const token = localStorage.getItem('token') || ''

    this.teamOwnerId = this.authService.decodeToken( token ).id



    const id = this.route.snapshot.paramMap.get('id') || '';

    this.teamService.getTeamById(id).subscribe(
      (data: any) => {
        console.log(data.team)
        this.team = data.team;
        this.team.logo_url = `${apiEnvironment.apiUrl}/images/team/${data.team.logo_url}`;
        if(this.teamOwnerId === data.team.owner_id){
          this.isTeamOwner = true
        }
      },
      (error) => {
        console.log(error);
      }
    );

    this.currentCompetitions = [
      { name: 'Premier League', startDate: '2024-08-01' },
      { name: 'La Liga', startDate: '2024-09-10' },
    ];

    this.getPlayers()

    this.allCompetitions = [
      { name: 'Champions League', startDate: '2023-09-14' },
      { name: 'Europa League', startDate: '2023-09-15' },
      { name: 'World Cup', startDate: '2024-06-14' },
      // Add more competitions as needed
    ];
  }

  searchPlayers(): void {
    if (this.playerSearch) {
      const searchTerm = this.playerSearch.toLowerCase();
      this.teamService.searchPlayers(searchTerm,this.team.category).subscribe((response:any)=>{
        console.log(response.players)
        this.searchResults = response.players

      })

    } else {
      this.searchResults = [];
    }
  }

  searchCoaches(): void {
    if (this.coachSearch) {
      const coachSearch = this.coachSearch.toLowerCase();
      this.teamService.searchCoaches(coachSearch).subscribe((response:any)=>{
        console.log(response.coaches)
        this.coachResults = response.coaches

      })

    } else {
      this.searchResults = [];
    }
  }

  invitePlayer(playerId: number): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      const invitation = new TeamInvitationForm(playerId,Number(id))

      this.teamService.makeTeamPlayerInvitation(invitation).subscribe((response:any)=>{
        alert(response.status)
        this.getPlayers()
      }, (error) =>{
        const msgError = error.error
        alert(msgError.error);
        console.error(error.error)
      })


    });
    console.log(`Inviting player with ID: ${playerId}`);

  }

  getPlayers(){
    this.route.params.subscribe(params =>{
      const id = params['id'];
      this.teamService.getPlayersforTeam(id).subscribe((response:any)=>{
        this.team.players = response.invitationTeam
        console.log(response)
      })
    })

  }

  inviteCoach(coachId: number): void {
    console.log(`Inviting coach with ID: ${coachId}`);

  }
}
