import { Component, signal } from '@angular/core';
import { Child1 } from '../child1/child1';
import { Child2 } from '../child2/child2';

@Component({
  selector: 'app-parent',
  imports: [Child1,Child2],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
parentMessage=signal('Hello from parent component');
employee=signal<EmployeeModel>({
  empId:100,
  empName:'Ravi',
  empSalary:50000,
  empAddress:'123,kphb,hyderabad'
});
}

export  interface EmployeeModel
{
empId:number;
empName:string;
empSalary:number;
empAddress:string;

}



