import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class SetPasswordService {

  private apiUrl = 'http://localhost:2001/api/idp-auth-service/set-password';

  constructor(private http: HttpClient) {}

  setPassword(data:any): Observable<any> {
    return this.http.post(this.apiUrl, data);
      }
}
