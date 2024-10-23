import { Component } from '@angular/core';
import * as texts from '../../constants/EN/navbarEnTexts.json';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgFor, NgIf } from '@angular/common';
import { Subscription } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, NgIf, NgFor],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  texts = texts;
  isLoggedIn = false;
  private authSubscription?: Subscription;
  notifications: { id: number, message: string, link: string, isInvitation: boolean}[] = [
    { id: 1, message: 'Invitation to tournament 14', link: '/tournament/14', isInvitation: true},
    { id: 2, message: 'News', link: '/news', isInvitation: false}
  ];

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    // Suscribirse al estado de autenticación
    this.authSubscription = this.authService.getAuthStatus().subscribe(
      (isAuthenticated: boolean) => {
        this.isLoggedIn = isAuthenticated;
      }
    );
  }

  goToProfile() {
    const token = this.authService.getToken();
    if (token) {
      const decodedToken: any = jwtDecode(token);
      const userId = decodedToken.userId;
      this.router.navigate([`/profile/${userId}`]);
    } else {
      console.log('User is not logged in or token is null');
    }
  }

  logOut() {
    this.authService.logOut();
    this.isLoggedIn = false;
  }

  // Métodos para aceptar o rechazar notificaciones
  acceptNotification(notificationId: number) {
    console.log(`Notification ${notificationId} accepted`);
    // Lógica adicional para manejar la aceptación
  }

  declineNotification(notificationId: number) {
    console.log(`Notification ${notificationId} declined`);
    // Lógica adicional para manejar el rechazo
  }
}
