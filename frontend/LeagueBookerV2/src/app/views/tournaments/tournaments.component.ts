import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import * as texts from '../../constants/EN/tournamentsEnTexts.json'
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { TournamentService } from '../../services/tournament.service';
import { apiEnvironment } from '../../environments/apiEnvironment';


@Component({
  selector: 'app-tournaments',
  standalone: true,
  imports: [RouterModule, FormsModule, NgFor],
  templateUrl: './tournaments.component.html',
  styleUrl: './tournaments.component.scss'
})
export class TournamentsComponent {
  texts = texts;

  searchValue = "";

  /*tournaments = [
    { id: 1, name: 'Champions League', logo: 'https://via.placeholder.com/150' },
    { id: 2, name: 'World Cup', logo: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Europa League', logo: 'https://via.placeholder.com/150' },
    { id: 4, name: 'FA Cup', logo: 'https://via.placeholder.com/150' },
    { id: 5, name: 'La Liga', logo: 'https://via.placeholder.com/150' },
    { id: 6, name: 'Serie A', logo: 'https://via.placeholder.com/150' },  ];*/
    tournaments: any[] = [];

  filteredTournaments = this.tournaments;
  currentPage = 1;
  itemsPerPage = 5;

  constructor(private router: Router , private tournamentService: TournamentService) {}

  ngOnInit() {
   // this.updatePagination();
    this.tournamentService.getAllTournament().subscribe(
      (response: any) => {
        // Asigna los datos a la variable 'tournaments'
        this.tournaments = response.tournaments;
        this.tournaments.forEach(tournament => {
          tournament.logo_url = `${apiEnvironment.apiUrl}/images/tournament/${tournament.logo_url}`
        });
        console.log(this.tournaments); // Para verificar que estás recibiendo los datos
        this.filteredTournaments = this.tournaments
        },(error) => {
        console.error('Error fetching tournaments', error);
      }
      
    )
  }

  updatePagination() {

  }

  search() {
    console.log(this.searchValue)
    if(this.searchValue){
      this.tournamentService.searchTournaments(this.searchValue).subscribe((response:any)=>{
        console.log(response)
  
        this.filteredTournaments = response.tournaments;
        this.filteredTournaments.forEach(tournament => {
          tournament.logo_url = `${apiEnvironment.apiUrl}/images/tournament/${tournament.logo_url}`
        });
        console.log(this.tournaments); // Para verificar que estás recibiendo los datos
        this.tournaments = this.filteredTournaments
      },(error) => {
        console.error('Error fetching tournaments', error);
      }
    )
    }else{
      this.ngOnInit()
      console.log(this.tournaments)
      
    }
  }

  onPageChange(page: number) {
    if (page > 0 && page <= this.totalPages().length) {
      this.currentPage = page;
    }
  }

  goToTournament(id: number) {
    this.router.navigate([`/tournament/${id}`]);
  }

  totalPages(): number[] {
    return Array.from({ length: Math.ceil(this.tournaments.length / this.itemsPerPage) }, (_, i) => i + 1);
  }
}

