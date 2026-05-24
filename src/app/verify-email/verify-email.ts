import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VerifyEmailService } from '../Services/verify-email-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './verify-email.html',
  styleUrls: ['./verify-email.css']
})
export class VerifyEmailComponent {

  verifyForm: FormGroup;
  message: string | null = null;

  constructor(
    private fb: FormBuilder,
    private verifyService: VerifyEmailService,
    private router: Router
  ) {

    this.verifyForm = this.fb.group({
      token: ['', Validators.required]
    });

  }

  submit() {

    if (this.verifyForm.invalid) {
      this.message = 'Please enter a valid token';
      return;
    }

    const tokenData = {
      token: this.verifyForm.value.token
    };

    console.log("Sending token:", tokenData);

    this.verifyService.verifyEmail(tokenData).subscribe({

      next: (res: any) => {

        console.log("API Response:", res);

        if (res.statusCode === 200) {

          this.message = "Email verified successfully!";
          this.router.navigate(['/request-otp']); 

        } else {

          this.message = res.message || "Verification failed";

        }

      },

      error: (err) => {

        console.error("API Error:", err);
        this.message = "Verification failed. Please try again.";

      }

    });

  }

}