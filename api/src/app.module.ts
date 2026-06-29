import { Module } from '@nestjs/common';
import { ShipmentsModule } from './shipments/shipments.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [DatabaseModule, ShipmentsModule],
})
export class AppModule {}
