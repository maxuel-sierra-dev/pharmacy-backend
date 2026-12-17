import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class EmployeeAccessRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(employeeAccess: {
    idEmployee: number;
    code: string;
    generation_date: Date; 
    expiration_date: Date;
    used: boolean;
  }) {
    try {
      return await this.prisma.employeeAccess.create({
        data: {
          idEmployee: employeeAccess.idEmployee,
          code: employeeAccess.code,
          generation_date: employeeAccess.generation_date,
          expiration_date: employeeAccess.expiration_date,
          used: employeeAccess.used,
        },
      });
    } catch (error: unknown) {
      throw new Error(
        'Error al crear el código de acceso: ' + (error as Error).message,
      );
    }
  }

  async findById(id: number) {
    try {
      return await this.prisma.employeeAccess.findUnique({
        where: {
          idCode: id,
        },
      });
    } catch (error: unknown) {
      throw new Error(
        'Error al buscar el código de acceso por ID: ' + (error as Error).message,
      );
    }
  }

  async findByCode(code: string) {
    try {
      return await this.prisma.employeeAccess.findFirst({
        where: {
          code: code,
        },
      });
    } catch (error: unknown) {
      throw new Error(
        'Error retrieving access code by code: ' + (error as Error).message,
      );
    }
  }

  async findByUser(idUser: number) {
    try {
      return await this.prisma.employeeAccess.findFirst({
        where: {
          idEmployee: idUser,
        },
      });
    } catch (error: unknown) {
      throw new Error(
        'Error retrieving access code by user: ' + (error as Error).message,
      );
    }
  }
//-->
  async markAsUsed(id: number) {
    try {
      return await this.prisma.employeeAccess.update({
        where: {
          idCode: id,
        },
        data: {
          used: true,
        },
      });
    } catch (error: unknown) {
      throw new Error(
        'Error marking the access code as used: ' +
          (error as Error).message,
      );
    }
  }

  async deleteById(id: number) {
    try {
      return await this.prisma.employeeAccess.delete({
        where: {
          idCode: id,
        },
      });
    } catch (error: unknown) {
      throw new Error(
        'Error deleting the access code: ' + (error as Error).message,
      );
    }
  }
}