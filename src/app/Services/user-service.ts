import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:2001/api/idp-auth-service/register-user';

  constructor(private http: HttpClient) {}

  registerUser(postData: any): Observable<any> {
    return this.http.post(this.apiUrl, postData);
  }

  //verify email

 

  
}
