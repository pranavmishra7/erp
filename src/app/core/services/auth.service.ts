import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { of, delay, tap } from 'rxjs';

export interface User {
  id: string;
  username: string;
  role: 'Administrator' | 'Manager' | 'User';
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<User | null>(null);

  constructor(private router: Router) {
    const saved = localStorage.getItem('erp_auth');
    if (saved) this.currentUser.set(JSON.parse(saved));
  }

  login(username: string, pass: string) {
    // Mock simulation
    let role: 'Administrator' | 'Manager' | 'User' = 'User';
    if (username === 'admin') role = 'Administrator';
    if (username === 'mgr') role = 'Manager';

    const user: User = { id: 'u1', username, role, name: username.toUpperCase() };
    
    return of(user).pipe(
      delay(800),
      tap(u => {
        this.currentUser.set(u);
        localStorage.setItem('erp_auth', JSON.stringify(u));
      })
    );
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('erp_auth');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.currentUser();
  }

  hasRole(roles: string[]): boolean {
    const user = this.currentUser();
    return !!user && roles.includes(user.role);
  }
}
