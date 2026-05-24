import { Component, OnInit, signal } from '@angular/core';
import { CustomerModel } from './customer-model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {

  customers = signal([] as CustomerModel[]);    // Initialize the customers signal with an empty array of CustomerModel
  customer = signal({} as CustomerModel);    // Initialize the customer signal with an empty object of type CustomerModel
  submitted = signal(false);  // Initialize the submitted signal to track form submission status
  isEdit = signal(false);  // Initialize the isEdit signal to track whether the form is in edit mode or not

  custFormGroup!: FormGroup;  // Declare a FormGroup for the customer form

  constructor(private fb: FormBuilder) {
    //Injection of services if needed 
  }


  ngOnInit(): void {
    // Initialization logic if needed
    this.customers.set([
      {
        custId: 1, custName: 'John Doe', custAmount: 1000,
        custAddress: {
          doorNumber: '123',
          areaName: 'Downtown',
          cityName: 'Metropolis'
        }
      },
      {
        custId: 2, custName: 'Jane Smith', custAmount: 2000,
        custAddress: {
          doorNumber: '456',
          areaName: 'Uptown',
          cityName: 'Gotham'
        }
      }
    ]);


    this.custFormGroup = this.fb.group({
      custId: [null, Validators.required],
      custName: ['', Validators.required],
      custAmount: [null, Validators.required],
      custAddress: this.fb.group({
        doorNumber: ['', Validators.required],
        areaName: ['', Validators.required],
        cityName: ['', Validators.required]
      })
    });
  }


  public get f() {
    return this.custFormGroup.controls;
  }


  addCustomer(fg: FormGroup) {
    this.submitted.set(true);  // Set the submitted signal to true when the form is submitted

    if (fg.invalid) {
      return;  // If the form is invalid, do not proceed with adding the customer
    }

    //Payload creation for the new customer based on the form values
    const newCustomer: CustomerModel = {
      custId: fg.value.custId,
      custName: fg.value.custName,
      custAmount: fg.value.custAmount,
      custAddress: {
        doorNumber: fg.value.custAddress.doorNumber,
        areaName: fg.value.custAddress.areaName,
        cityName: fg.value.custAddress.cityName ? fg.value.custAddress.cityName : 'Hyderabad'  // Default city name if not provided
      }
    };

    this.customers.update((custs) => [...custs, newCustomer]);  // Add the new customer to the customers signal

    this.custFormGroup.reset();  // Reset the form after adding the customer
    this.submitted.set(false);  // Reset the submitted signal

    //alert
    alert('Customer added successfully!');
  }

  editCustomer(cust: CustomerModel) {
    this.custFormGroup.patchValue(cust);  // Patch the form values with the selected customer's details for editing
    // this.custFormGroup.patchValue({
    //   custAddress: {
    //     doorNumber: cust.custAddress.doorNumber,
    //     areaName: cust.custAddress.areaName,
    //     cityName: cust.custAddress.cityName
    //   }
    // });

    this.isEdit.set(true);  // Set the isEdit signal to true to indicate that the form is in edit mode
  }
}


