import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class EmployeeRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getAll() {
    return await this.prisma.employee.findMany();
  }

  async getById(id: number) {
    return await this.prisma.employee.findUnique({
      where: {
        ID_employee: id,
      },
    });
  }

  async getAllEmployeeByEmail(email: string) {
    return await this.prisma.employee.findMany({
      where: {
        email: email,
      },
    });
  }

  async create(data: {
    name: string;
    last_name: string;
    post: string;
    phone: string;
    email: string;
  }) {
    return await this.prisma.employee.create({
      data,
    });
  }

  async remove(id: number) {
    await this.prisma.employee.delete({
      where: {
        ID_employee: id,
      },
    });

    return {
      message: 'Employee deleted successfully',
    };
  }

  async findEmployeeWithAccess() {
    return await this.prisma.employee.findMany({
      include: {
        employeeAccess: true,
      },
    });
  }
}