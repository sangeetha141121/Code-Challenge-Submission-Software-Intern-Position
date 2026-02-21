import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const current = this.auth.currentUser;
    if (current?.token) {
      const cloned = req.clone({
        setHeaders: {
          Authorization: `Bearer ${current.token}`
        }
      });
      return next.handle(cloned);
    }
    return next.handle(req);
  }
}
