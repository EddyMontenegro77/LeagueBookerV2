import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import * as texts from '../../constants/EN/teamsEnTexts.json';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { TeamService } from '../../services/team.service';
import { apiEnvironment } from '../../environments/apiEnvironment';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [RouterModule, FormsModule, NgFor],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.scss'
})
export class TeamsComponent {
  texts = texts;

  searchValue = "";

  /*teams = [
    { id: 1, name: 'Team A', logo: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Team B', logo: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Team C', logo: 'https://via.placeholder.com/150' },
    { id: 4, name: 'Team D', logo: 'https://via.placeholder.com/150' },
    { id: 5, name: 'Team E', logo: 'https://via.placeholder.com/150' },
    { id: 6, name: 'Team F', logo: 'https://via.placeholder.com/150' },
  ];*/
  teams: any[] = [];
  filteredTeams = this.teams;
  currentPage = 1;
  itemsPerPage = 5;

  constructor(private router: Router,private  teamService:TeamService) {}

  ngOnInit() {
    this.updatePagination();

    this.teamService.getAllTeams().subscribe(
      (response: any) => {
        console.log(response)
        // Asigna los datos a la variable 'tournaments'
        this.teams = response.teams;
        this.teams.forEach(team => {
          team.logo_url = `${apiEnvironment.apiUrl}/images/team/${team.logo_url}`
        });
       
        this.filteredTeams = this.teams
        },(error) => {
        console.error('Error fetching tournaments', error);
      }
      
    )
  }

  updatePagination() {
    this.filteredTeams = this.teams.slice((this.currentPage - 1) * this.itemsPerPage, this.currentPage * this.itemsPerPage);
  }

  search() {
    console.log(this.searchValue)
    if(this.searchValue){
      this.teamService.searchTeams(this.searchValue).subscribe((response:any)=>{
        console.log(response)
  
        this.filteredTeams = response.teams;
        this.filteredTeams.forEach(team => {
          team.logo_url = `${apiEnvironment.apiUrl}/images/team/${team.logo_url}`
        });
        console.log(this.teams); // Para verificar que estás recibiendo los datos
        this.teams = this.filteredTeams
      },(error) => {
        console.error('Error fetching tournaments', error);
      }
    )
    }else{
      this.ngOnInit()
      console.log(this.teams)
      
    }
  }

  onPageChange(page: number) {
    if (page > 0 && page <= this.totalPages().length) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  goToTeam(id: number) {
    this.router.navigate([`/team/${id}`]);
  }

  totalPages(): number[] {
    return Array.from({ length: Math.ceil(this.teams.length / this.itemsPerPage) }, (_, i) => i + 1);
  };

}
