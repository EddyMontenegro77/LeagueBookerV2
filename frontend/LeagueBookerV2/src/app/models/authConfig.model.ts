import { AuthConfig } from 'angular-oauth2-oidc';

export const authCodeFlowConfig: AuthConfig = {
  issuer: 'https://accounts.google.com', // Proveedor de autenticación (Google)
  strictDiscoveryDocumentValidation: false,
  redirectUri: window.location.origin + "/login", // Redirección autorizada
  responseType: 'code',
  clientId: '667556761714-jaahurv7gbgu1imvr76o0935khm5v0g5.apps.googleusercontent.com',
  scope: 'openid profile email',
  showDebugInformation: true,
};
