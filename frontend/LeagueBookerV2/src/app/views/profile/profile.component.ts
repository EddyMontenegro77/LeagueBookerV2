import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { UsersService } from '../../services/users.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserProfile } from '../../models/user/userprofile.model';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { apiEnvironment } from '../../environments/apiEnvironment';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  user: UserProfile = new UserProfile('','','','');
  errorMessage: string | null = null;

  constructor(private usersService: UsersService, private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.usersService  
      .getUserById(id)
      .pipe(
        catchError((error) => {
          console.error('Error fetching user data', error);
          this.errorMessage = 'Error al cargar los datos del usuario.'; // Manejar error
          return of(null); // Devuelve null en caso de error
        })
      )
      .subscribe((data:any) => {

        this.user = data.user  // Ajusta según el formato de tu respuesta
        this.user.image = `${apiEnvironment.apiUrl}/images/perfil/${data.user.image}`  
      });
  }
}
