/**
=========================================================
* @description User Can Logins With This Endpoint
* @tags User Login    
* @name auth-login
* @request POST:/auth/login
* @secure
=========================================================
*/

export interface IPayloadLogin {
  username: string;
  password: string;
}

export interface IRespLogin {
  token: string;
  username: string;
}
