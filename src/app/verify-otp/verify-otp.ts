import { CommonModule, NgIf } from '@angular/common';
import { VerifyOtpService } from '../Services/verify-otp-service';
import { Component, NgModule, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-verify-otp',
imports:[ReactiveFormsModule,NgIf,CommonModule],
  templateUrl: './verify-otp.html',

  styleUrls: ['./verify-otp.css']
})
export class VerifyOtp implements OnInit {


  otpForm!: FormGroup;


  constructor(private fb: FormBuilder,private verifyOtpService: VerifyOtpService,private router:Router) {}

  ngOnInit(): void {

    this.otpForm = this.fb.group({

      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]
      ],

      otp: [
        '',
        [
          Validators.required,
          Validators.minLength(4),
          Validators.maxLength(6)
        ]
      ]

    });

  }


  verifyOtp(): void {

    if (this.otpForm.invalid) {

      this.otpForm.markAllAsTouched();

      return;

    }


    const payload = {

      mobileNumber: this.otpForm.value.mobileNumber,

      otp: this.otpForm.value.otp,

      purpose: 'VERIFY_EMAIL'

    };


    this.verifyOtpService.verifyOtpRequest(payload).subscribe({

      next: (res) => {

        console.log('Success:', res);

        if(res.statusCode == 200){
          this.router.navigate(['/set-password'])
        }

        alert('OTP Verified');

      },

      error: (err) => {

        console.log('Error:', err);

        alert('Invalid OTP');

      }

    });

  }

}