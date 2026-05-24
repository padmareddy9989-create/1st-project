import { Component } from '@angular/core';
import { NgForOf } from '@angular/common';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-studentlist',
  imports: [NgForOf],
  templateUrl: './studentlist.html',
  styleUrl: './studentlist.css',
})
export class Studentlist {
students=[
  {name:'ravi',age:30,email:'ravi@gmail.com',course:'angular'},
  {name:'raju',age:29,email:'raju@gmail.com',course:'javascript'}

];
}
