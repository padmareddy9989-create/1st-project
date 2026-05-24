import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ResendOtpService {
  private apiUrl = 'http://localhost:2001/api/idp-auth-service/resend-otp';

  constructor(private http: HttpClient) {}

  resendOtp(mobileNumber:string): Observable<any> {
    const params=new HttpParams().set('mobileNumber',mobileNumber);
    return this.http.post(this.apiUrl,{},{params});
  }
}
