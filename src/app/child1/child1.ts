import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-child1',
  imports: [],
  templateUrl: './child1.html',
  styleUrl: './child1.css',
})
export class Child1 {
parentMessage=input('');//input signla
messageChange=output<string>();//output signal
convertDataToCapital(){
  this.messageChange.emit(this.parentMessage().toUpperCase());
}
}
