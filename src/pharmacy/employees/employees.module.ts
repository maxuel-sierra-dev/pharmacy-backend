import { Module } from '@nestjs/common';
import { EmployeeController } from './interfaces/employee.controller';
import { EmployeeService } from './application/employee.service';
import { EmployeeRepository } from './infrastructure/employee.repository';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [EmployeeController],
  providers: [EmployeeService,
    EmployeeRepository
  ],
})
export class EmployeesModule {}