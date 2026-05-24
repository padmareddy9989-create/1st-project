import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VerifyEmailService {
  private apiUrl = 'http://localhost:2001/api/idp-auth-service/verify-email';

  constructor(private http: HttpClient) {}

  verifyEmail(token:any): Observable<any> {
    return this.http.post(this.apiUrl, token);
  }
}
