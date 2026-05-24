import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
 email: string = '';
  password: string = '';
  rememberMe: boolean = false;
users:any[]=[
   {email: 'padma@gmail.com', password: 'P123@456' },
    { email: 'nagarjuna@gmail.com', password: 'N879234@12' }
];
  constructor(private router: Router) {}

  login() {
    if (!this.email || !this.password) {
      alert('Please enter email and password');
      return;
    }
    console.log(this.users)
  
    const user = this.users.find(u => u.email === this.email && u.password === this.password);

    if (user) {
      alert('Login successful!');
      this.router.navigate(['/about']);
    } else {
      alert('Invalid email or password');
    }
//     // Email format validation
//     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
//     if (!emailPattern.test(this.email)) {
//       alert('Invalid email format');
//       return;
//     }
// // Password length validation
//     if (this.password.length < 6) {
//       alert('Password must be at least 6 characters');
//       return;
//     }

//     if (this.rememberMe) {
//       localStorage.setItem('userEmail', this.email);
//     }

//     alert('Login successful');
//     this.router.navigate(['/Registration']);
  }
}
