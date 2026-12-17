import { Injectable } from '@nestjs/common';
import { EmployeeRepository } from '../infrastructure/employee.repository';
//import { EmployeeRepository } from './employee.repository';

@Injectable()
export class EmployeeService {
  constructor(
    private readonly employeeRepository: EmployeeRepository,
  ) {}

  async getAllEmployee() {
    return await this.employeeRepository.getAll();
  }

  async createEmployee(data: {
    name: string;
    last_name: string;
    post: string;
    phone: string;
    email: string;
  }) {
    if (!data.name || typeof data.name !== 'string') {
      throw new Error('Nombre es requerido y debe ser una cadena de texto');
    }

    if (!data.last_name || typeof data.last_name !== 'string') {
      throw new Error(
        'Apellido es requerido y debe ser una cadena de texto',
      );
    }

    if (!data.email || typeof data.email !== 'string') {
      throw new Error('Email es requerido y debe ser una cadena de texto');
    }

    const employee = {
      ...data,
    };

    return await this.employeeRepository.create(employee);
  }

  async getAllEmployeeByEmail(email: string) {
    if (!email || typeof email !== 'string') {
      throw new Error('Email es requerido y debe ser una cadena de texto');
    }

    return await this.employeeRepository.getAllEmployeeByEmail(email);
  }

  async getEmployeeById(id: number) {
    if (!id || isNaN(id)) {
      throw new Error('ID de empleado inválido');
    }

    const employee = await this.employeeRepository.getById(id);

    if (!employee) {
      throw new Error('Empleado no encontrado');
    }

    return employee;
  }

  async deleteEmployee(id: number, email: string) {
    if (!id || isNaN(id)) {
      throw new Error('ID de empleado inválido');
    }

    if (!email || typeof email !== 'string') {
      throw new Error('Email es requerido y debe ser una cadena de texto');
    }

    const employee = await this.employeeRepository.getById(id);

    if (!employee) {
      throw new Error('Empleado no encontrado');
    }

    return await this.employeeRepository.remove(id);
  }
}