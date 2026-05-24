import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RequestOtpService } from '../Services/request-otp-service';

@Component({
  selector: 'app-requestotp',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './requestotp.html',
  styleUrl: './requestotp.css',
})
export class Requestotp {
[x: string]: any;
otpForm!: FormGroup;


  constructor(private fb: FormBuilder,private requestOtps: RequestOtpService,private router:Router) {}

  ngOnInit(): void {

    this.otpForm = this.fb.group({

      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]
      ],


    });

  }


  requestotp(): void {

    if (this.otpForm.invalid) {

      this.otpForm.markAllAsTouched();

      return;

    }


    const payload = {

      mobileNumber: this.otpForm.value.mobileNumber,

      otp: this.otpForm.value.otp,


    };


    this.requestOtps.requestOtp(payload).subscribe({

      next: (res) => {

        console.log('Success:', res);

        if(res.statusCode == 200){
          this.router.navigate(['/verify-otp'])
        }

        alert('OTP Sent');

      },

      error: (err) => {

        console.log('Error:', err);

        alert('Invalid OTP');

      }

    });

  }

}

