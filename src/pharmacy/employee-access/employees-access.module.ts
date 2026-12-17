import { Module } from '@nestjs/common';

import { EmployeeAccessController } from './interfaces/employee-access.controller';
import { EmployeeAccessService } from './application/employee-access.service';
import { EmployeeAccessRepository } from './infrastructure/employee-access.repository';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [EmployeeAccessController],
  providers: [EmployeeAccessService,
    EmployeeAccessRepository
  ],
})
export class EmployeeAccessModule {}