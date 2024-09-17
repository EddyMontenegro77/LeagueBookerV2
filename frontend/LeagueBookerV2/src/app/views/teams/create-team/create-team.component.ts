import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeamForm } from '../../../models/teams/team.model';
import * as texts from '../../../constants/EN/createTeamEnTexts.json';

@Component({
  selector: 'app-create-team',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-team.component.html',
  styleUrl: './create-team.component.scss'
})
export class CreateTeamComponent {
  texts = texts;

  teamName: string = ""
  teamCoach: string = ""
  teamLogo: File | null = null;
  teamCategory: string = ""
  fileName = ''

  createTeam() {
    // Make validations

    const newTeam = new TeamForm(this.teamName,this.teamCoach, this.teamCategory,this.teamLogo);
    console.log(newTeam);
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
