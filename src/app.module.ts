import { Module } from '@nestjs/common';
import { EmployeesModule } from './pharmacy/employees/employees.module';
import { EmployeeAccessModule } from './pharmacy/employee-access/employees-access.module';
import { InventoryModule } from './pharmacy/inventory/inventory.module';
@Module({
    imports: [
        EmployeesModule,
        EmployeeAccessModule,
        InventoryModule,
       
    ],
    
})
export class AppModule {}

//controllers: [EmployeeController],
   // providers: [EmployeeService],