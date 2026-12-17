import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { EmployeeService } from '../application/employee.service';

@Controller('employee')
export class EmployeeController {
  constructor(
    private readonly employeeService: EmployeeService,
  ) {}

  @Get()
  async getAllEmployee() {
    return await this.employeeService.getAllEmployee();
  }

  @Post()
  async createEmployee(
    @Body()
    data: {
      name: string;
      last_name: string;
      post: string;
      phone: string;
      email: string;
    },
  ) {
    return await this.employeeService.createEmployee(data);
  }

  @Get('email')
  async getAllEmployeeByEmail(
    @Query('email') email: string,
  ) {
    return await this.employeeService.getAllEmployeeByEmail(email);
  }

  @Get(':id')
  async getEmployeeById(
    @Param('id') id: string,
  ) {
    return await this.employeeService.getEmployeeById(Number(id));
  }

  @Delete(':id')
  async deleteEmployee(
    @Param('id') id: string,
    @Query('email') email: string,
  ) {
    return await this.employeeService.deleteEmployee(
      Number(id),
      email,
    );
  }
}