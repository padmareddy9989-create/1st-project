import { Component, input } from '@angular/core';
import { EmployeeModel } from '../parent/parent';

@Component({
  selector: 'app-child2',
  standalone:true,
  imports: [],
  templateUrl: './child2.html',
  styleUrl: './child2.css',
})
export class Child2 {
employeeObj=input<EmployeeModel>();
}
