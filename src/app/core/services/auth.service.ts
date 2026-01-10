import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, tap } from 'rxjs';

export interface User {
  username: string;
  role: 'ADMIN' | 'MANAGER' | 'USER';
  displayName: string;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly AUTH_KEY = 'erp_auth_user';
  currentUser = signal<User | null>(this.getStoredUser());

  constructor(private router: Router) {}

  login(username: string, password: string): Observable<User> {
    // Mock authentication logic
    let role: 'ADMIN' | 'MANAGER' | 'USER' = 'USER';
    if (username === 'admin') role = 'ADMIN';
    if (username === 'mgr') role = 'MANAGER';

    const mockUser: User = {
      username,
      role,
      displayName: username.charAt(0).toUpperCase() + username.slice(1),
      token: 'mock-jwt-token-' + Math.random().toString(36).substring(7)
    };

    return of(mockUser).pipe(
      delay(800),
      tap(user => {
        localStorage.setItem(this.AUTH_KEY, JSON.stringify(user));
        this.currentUser.set(user);
      })
    );
  }

  logout() {
    localStorage.removeItem(this.AUTH_KEY);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  private getStoredUser(): User | null {
    const data = localStorage.getItem(this.AUTH_KEY);
    return data ? JSON.parse(data) : null;
  }

  isAuthenticated(): boolean {
    return !!this.currentUser();
  }
}
