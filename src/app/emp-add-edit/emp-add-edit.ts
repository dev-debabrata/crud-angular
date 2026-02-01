import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Employee } from '../services/employee';

@Component({
  selector: 'app-emp-add-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './emp-add-edit.html',
})
export class EmpAddEdit implements OnInit {
  @Input() employee: any;
  @Output() close = new EventEmitter<boolean>();

  empForm!: FormGroup;

  education: string[] = ['Matric', 'Diploma', 'Intermediate', 'Graduate', 'Post Graduate'];

  constructor(
    private fb: FormBuilder,
    private empService: Employee,
  ) {}

  ngOnInit(): void {
    this.empForm = this.fb.group({
      firstName: [''],
      lastName: [''],
      email: [''],
      dob: [''],
      gender: [''],
      education: [''],
      company: [''],
      experience: [''],
      package: [''],
    });

    if (this.employee) {
      this.empForm.patchValue(this.employee);
    }
  }

  onFormSubmit() {
    if (this.empForm.invalid) return;

    if (this.employee?.id) {
      this.empService
        .updateEmployee(this.employee.id, this.empForm.value)
        .subscribe(() => this.close.emit(true));
      return;
    }

    this.empService.addEmployee(this.empForm.value).subscribe(() => this.close.emit(true));
  }

  cancel() {
    this.close.emit(false);
  }
}

// import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
// import { Employee } from '../services/employee';

// @Component({
//   selector: 'app-emp-add-edit',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './emp-add-edit.html',
// })
// export class EmpAddEdit implements OnInit {
//   @Input() employee: any; // edit mode data
//   @Output() close = new EventEmitter<boolean>();

//   empForm!: FormGroup;

//   education: string[] = ['Matric', 'Diploma', 'Intermediate', 'Graduate', 'Post Graduate'];

//   constructor(
//     private fb: FormBuilder,
//     private empService: Employee,
//   ) {}

//   ngOnInit(): void {
//     this.empForm = this.fb.group({
//       firstName: [''],
//       lastName: [''],
//       email: [''],
//       dob: [''],
//       gender: [''],
//       education: [''],
//       company: [''],
//       experience: [''],
//       package: [''],
//     });

//     if (this.employee) {
//       this.empForm.patchValue(this.employee);
//     }
//   }

//   onFormSubmit() {
//     if (this.empForm.invalid) return;

//     if (this.employee?.id) {
//       const payload = {
//         id: this.employee.id, // REQUIRED for PUT
//         ...this.empForm.value,
//       };

//       this.empService
//         .updateEmployee(this.employee.id, payload)
//         .subscribe(() => this.close.emit(true));

//       return;
//     }

//     this.empService.getEmployeeList().subscribe((list) => {
//       const maxId = list.length ? Math.max(...list.map((e) => e.id)) : 0;

//       const payload = {
//         id: maxId + 1,
//         ...this.empForm.value,
//       };

//       this.empService.addEmployee(payload).subscribe(() => {
//         this.close.emit(true);
//       });
//     });
//   }

//   cancel() {
//     this.close.emit(false);
//   }
// }
