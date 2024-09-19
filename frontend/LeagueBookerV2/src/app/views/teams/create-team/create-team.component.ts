import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeamForm } from '../../../models/teams/team.model';
import * as texts from '../../../constants/EN/createTeamEnTexts.json';
import { AuthService } from '../../../services/auth.service';
import { TeamService } from '../../../services/team.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-team',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-team.component.html',
  styleUrl: './create-team.component.scss'
})
export class CreateTeamComponent {
  constructor(private authService: AuthService,private teamService: TeamService,private router: Router){}

  texts = texts;

  teamName: string = ""
  teamAcronym : string =""
  teamCoach: number = 0
  teamLogo: File | null = null;
  teamCategory: string = ""
  fileName = ''
  teamOwner : number = 0
  ngOnInit(){
    // Get current user for setting tournamentOwner
    const token = localStorage.getItem('token') || ''
    
    this.teamOwner = this.authService.decodeToken( token ).id
    console.log(this.teamOwner)
    
  }


  createTeam() {
    // Make validations
    const newTeam = new TeamForm(this.teamName,this.teamAcronym,this.teamCoach, this.teamCategory,this.teamLogo,this.teamOwner);
    console.log(newTeam);
    this.teamService.createTeam(newTeam).subscribe({
      next: response => {
        if (response) {
          //console.log('Created', response.status);
          alert(response.status)
          this.router.navigate(['/teams']);
        }
      },
      error: (error) => {
        console.error(error.error);
      }
    })

  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (allowedTypes.includes(file.type)) {
        this.fileName = file.name;
        this.teamLogo = file; // Asignar el archivo a la propiedad
        console.log('Archivo seleccionado:', file);
      } else {
        alert('Solo se permiten imágenes.');
        input.value = ''; // Restablecer el input de archivo
      }
    }
  }

}
