import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-addstudent',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './addstudent.html',
  styleUrls: ['./addstudent.css']
})
export class Addstudent {
studentForm: FormGroup;
  students: any[] = [];
  editingIndex: number | null = null;
  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      section: ['', Validators.required]
    });
  }
  // CREATE or UPDATE
  saveStudent() {
    if (this.studentForm.invalid) {
      alert('Please fill all fields correctly');
      return;
    }

    const studentData = this.studentForm.value;

    if (this.editingIndex !== null) {
      this.students[this.editingIndex] = studentData;
      this.editingIndex = null;
      alert('Student updated successfully!');
    } else {
      this.students.push(studentData);
      alert('Student added successfully!');
    }
    this.studentForm.reset();
  }

  // UPDATE (prefill form)
  editStudent(index: number) {
    this.studentForm.patchValue(this.students[index]);
    this.editingIndex = index;
  }

  // DELETE
  deleteStudent(index: number) {
    this.students.splice(index, 1);
    alert('Student deleted successfully!');
  }
}

