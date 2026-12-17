import { Injectable } from '@nestjs/common';

import { EmployeeAccessRepository } from '../infrastructure/employee-access.repository';

@Injectable()
export class EmployeeAccessService {

  constructor(
    private readonly employeeAccessRepository: EmployeeAccessRepository,
  ) {}

  async createEmployeeAccess(data: {
    code: string;
    idEmployee: number;
  }) {

    if (!data.code || typeof data.code !== 'string') {
      throw new Error('Code of access invalid');
    }

    if (!data.idEmployee || isNaN(data.idEmployee)) {
      throw new Error('ID de employee invalid');
    }

    const employeeAccess = {
      ...data,
      generation_date: new Date(),
      expiration_date: new Date(Date.now() + 24 * 60 * 60 * 1000),
      used: false,
    };

    return await this.employeeAccessRepository.create(employeeAccess);
  }

  async getEmployeeAccessByEmployeeId(idEmployee: number) {

    if (!idEmployee || isNaN(idEmployee)) {
      throw new Error('ID of employee invalid');
    }

    return await this.employeeAccessRepository.findByUser(idEmployee);
  }
}