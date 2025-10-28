import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, map, tap } from 'rxjs/operators';
import { TokenStorageService } from './token-storage';

export interface LoginRequest {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  email: string;
  roles: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private dummyUser = {
    username: 'akipkorir210@gmail.com',
    password: 'Alex@123',
    email: 'akipkorir210@gmail.com',
    roles: ['ROLE_ADMIN']
  };

  constructor(
    private http: HttpClient,
    private tokenStorage: TokenStorageService
  ) {}

  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    // Simulate API call delay
    return of(loginRequest).pipe(
      delay(1000),
      map(request => {
        // Check against dummy credentials
        if (request.username === this.dummyUser.username && request.password === this.dummyUser.password) {
          // Generate mock JWT token
          const mockToken = this.generateMockToken();
          return {
            token: mockToken,
            type: 'Bearer',
            username: this.dummyUser.username,
            email: this.dummyUser.email,
            roles: this.dummyUser.roles
          };
        } else {
          throw new Error('Invalid credentials');
        }
      }),
      tap(response => {
        // Store token and user info
        this.tokenStorage.saveToken(response.token, loginRequest.rememberMe);
        this.tokenStorage.saveUser({
          username: response.username,
          email: response.email,
          roles: response.roles
        }, loginRequest.rememberMe);
      })
    );
  }

  logout(): void {
    this.tokenStorage.signOut();
  }

  private generateMockToken(): string {
    // Generate a mock JWT token (this is just for demo)
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
      sub: this.dummyUser.username,
      email: this.dummyUser.email,
      roles: this.dummyUser.roles,
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24 hours
      iat: Math.floor(Date.now() / 1000)
    }));
    const signature = 'mock-signature-for-demo-purposes';
    
    return `${header}.${payload}.${signature}`;
  }

  // For future real backend integration
  /*
  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/login', loginRequest).pipe(
      tap(response => {
        this.tokenStorage.saveToken(response.token, loginRequest.rememberMe);
        this.tokenStorage.saveUser({
          username: response.username,
          email: response.email,
          roles: response.roles
        }, loginRequest.rememberMe);
      })
    );
  }
  */
}