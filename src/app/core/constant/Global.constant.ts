export const GlobalConstant = {
  API_END_POINT_CONTROLLER: {
    EMPLOYEE: 'EmployeeApp',
  },
  API_END_POINT_METHOD: {
    EMPLOYEE: {
      GET_ALL_EMPLOYEES: 'GetEmployees',
      CREATE_EMPLOYEE: 'CreateEmployee',
    },
    DEPARTMENT: {
      GET_ALL_DEPARTMENTS: 'GetDepartments',
      CREATE_DEPARTMENT: 'CreateDepartment',
    },
  },
  VALIDATION_MESSAGES: {
    REQUIRED: 'This field is required.',
    EMAIL_INVALID: 'Please enter a valid email address.',
    PHONE_INVALID: 'Please enter a valid phone number.',
    DATE_INVALID: 'Please enter a valid date.',
    NUMBER_INVALID: 'Please enter a valid number.',
  },
  REG_EXP: {
    EMAIL: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
    PHONE: '^[0-9]{10}$',
    PAN: '^[A-Z]{5}[0-9]{4}[A-Z]{1}$',
  },
};
