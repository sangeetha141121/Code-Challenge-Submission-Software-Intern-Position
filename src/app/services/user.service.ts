import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, Subject, tap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private refreshSubject = new Subject<number>();
  refresh$ = this.refreshSubject.asObservable();

  getUsers(delay?: number): Observable<User[]> {
    let params = new HttpParams();
    if (delay) params = params.set('delay', String(delay));
    return this.http.get<User[]>('/api/users', { params });
  }

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`/api/users/${id}`);
  }

  updateUser(id: string, payload: Partial<User>): Observable<User> {
    return this.http.put<User>(`/api/users/${id}`, payload);
  }

  createUser(payload: Partial<User>): Observable<User> {
    return this.http.post<User>('/api/users', payload);
  }

  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`/api/users/${id}`);
  }

  triggerRefresh(delay: number) {
    this.refreshSubject.next(delay);
  }
}
