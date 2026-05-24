import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ResendOtpService } from '../Services/resend-otp-service';

@Component({
  selector: 'app-resend-otp',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './resend-otp.html',
  styleUrl: './resend-otp.css',
})
export class ResendOtp {
resendForm:FormGroup;
constructor(private fb:FormBuilder, private resendOtpService:ResendOtpService){
  this.resendForm=this.fb.group({
    mobileNumber:['',[
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]
      ]
  });
}

resendOtp(){
if(this.resendForm.invalid){
  this.resendForm.markAllAsTouched();
  return;
}
const mobileNumber=this.resendForm.value.mobileNumber;
this.resendOtpService.resendOtp(mobileNumber).subscribe({
  next:(res)=>{
    console.log('OTP resent successfully',res);
  },
  error: (err)=>{
    console.error('error while resending OTP',err);
  }
});
}
}
