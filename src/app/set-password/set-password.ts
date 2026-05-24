import { SetPasswordService } from '../Services/set-password-service';
import { email } from '@angular/forms/signals';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-set-password',
  imports: [ReactiveFormsModule],
  templateUrl: './set-password.html',
  styleUrl: './set-password.css',
})
export class SetPassword {
  [x: string]: any;
  passwordForm!:FormGroup
  
  constructor(private fb:FormBuilder,private setPasswordService:SetPasswordService,private router:Router ){
   this.passwordForm = this.fb.group({

  email: [
    '',
    [
      Validators.required,
      Validators.email
    ]
  ],

  password: [
    '',
    [
      Validators.required,
      Validators.minLength(6)
    ]
  ]

});
  }
submit():void{
   console.log(this.passwordForm.value);
  if(this.passwordForm.invalid){
    this.passwordForm.markAllAsTouched();
    return;
  }
  this.setPasswordService.setPassword(this.passwordForm.value).subscribe({
    next:(res:any)=>
    {
      if(res.statusCode == 200){
      console.log('Password set successfully',res);
      this.router.navigate(['/login']); 
      }

    },
    error: (err:any)=>
    {
console.log("Error:",err);
alert("Failed to set password");
    }
  });
}
}
