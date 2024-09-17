import { Component } from '@angular/core';
import * as texts from '../../constants/EN/navbarEnTexts.json';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgIf } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, NgIf],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  texts = texts;
  isLoggedIn = false
  private authSubscription?: Subscription;

  constructor(private authService:AuthService) { }

  ngOnInit() {
    // Suscribirse al estado de autenticación
    this.authSubscription = this.authService.getAuthStatus().subscribe(
      (isAuthenticated: boolean) => {
        this.isLoggedIn = isAuthenticated;
      }
    );
  }

  ngOnDestroy() {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  logOut(){
    this.authService.logOut()
    this.isLoggedIn = false
  }
}
