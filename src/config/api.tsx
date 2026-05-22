export const baseUrl = 'https://studapi.teachmeskills.by'

// Auth
const authUsersEndpoint = '/auth/users/'
const authUsersActivateEndpoint = '/auth/users/activation/'
const authSignInEndpoint = '/auth/jwt/create/'
const authRefreshTokenEndpoint = '/auth/jwt/refresh/'
const authUsersMeEndpoint = '/auth/users/me/'


export const API = {
   authUsers: authUsersEndpoint,
  authUsersActivate: authUsersActivateEndpoint,
  authSignIn: authSignInEndpoint,
  authRefreshToken: authRefreshTokenEndpoint,
  authUsersMe: authUsersMeEndpoint,
}