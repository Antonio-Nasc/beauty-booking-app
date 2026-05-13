import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { User, UserRole } from '../models/user.model';

const STORAGE_KEY = 'beauty-booking-user';
const DEFAULT_USER: User = {
  id: 'user-admin',
  name: 'Camila Rocha',
  email: 'camila@beautybooking.app',
  role: 'admin'
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSubject = new BehaviorSubject<User>(this.loadUser());

  readonly currentUser$ = this.userSubject.asObservable();
  readonly isAuthenticated$ = this.currentUser$.pipe(map((user) => Boolean(user?.id)));

  get currentUser(): User {
    return this.userSubject.value;
  }

  login(user: Omit<User, 'id'> & Partial<Pick<User, 'id'>>): void {
    const session: User = {
      id: user.id ?? crypto.randomUUID(),
      name: user.name,
      email: user.email,
      role: user.role
    };

    this.persist(session);
    this.userSubject.next(session);
  }

  logout(): void {
    this.persist(DEFAULT_USER);
    this.userSubject.next(DEFAULT_USER);
  }

  hasRole(role: UserRole): boolean {
    return this.userSubject.value.role === role;
  }

  private loadUser(): User {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return DEFAULT_USER;
    }

    try {
      return { ...DEFAULT_USER, ...JSON.parse(stored) } as User;
    } catch {
      return DEFAULT_USER;
    }
  }

  private persist(user: User): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}
