import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

import { InventoryService } from '../application/inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(
    private readonly inventoryService: InventoryService,
  ) {}

  @Get()
  async getInventarios() {
    return await this.inventoryService.getInventarios();
  }

  @Get(':id')
  async getInventarioById(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.inventoryService.getInventarioById(id);
  }

  @Post()
  async createInventario(@Body() data: any) {
    const id = await this.inventoryService.createInventario(data);

    return {
      message: 'Inventario creado correctamente',
      id,
    };
  }

  @Put(':id')
  async updateInventario(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: any,
  ) {
    await this.inventoryService.updateInventario(id, data);

    return {
      message: 'Inventario actualizado correctamente',
    };
  }

  @Delete(':id')
  async deleteInventario(
    @Param('id', ParseIntPipe) id: number,
  ) {
    await this.inventoryService.deleteInventario(id);

    return {
      message: 'Inventario eliminado correctamente',
    };
  }
}