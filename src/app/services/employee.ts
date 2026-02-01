import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Employee {
  constructor(private http: HttpClient) {}

  getEmployeeList(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:3000/employees');
  }

  addEmployee(data: any): Observable<any> {
    return this.http.post('http://localhost:3000/employees', data);
  }

  updateEmployee(id: any, data: any): Observable<any> {
    return this.http.patch(`http://localhost:3000/employees/${id}`, data);
  }

  deleteEmployee(id: any): Observable<any> {
    return this.http.delete(`http://localhost:3000/employees/${id}`);
  }
}

// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class Employee {
//   constructor(private http: HttpClient) {}

//   getEmployeeList(): Observable<any[]> {
//     return this.http.get<any[]>('http://localhost:3000/employees');
//   }

//   addEmployee(data: any): Observable<any> {
//     return this.http.post('http://localhost:3000/employees', data);
//   }

//   updateEmployee(id: number, data: any): Observable<any> {
//     return this.http.put(`http://localhost:3000/employees/${id}`, data);
//   }

//   deleteEmployee(id: number): Observable<any> {
//     return this.http.delete(`http://localhost:3000/employees/${id}`);
//   }
// }
