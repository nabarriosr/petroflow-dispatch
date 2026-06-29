import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { ShipmentsService } from './shipments.service';
import { UpdateStatusDto } from './dto/update-status.dto';

@Controller('shipments')
export class ShipmentsController {
  constructor(private readonly shipments: ShipmentsService) {}

  @Get()
  list() {
    return this.shipments.findAll();
  }

  @Get(':id')
  one(@Param('id') id: string) {
    return this.shipments.findOne(Number(id));
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.shipments.updateStatus(Number(id), dto);
  }
}
