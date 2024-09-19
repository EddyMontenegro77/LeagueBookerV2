import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as texts from '../../../constants/EN/createTournamentEnTexts.json';
import { TournamentForm } from '../../../models/tournaments/tournament.model';
import { AuthService } from '../../../services/auth.service';
import { TournamentService } from '../../../services/tournament.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-tournament',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-tournament.component.html',
  styleUrl: './create-tournament.component.scss'
})
export class CreateTournamentComponent {

  constructor(public authServices: AuthService, private tournamentService: TournamentService,private router:Router){}
  texts = texts;

  tournamentName: string = ""
  tournamentType: string = ""
  tournamentDate: string = ""
  tournamentLocation: string = ""
  tournamentCategory: string = ""
  tournamentOwner: number = 0 // The logged user

  tournamentLogo: File | null = null;
  fileName = ''

  ngOnInit(){
    // Get current user for setting tournamentOwner
    const token = localStorage.getItem('token') || ''
    

    this.tournamentOwner = this.authServices.decodeToken( token ).id
    console.log(this.tournamentOwner)
    
  }

  createTournament() {
    const newTournament = new TournamentForm(this.tournamentName,this.tournamentOwner, this.tournamentType, this.tournamentCategory, this.tournamentDate, this.tournamentLocation, this.tournamentLogo)
    console.log(newTournament)

    this.tournamentService.createTournament(newTournament).subscribe({
      next: response => {
        if (response) {
          //console.log('Created', response.status);
          alert(response.status)
          this.router.navigate(['/tournaments']);
        }
      },
      error: (error) => {

        console.error(error.error);
      }
    }

    )

  }


  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (allowedTypes.includes(file.type)) {
        this.fileName = file.name;
        this.tournamentLogo = file; // Asignar el archivo a la propiedad
        console.log('Archivo seleccionado:', file);
      } else {
        alert('Solo se permiten imágenes.');
        input.value = ''; // Restablecer el input de archivo
      }
    }
  }

}
