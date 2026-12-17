import { Module } from '@nestjs/common';
import { InventoryController } from './interfaces/inventory.controller';
import { InventoryService} from './application/inventory.service';
import { InventoryRepository } from './infrastructure/inventory.repository';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [InventoryController],
  providers: [InventoryService,
    InventoryRepository
  ],
})
export class InventoryModule {}