import { Addstudent } from './addstudent/addstudent';
import { Injectable } from '@angular/core';
import { email } from '@angular/forms/signals';

@Injectable({
  providedIn: 'root',
})
export class Studentservice {
  private students=[
    {name:'ravi', email:'ravi@gmail.com',id:1},
    {name:'raju', email:'raju@gmail.com',id:2}

  ];
  getStudent(){
    return this.students
  }
  addStudent(student:any){
    this.students.push({...student,id:Date.now()})
  }
  deleteStudent(id:number){
    this.students=this.students.filter(s=>s.id!==id)
  }
}
