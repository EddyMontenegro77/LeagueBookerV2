import { Component, inject, OnInit } from '@angular/core';
import { GoogleAuthService } from '../../services/google-auth.service';
import { LoginService } from '../../services/login.service';
import * as texts from '../../constants/EN/loginEnTexts.json'
import { LogInForm } from '../../models/login/login.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';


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

  constructor(private loginService:LoginService, private router:Router, private readonly googleAuthService: GoogleAuthService) {}

  ngOnInit() {
  }

  logIn(){

    // Pasar validaciones
    if(this.validateData())
    {
      // solicitud HTTP para enviar los datos
      const logInData  = new LogInForm(this.email, this.password)
      console.log(logInData)

      this.loginService.logIn(logInData).pipe(
        catchError(error => {
          console.error('Login failed', error);
          alert('Error de inicio de sesión. Inténtalo de nuevo.');
          return of(null); // Return an observable with a default value to handle errors
        })
      ).subscribe({
        next: response => {
          if (response) {
            console.log('Login successful', response.token);
            localStorage.setItem('token',response.token)
            this.router.navigate(['/home']);
          }
        },
        error: () => {
          console.error('Unexpected error occurred');
        }
      });

    }
    else
    {
      // Form invalido
      console.log('Form invalido')
    }
  }

  validateData(){

    if (!this.email || !this.password) {
      alert('Todos los campos son obligatorios.');
      return false;
    }

    if (!this.EMAIL_REGEX.test(this.email)) {
      alert('Email no es válido.');
      return false;
    }

    return true
  }


  loginWithGoogle() {
    console.log('Initiating Google login...');
    this.googleAuthService.initLogin();
  }

  logout() {
    this.googleAuthService.logOut();
  }
}
