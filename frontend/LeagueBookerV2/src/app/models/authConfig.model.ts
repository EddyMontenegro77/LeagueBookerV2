import { AuthConfig } from 'angular-oauth2-oidc';

export const authCodeFlowConfig: AuthConfig = {
  issuer:'https://accounts.google.com',// Auth provider (google)
  strictDiscoveryDocumentValidation: false,
  redirectUri: "http://localhost:4200/home", // Redirect to Application
  responseType: 'code',
  clientId:'667556761714-jaahurv7gbgu1imvr76o0935khm5v0g5.apps.googleusercontent.com',
  scope: 'openid profile email',
  showDebugInformation: true,
};
