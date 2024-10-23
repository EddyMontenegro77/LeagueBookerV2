import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import * as texts from '../../../constants/EN/tournamentEnTexts.json';
import { TournamentService } from '../../../services/tournament.service';
import { apiEnvironment } from '../../../environments/apiEnvironment';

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
  teamName: string = '';
  refereeName: string = '';
  searchResults: any[] = [];
  refereeResults: any[] = [];
  id: string = '';

  constructor(private route: ActivatedRoute, private tournamentsService: TournamentService) {}

  ngOnInit() {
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
        },
        (error) => {
          console.error(error);
        }
      );
    });
  }

  searchTeam() {
    console.log('Searching for team:', this.teamName);

    
  }

  inviteReferee(refereeId: number) {
    console.log('Inviting referee:', refereeId);

  }

  searchReferee() {
    console.log('Searching for referee:', this.refereeName);

  }

  addTeam(teamId: number) {
    console.log('Adding team:', teamId);
    this.tournamentsService.addTeam(teamId);
  }
}
