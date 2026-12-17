
import { Injectable } from '@nestjs/common';
import { InventoryRepository } from '../infrastructure/inventory.repository';

interface InventoryData {
  medicinesId: number;
  amount: number;
  updateDate?: Date;
}

@Injectable()
export class InventoryService {
  constructor(
    private readonly inventoryRepository: InventoryRepository,
  ) {}

  async getInventarios() {
    return await this.inventoryRepository.getAll();
  }

  async getInventarioById(id: number) {
    if (!id) {
      throw new Error('El ID es requerido');
    }

    const inventory = await this.inventoryRepository.getById(id);

    if (!inventory) {
      throw new Error('Inventory not found');
    }

    return inventory;
  }

  async createInventario(data: InventoryData) {
    const {
      medicinesId,
      amount,
      updateDate,
    } = data;

    if (!medicinesId || !amount) {
      throw new Error('Medicamento y cantidad son requeridos');
    }

    return await this.inventoryRepository.create({
      medicinesId,
      amount,
      updateDate: updateDate ?? new Date(),
    });
  }

  async updateInventario(
    id: number,
    data: Partial<InventoryData>,
  ) {
    if (!id) {
      throw new Error('El ID es requerido');
    }

    const existingInventory =
      await this.inventoryRepository.getById(id);

    if (!existingInventory) {
      throw new Error('Inventory not found');
    }

    await this.inventoryRepository.update(id, {
      medicinesId: data.medicinesId!,
      amount: data.amount!,
      updateDate: data.updateDate ?? new Date(),
    });
  }

  async deleteInventario(id: number) {
    if (!id) {
      throw new Error('El ID es requerido');
    }

    const existingInventory =
      await this.inventoryRepository.getById(id);

    if (!existingInventory) {
      throw new Error('Inventory not found');
    }

    await this.inventoryRepository.remove(id);
  }
}

