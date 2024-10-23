import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserProfile } from '../../models/user/userprofile.model';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { apiEnvironment } from '../../environments/apiEnvironment';
import { FormsModule } from '@angular/forms';
import * as texts from '../../constants/EN/profileEnTexts.json'

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  texts = texts
  user: UserProfile = new UserProfile('', '', '', '');
  errorMessage: string | null = null;
  isEditing: boolean = false;
  selectedImageFile: File | null = null;

  player: any = {
    teams: [],
    position: '',
    nickname: '',
    shirtNumber: 0,
    goalsScored: 0,
    assists: 0,
    yellowCards: 0,
    redCards: 0,
    birthdate: '',
    nationality: '',
    matchesPlayed: 0,
    minutesPlayed: 0
  };

  coach: any = {
    startDate: '',
    coachingStyle: '',
    contactEmail: '',
    contactPhone: ''
  };

  referee: any = {
    licenseNumber: '',
    startDate: '',
    matchesOfficiated: 0,
    refereeCategory: '',
    contactEmail: '',
    contactPhone: ''
  };

  // Variables de estado para formularios
  isPlayer: boolean = false;
  isCoach: boolean = false;
  isReferee: boolean = false;

  countries: string[] = ['USA', 'Argentina', 'Brazil', 'Germany', 'Spain', 'France', 'Other']; // Opciones de nacionalidad

  constructor(private usersService: UsersService, private route: ActivatedRoute) {}

  ngOnInit() {
    // También traer nacionalidades de algún lado
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.usersService
      .getUserById(id)
      .pipe(
        catchError((error) => {
          console.error('Error fetching user data', error);
          this.errorMessage = 'Error al cargar los datos del usuario.';
          return of(null);
        })
      )
      .subscribe((data: any) => {
        this.user = data.user;
        this.user.image = `${apiEnvironment.apiUrl}/images/perfil/${data.user.image}`;
        // Traer información para player, coach o referee si ya están registrados
        this.isPlayer = !!data.player;
        this.isCoach = !!data.coach;
        this.isReferee = !!data.referee;
        if (this.isPlayer) {
          this.player = data.player;
        }
        if (this.isCoach) {
          this.coach = data.coach;
        }
        if (this.isReferee) {
          this.referee = data.referee;
        }
      });
  }

  onImageSelected(event: any) {
    this.selectedImageFile = event.target.files[0];
  }

  saveProfile() {
    if (this.selectedImageFile) {

    }

    // Traer los datos otra vez y hacer un update.
  }

  cancelEdit() {
    this.isEditing = false;
    this.ngOnInit();
  }

  registerAsPlayer() {

    this.isPlayer = true;
  }

  registerAsCoach() {

    this.isCoach = true;
  }

  registerAsReferee() {

    this.isReferee = true;
  }
}
