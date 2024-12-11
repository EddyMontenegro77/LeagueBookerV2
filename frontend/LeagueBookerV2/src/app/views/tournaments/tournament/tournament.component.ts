import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as texts from '../../../constants/EN/tournamentEnTexts.json';
import { TournamentService } from '../../../services/tournament.service';
import { apiEnvironment } from '../../../environments/apiEnvironment';
import { TeamService } from '../../../services/team.service';
import { TournamentInvitationForm } from '../../../models/tournaments/tem-invitation.model';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-tournament',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './tournament.component.html',
  styleUrls: ['./tournament.component.scss'],
})
export class TournamentComponent {
  texts = texts;
  notFound: boolean = false;
  tournament: any = {};
  tournament_teams : any[] = []
  teamName: string = '';
  refereeName: string = '';
  searchResults: any[] = [];
  refereeResults: any[] = [];
  id: string = '';
  isOwner : boolean = false
  ownerId : number = 0;
  hasCreatedMatches: boolean = false;

  constructor(private route: ActivatedRoute, private tournamentsService: TournamentService,private teamService:TeamService, private router: Router,private authService: AuthService) {}

  ngOnInit() {

    const token = localStorage.getItem('token') || ''

    this.ownerId = this.authService.decodeToken( token ).id
    // GET ID FROM URL
    this.route.paramMap.subscribe((params) => {
      this.id = params.get('id') || ''; // ID tournament
      console.log(this.id);
      // Get tournament info
      this.tournamentsService.getTournamentById(this.id).subscribe(
        (response: any) => {
          console.log(response);
          this.tournament = response.tournament;
          this.tournament.logo_url = `${apiEnvironment.apiUrl}/images/tournament/${response.tournament.logo_url}`;
          if(this.ownerId === response.tournament.owner_id){
            this.isOwner = true
          }

          if(this.tournament.type === 'league'){
            this.tournamentsService.getCalendarTournament(Number(this.id)).subscribe((data:any)=>{
              if(data.matches.length>0){
                this.hasCreatedMatches = true
              } 
            })
          }else if (this.tournament.type === 'elimination'){
            //TODO
          }
        },
        (error) => {
          console.error(error);
        }
      );


      this.getTeams()
    });



  }

  getTeams(){
    this.tournamentsService.getAllTeamsofTournaments(this.id).subscribe(
      (response: any) => {
        this.tournament_teams = response.invitationTournament
      })
  }

  searchTeam() {
    if (this.teamName) {
      const searchTerm = this.teamName.toLowerCase();
      console.log(this.tournament.category)
      this.teamService.searchTeamsCategory(searchTerm,this.tournament.category).subscribe((response:any)=>{
        console.log(response.teams)
        this.searchResults = response.teams

      })

    } else {
      this.searchResults = [];
    }
    console.log('Searching for team:', this.teamName);


  }

  addNews(){
    this.router.navigate(['create/news']);
  }

  inviteReferee(refereeId: number) {
    console.log('Inviting referee:', refereeId);

  }

  searchReferee() {
    console.log('Searching for referee:', this.refereeName);

  }

  addTeam(teamId: number) {
    console.log('Adding team:', teamId);
    this.route.params.subscribe(params => {
      const id = params['id'];
      const invitation = new TournamentInvitationForm(Number(id),teamId)

      this.tournamentsService.makeTournamentTeamInvitation(invitation).subscribe((response:any)=>{
        alert(response.status)
        this.getTeams()
      }, (error) =>{
        const msgError = error.error
        alert(msgError.error);
        console.error(error.error)
      })

    });
  }
  goToMatches(category:String){
    console.log(category)
    if(category === 'elimination'){
      this.router.navigateByUrl(`/bracket/${this.id}`)
    }
    else if(category === 'league'){
      this.router.navigateByUrl(`calendarTournament/${this.id}`)
    }
  }
  createMatches(category:String){
    const acceptedTeams = this.tournament_teams.filter(team => team.status === "accepted");
    console.log(acceptedTeams)

    const names = acceptedTeams.map(team => team.name);


    const confirmation = confirm(
      `The matches will be created for the following teams:\n\n${names.join('\n')}\n\n Once confirmed, this action cannot be undone. Are you sure you want to proceed?`
  );

  if (confirmation) {
    if(category === 'elimination'){
      alert("Se tiene que crear Eliminacion")
      const idTeams = acceptedTeams.map(team => team.id);
      const data = {
        idTeams,
        tournament_id : this.id,
      }

      this.tournamentsService.createEliminationMatches(data).subscribe((data:any)=>{
        alert(data.status)
      })

    }
    else if(category === 'league'){

      const idTeams = acceptedTeams.map(team => team.id);

      const data = {
        idTeams,
        isDoubleRound: false,
        tournament_id : this.id,
      }

   
      this.tournamentsService.createLeagueMatches(data).subscribe((data:any)=>{
        alert(data.status)
      }, err=>{
        console.error(err)
      })

      
    }

  } else {
      alert("Action canceled. No matches were created.");
  }

  }
}
