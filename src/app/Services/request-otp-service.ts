import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RequestOtpService {
  private apiUrl = 'http://localhost:2001/api/idp-auth-service/request-otp';


  constructor(private http: HttpClient) {}


  requestOtp(data: any): Observable<any> {

    return this.http.post(this.apiUrl, data);
}
}
