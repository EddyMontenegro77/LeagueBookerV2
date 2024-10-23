import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeamForm } from '../../../models/teams/team.model';
import * as texts from '../../../constants/EN/createTeamEnTexts.json';
import { AuthService } from '../../../services/auth.service';
import { TeamService } from '../../../services/team.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-team',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-team.component.html',
  styleUrl: './edit-team.component.scss'
})
export class EditTeamComponent {
  constructor(private authService: AuthService,private teamService: TeamService,
              private router: Router, private route:ActivatedRoute) { }

  texts = texts;

  teamName: string = ""
  teamAcronym : string =""
  teamCoach: number = 0
  teamLogo: File | null = null;
  teamCategory: string = ""
  fileName = ''
  teamOwner : number = 0
  ngOnInit(){

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      console.log(id);

    });

    // Get current user for setting tournamentOwner
    const token = localStorage.getItem('token') || ''

    this.teamOwner = this.authService.decodeToken( token ).id
    console.log(this.teamOwner)

  }


  editTeam() {
    // Make validations
   /* const edittedTeam = new TeamForm(this.teamName,this.teamAcronym,this.teamCoach, this.teamCategory,this.teamLogo,this.teamOwner);
    console.log(edittedTeam);
    this.teamService.editTeam(edittedTeam)
*/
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
