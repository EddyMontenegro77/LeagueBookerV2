import { Injectable } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { authCodeFlowConfig } from '../models/authConfig.model';

@Injectable({
  providedIn: 'root'
})
export class GoogleAuthService {
  constructor(private readonly oAuthService: OAuthService) {
    this.configureOAuth();
  }

  private configureOAuth() {
    this.oAuthService.configure(authCodeFlowConfig);
    this.oAuthService.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (!this.oAuthService.hasValidAccessToken()) {
        console.log('No valid token, starting authentication flow...');
      } else {
        this.loadUserProfile();
      }
    }).catch(error => console.error('Error during OAuth flow:', error));
  }

  public initLogin() {
    console.log('Starting login flow...');
    this.oAuthService.initCodeFlow();
  }

  public logOut() {
    this.oAuthService.logOut();
  }

  private loadUserProfile() {
    this.oAuthService.loadUserProfile().then(userProfile => {
      console.log('User Profile:', userProfile);
    }).catch(error => console.error('Error loading user profile:', error));
  }
}
