import { Requestotp } from './requestotp/requestotp';
import { Routes } from '@angular/router';
import{Home} from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Location } from '@angular/common';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Addstudent } from './addstudent/addstudent';
import { Studentlist } from './studentlist/studentlist';
import { Customer } from './customer/customer';
import { Parent } from './parent/parent';
import { Child1 } from './child1/child1';
import { Child2 } from './child2/child2';

import { RegistrationComponent } from './registration/registration';
import { VerifyEmailComponent } from './verify-email/verify-email';
import { VerifyOtp } from './verify-otp/verify-otp';
import { ResendOtp } from './resend-otp/resend-otp';
import { SetPassword } from './set-password/set-password';

export const routes: Routes = [

// Default route → Registration

{ path: '', component: RegistrationComponent },
 // After registration → Verify Email
  { path: 'verify-email', component: VerifyEmailComponent },
 // After verify email → Request OTP
  { path: 'request-otp', component: Requestotp },
  // After request OTP → Verify OTP
  { path: 'verify-otp', component: VerifyOtp },
  // After verify OTP → Set Password
  { path: 'set-password', component: SetPassword },
  // Finally → Login
  { path: 'login', component: Login },

];
//{ path: 'VerifyEmail', component: VerifyEmailComponent },
//{ path: 'VerifyOtp', component: VerifyOtp },
//{ path: 'SetPassword', component: SetPassword },
//{ path: 'ResendOtp', component: ResendOtp },
  //{ path: 'about', component: About },
  //{path: 'contact', component:Contact},
  //{path: 'location', component : Location},
  //{path: 'customer', component : Customer},
    //{path: 'parent', component : Parent},
  //{path: 'child1', component : Child1},
  //{path: 'child2', component : Child2},
  //{path: 'Login', component:Login},
//{path: 'dashboard', component:Dashboard},
//{path: 'addstudents',component:Addstudent},
//{path: 'studentlist',component:Studentlist},

  // path: 'customer-details', loadComponent: () => import('./customer-details/customer-details').then(m => m.CustomerDetails) },
    //{ path: 'customer-details/:id', loadComponent: () => import('./customer-details/customer-details').then(m => m.CustomerDetails) },


