// Expo resolves the platform-specific .native/.web implementation at runtime.
// This barrel gives TypeScript a stable import target for the auth screen.
export { GoogleSignInButton, GoogleAuthError } from './GoogleSignInButton.native';