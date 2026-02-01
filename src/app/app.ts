import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from './services/employee';
import { EmpAddEdit } from './emp-add-edit/emp-add-edit';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EmpAddEdit],
  templateUrl: './app.html',
})
export class App implements OnInit {
  dataSource: any[] = [];
  filteredData: any[] = [];

  // modal control
  isModalOpen = false;
  selectedEmployee: any = null;

  currentPage = 1;
  pageSize = 5;

  constructor(
    private empService: Employee,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.getEmployeeList();
  }

  getEmployeeList() {
    this.empService.getEmployeeList().subscribe({
      next: (res) => {
        this.dataSource = [...res];
        this.filteredData = [...res];
        this.currentPage = 1;

        this.cdr.detectChanges();
      },
      error: console.log,
    });
  }

  openAddEditEmpForm() {
    this.selectedEmployee = null;
    this.isModalOpen = true;
    this.cdr.detectChanges();
  }

  openEditForm(row: any) {
    this.selectedEmployee = row;
    this.isModalOpen = true;
    this.cdr.detectChanges();
  }

  closeModal(refresh = false) {
    this.isModalOpen = false;
    if (refresh) this.getEmployeeList();
  }

  deleteEmployee(id: number) {
    this.empService.deleteEmployee(id).subscribe({
      next: () => {
        alert('Employee deleted!');
        this.getEmployeeList();
      },
      error: console.log,
    });
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredData = this.dataSource.filter(
      (emp) =>
        emp.firstName.toLowerCase().includes(value) ||
        emp.lastName.toLowerCase().includes(value) ||
        emp.email.toLowerCase().includes(value),
    );
    this.currentPage = 1;
    this.cdr.detectChanges();
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredData.slice(start, start + this.pageSize);
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  nextPage() {
    if (this.currentPage * this.pageSize < this.filteredData.length) {
      this.currentPage++;
    }
  }
}
