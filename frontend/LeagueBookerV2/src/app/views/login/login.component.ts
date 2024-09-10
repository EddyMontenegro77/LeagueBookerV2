import { Component, inject, OnInit } from '@angular/core';
import { GoogleAuthService } from '../../services/google-auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent{
  constructor(private readonly googleAuthService: GoogleAuthService) {}

  ngOnInit() {
  }

  loginWithGoogle() {
    console.log('Initiating Google login...');
    this.googleAuthService.initLogin();
  }

  logout() {
    this.googleAuthService.logOut();
  }
}
