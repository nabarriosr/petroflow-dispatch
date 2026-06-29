export class UpdateStatusDto {
  status!: 'pending' | 'assigned' | 'in_transit' | 'delivered' | 'cancelled';
  changed_by!: string;
  driver_id?: number;
}
