import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';
import { IEmployeeList } from '../../model/interfaces/employee.interface';
import { GlobalConstant } from '../../constant/Global.constant';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  constructor(private http: HttpClient) {}

  getAllEmployees(): Observable<IEmployeeList[]> {
    // Logic to fetch all employees
    return this.http.get<IEmployeeList[]>(
      environment.apiUrl +
        GlobalConstant.API_END_POINT_CONTROLLER.EMPLOYEE +
        '/' +
        GlobalConstant.API_END_POINT_METHOD.EMPLOYEE.GET_ALL_EMPLOYEES
    );
  }

  createNewEmployee(employeeData: any) {
    // Logic to create a new employee
    return this.http.post(environment.apiUrl + 'EmployeeApp/CreateEmployee', employeeData);
  }
}
