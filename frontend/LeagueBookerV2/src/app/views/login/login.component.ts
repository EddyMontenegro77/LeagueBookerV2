import { Component, inject, OnInit } from '@angular/core';
import { GoogleAuthService } from '../../services/google-auth.service';
import * as texts from '../../constants/EN/loginEnTexts.json'
import { LogInForm } from '../../models/login.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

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

  constructor(private readonly googleAuthService: GoogleAuthService) {}

  ngOnInit() {
  }

  logIn(){

    // Pasar validaciones
    if(this.validateData())
    {
      // solicitud HTTP para enviar los datos
      const logInData  = new LogInForm(this.email, this.password)
      console.log(logInData)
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
