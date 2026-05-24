import { UserService } from '../Services/user-service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';



@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrls: ['./registration.css'],   
})
export class RegistrationComponent {   

  registrationForm: FormGroup;
  users: any[] = [
    {
      fullName: "padma",
      userName: "reddy",
      countryCode: "+91",
      mobileNumber: "8142101814",
      email: "padma@gmail.com"
    },
    {
      fullName: "nagarjuna",
      userName: "nag",
      countryCode: "+91",
      mobileNumber: "9989230330",
      email: "nagarjuna@gmail.com"
    }
  ];

  editingIndex: number | null = null;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {
    this.registrationForm = this.fb.group({
      fullName: ['', Validators.required],
      userName: ['', [Validators.required]],
      countryCode: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  register() {
    if (this.registrationForm.invalid) {
      alert('Please fill all fields correctly');
      return;
    }

    const userData = this.registrationForm.value;
    console.log("Sending data:", userData);

    // API call
    this.userService.registerUser(userData).subscribe((res: any) => {
      console.log("User saved in DB", res);
      if(res.statusCode === 200){
this.router.navigate(['/verify-email']);      }

      this.registrationForm.reset();
    });   
  }

  editUser(index: number) {
    const user = this.users[index];
    this.registrationForm.patchValue(user);
    this.editingIndex = index;
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
    alert('User deleted successfully!');
  }
}
