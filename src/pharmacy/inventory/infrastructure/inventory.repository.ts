import { Injectable } from '@nestjs/common';
//import { PrismaService } from '../../prisma/prisma.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { Inventory } from '../domain/inventory.entity';

@Injectable()
export class InventoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    const rows = await this.prisma.inventory.findMany({
      include: {
        medicines: true,
      },
    });

    return rows.map((row) => ({
      inventory: new Inventory(
        row.ID_Inventory,
        row.ID_Medicines,
        row.Available_Quantity,
        row.Update_Date,
      ),

      medicines: row.medicines,
    }));
  }

  async getById(id: number) {
    const row = await this.prisma.inventory.findUnique({
      where: {
        ID_Inventory: id,
      },
      include: {
        medicines: true,
      },
    });

    if (!row) {
      return null;
    }

    return {
      inventory: new Inventory(
        row.ID_Inventory,
        row.ID_Medicines,
        row.Available_Quantity,
        row.Update_Date,
      ),

      medicines: row.medicines,
    };
  }

  async create(data: {
    medicinesId: number;
    amount: number;
    updateDate: Date;
  }) {
    const row = await this.prisma.inventory.create({
      data: {
        ID_Medicines: data.medicinesId,
        Available_Quantity: data.amount,
        Update_Date: data.updateDate,
      },
    });

    return row.ID_Inventory;
  }

  async update(
    id: number,
    data: {
      medicinesId: number;
      amount: number;
      updateDate: Date;
    },
  ) {
    await this.prisma.inventory.update({
      where: {
        ID_Inventory: id,
      },
      data: {
        ID_Medicines: data.medicinesId,
        Available_Quantity: data.amount,
        Update_Date: data.updateDate,
      },
    });
  }

  async remove(id: number) {
    await this.prisma.inventory.delete({
      where: {
        ID_Inventory: id,
      },
    });
  }
}