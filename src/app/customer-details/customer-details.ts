import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-customer-details',
  imports: [],
  templateUrl: './customer-details.html',
  styleUrls: ['./customer-details.css'],
})
export class CustomerDetails {
 custId: any;
  custName: any;
  custSalary: any;
  custAddress: any;

constructor(private activatedRoute: ActivatedRoute) {
    this.activatedRoute.queryParams.subscribe((params) => {
      this.custId = params['id'];
      console.log(this.custId);
     });

     this.custId = this.activatedRoute.snapshot.paramMap.get('id');
    this.activatedRoute.params.subscribe((params) => {
      this.custId = params['id'];
      console.log(this.custId);
    });
  }


  ngOnInit() {
    // State passed via navigate(..., { state }) is stored in browser history, not in route.data
    const state = history.state;
    const customer = state?.['employee'];
    if (customer) {
      this.custId = customer.custId;
      this.custName = customer.custName;
      this.custSalary = customer.custSalary;
      this.custAddress = customer.custAddress;
    }
  }

}



