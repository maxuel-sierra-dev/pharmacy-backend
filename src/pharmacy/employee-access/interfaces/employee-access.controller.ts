import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';

import { EmployeeAccessService } from '../application/employee-access.service';

@Controller('employee-access')
export class EmployeeAccessController {

  constructor(
    private readonly employeeAccessService: EmployeeAccessService,
  ) {}

  @Post()
  async create(@Body() data: {
    code: string;
    idEmployee: number;
  }) {
    return await this.employeeAccessService.createEmployeeAccess(data);
  }

  @Get('employee/:idEmployee')
  async getByEmployee(
    @Param('idEmployee') idEmployee: string,
  ) {
    return await this.employeeAccessService.getEmployeeAccessByEmployeeId(
      Number(idEmployee),
    );
  }

 // @Delete('usuario/:idUsuario')
  //async deleteByUsuario(
    //@Param('idUsuario') idUsuario: string,
  //) {
    //return await this.employeeAccessService.deleteEmployeeAccessByUsuario(
      //Number(idUsuario),
    //);
  //}
}