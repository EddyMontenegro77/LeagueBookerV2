import { Injectable } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { authCodeFlowConfig } from '../models/authConfig.model';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GoogleAuthService {
  constructor(private readonly oAuthService: OAuthService, private httpClient:HttpClient) {
    this.configureOAuth();
  }

  private configureOAuth() {
    this.oAuthService.configure(authCodeFlowConfig);
    this.oAuthService.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (this.oAuthService.hasValidAccessToken()) {
        console.log('User is already logged in');
      } else {
        console.log('No valid token, starting authentication flow...');
      }
    }).catch(error => console.error('Error during OAuth flow:', error));
  }

  public initLogin() {
    console.log('Starting login flow...');
    this.oAuthService.initLoginFlow();
  }

  public logOut() {
    this.oAuthService.logOut();
  }

  public getAccessToken(): string | null {
    return this.oAuthService.getAccessToken();
  }

  public getIdToken(): string | null {
    return this.oAuthService.getIdToken();
  }
}
