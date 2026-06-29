import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';
import { DATABASE_POOL } from '../database/database.constants';
import { UpdateStatusDto } from './dto/update-status.dto';

@Injectable()
export class ShipmentsService {
  constructor(@Inject(DATABASE_POOL) private readonly db: Pool) {}

  async findAll() {
    const { rows } = await this.db.query(`
      SELECT s.*, r.origin, r.destination, d.name AS driver_name
      FROM shipments s
      LEFT JOIN routes r ON r.id = s.route_id
      LEFT JOIN drivers d ON d.id = s.driver_id
      ORDER BY s.updated_at DESC
    `);
    return rows;
  }

  async findOne(id: number) {
    const { rows } = await this.db.query(
      `SELECT * FROM shipments WHERE id = $1`,
      [id],
    );
    if (!rows[0]) throw new NotFoundException(`Shipment ${id} not found`);
    return rows[0];
  }

  async updateStatus(id: number, dto: UpdateStatusDto) {
    const { rows } = await this.db.query(
      `UPDATE shipments
       SET status = $1, changed_by = $2, driver_id = COALESCE($3, driver_id), updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [dto.status, dto.changed_by, dto.driver_id ?? null, id],
    );
    if (!rows[0]) throw new NotFoundException(`Shipment ${id} not found`);
    return rows[0];
  }
}
