import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class VerifyOtpService {

  private apiUrl = 'http://localhost:2001/api/idp-auth-service/verify-otp';


  constructor(private http: HttpClient) {}


  verifyOtpRequest(data: any): Observable<any> {

    return this.http.post(this.apiUrl, data);

  }

}