import { Component, inject, OnInit } from '@angular/core';
import { GoogleAuthService } from '../../services/google-auth.service';
import * as texts from '../../constants/EN/loginEnTexts.json'
import { LogInForm } from '../../models/login/login.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent{
  texts = texts;
  email: string = ''
  password: string = ''
  private readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  constructor(private router:Router, private authService:AuthService, private readonly googleAuthService: GoogleAuthService) {}

  ngOnInit() {
  }

  logIn() {
    if (this.validateData()) {
      const logInData = new LogInForm(this.email, this.password);
      this.authService.logIn(logInData).pipe(
        catchError(error => {
          console.error('Login failed', error);
          alert('Error de inicio de sesión. Inténtalo de nuevo.');
          return of(null);
        })
      ).subscribe({
        next: response => {
          if (response) {
            console.log('Login successful', response.token);
            this.authService.setSession(response.token);
            this.router.navigate(['/home']);
          }
        },
        error: () => {
          console.error('Unexpected error occurred');
        }
      });
    } else {
      console.log('Form invalido');
    }
  }

  validateData() {
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.email || !this.password) {
      alert('Todos los campos son obligatorios.');
      return false;
    }
    if (!EMAIL_REGEX.test(this.email)) {
      alert('Email no es válido.');
      return false;
    }
    return true;
  }

  loginWithGoogle() {
    console.log('Initiating Google login...');
    this.googleAuthService.initLogin();
    console.log(this.googleAuthService.getAccessToken)
  }

  handleGoogleCallback() {
    const token = this.googleAuthService.getAccessToken();
    if (token) {
      // Handle the token as needed, for example, by sending it to your backend
      this.authService.setSession(token);
      this.router.navigate(['/home']);
    } else {
      console.error('No access token received');
    }
  }
}
