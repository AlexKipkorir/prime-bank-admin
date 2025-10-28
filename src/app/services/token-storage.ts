import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  private readonly TOKEN_KEY = 'auth-token';
  private readonly USER_KEY = 'auth-user';

  constructor() {}

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  signOut(): void {
    if (this.isBrowser()) {
      window.sessionStorage.clear();
      window.localStorage.clear();
    }
  }

  public saveToken(token: string, rememberMe: boolean = false): void {
    if (!this.isBrowser()) return;

    if (rememberMe) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.setItem(this.TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(this.TOKEN_KEY);
      sessionStorage.setItem(this.TOKEN_KEY, token);
    }
  }

  public getToken(): string | null {
    if (!this.isBrowser()) return null;
    return (
      localStorage.getItem(this.TOKEN_KEY) ||
      sessionStorage.getItem(this.TOKEN_KEY)
    );
  }

  public saveUser(user: any, rememberMe: boolean = false): void {
    if (!this.isBrowser()) return;

    const data = JSON.stringify(user);

    if (rememberMe) {
      localStorage.removeItem(this.USER_KEY);
      localStorage.setItem(this.USER_KEY, data);
    } else {
      sessionStorage.removeItem(this.USER_KEY);
      sessionStorage.setItem(this.USER_KEY, data);
    }
  }

  public getUser(): any {
    if (!this.isBrowser()) return null;

    const user =
      localStorage.getItem(this.USER_KEY) ||
      sessionStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  public isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
