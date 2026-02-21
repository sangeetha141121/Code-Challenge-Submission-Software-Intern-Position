import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(this.load());
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(payload: { userId: string; password: string; role: string }): Observable<User> {
    return this.http.post<User>('/api/auth/login', payload).pipe(
      tap((u) => {
        this.save(u);
        this.userSubject.next(u);
      })
    );
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.userSubject.next(null);
  }

  get currentUser(): User | null {
    return this.userSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.currentUser;
  }

  private save(u: User) {
    localStorage.setItem('currentUser', JSON.stringify(u));
  }

  private load(): User | null {
    const v = localStorage.getItem('currentUser');
    return v ? JSON.parse(v) : null;
  }
}
