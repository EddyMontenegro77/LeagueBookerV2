import { Component, numberAttribute, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserProfile } from '../../models/user/userprofile.model';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { apiEnvironment } from '../../environments/apiEnvironment';
import { FormsModule } from '@angular/forms';
import * as texts from '../../constants/EN/profileEnTexts.json'
import { PlayerDTO } from '../../models/players/createplayer.model';
import { PlayerService } from '../../services/player.service';
import { CoachDTO } from '../../models/coach/coach.model';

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
    start_Date: '',
    hierarchyLevel: '',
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
  positions: string[] = ['goalkeeper', 'defender', 'midfielder', 'forward'];
  hierarchy: string[] = ['head_coach', 'assistant_coach'];

  constructor(private usersService: UsersService, private route: ActivatedRoute, private playerService: PlayerService) {}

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
     /*   this.isPlayer = !!data.player;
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
        }*/
      });

      this.playerService.getPlayer(Number(id)).subscribe((response: any)=>{
        console.log(response.player)
        this.isPlayer= true
        this.player = response.player
      },(error) =>{
        this.isPlayer =false
        //console.error('Error fetching player data', error);
      })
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
    const id = this.route.snapshot.paramMap.get('id') || '';
    const createPlayerData = new PlayerDTO(Number(id),this.player.position, this.player.nickname,this.player.shirtNumber,this.player.birthdate,this.player.nationality)
    console.log(createPlayerData)

    this.playerService.createPlayer(createPlayerData).subscribe((response:any)=>{
      console.log(response)
    })
    this.isPlayer = true;

  }

  registerAsCoach() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    const coachData = new CoachDTO(Number(id),this.coach.startDate, this.coach.coachingStyle,this.coach.hierarchyLevel,this.coach.contactEmail,this.coach.contactPhone)
    console.log(coachData)
    this.isCoach = true;
  }

  registerAsReferee() {

    this.isReferee = true;
  }
}
