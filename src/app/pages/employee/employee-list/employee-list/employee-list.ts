import { Component, inject, OnInit } from '@angular/core';
import { EmployeeService } from '../../../../core/services/employee/employee-service';
import { IEmployeeList } from '../../../../core/model/interfaces/employee.interface';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  employeeService = inject(EmployeeService);
  employeeList: IEmployeeList[] = [];
  constructor() {}

  ngOnInit(): void {
    // Initialization logic here
  }

  getEmployees() {
    // Logic to get employees
    this.employeeService.getAllEmployees().subscribe((employees: IEmployeeList[]) => {
      console.log(employees);
      this.employeeList = employees;
    });
  }
}
