import { Component,signal,computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-home',
  imports:[], 
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  count=signal(100);
  quantitiy=signal(2);
  total=computed(()=>this.count() * this.quantitiy());
  increment()
  {
    this.count.update(value=>value+1);
  }
  decrement()
  {
    this.count.update(value=>value-1);
  }

}

