import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-student-card',
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css',
})
export class StudentCard {
@Input() student:any;
@Output() remove= new EventEmitter<number>()
onDelete(){
  this.remove.emit(this.student.id)
}
}
