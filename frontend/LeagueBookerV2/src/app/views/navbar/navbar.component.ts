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
  isLoggedIn = false
  private authSubscription?: Subscription;
  notifications: {message:string }[] = []

  constructor(private authService:AuthService, private router:Router) { }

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

  logOut(){
    this.authService.logOut()
    this.isLoggedIn = false
  }
}
