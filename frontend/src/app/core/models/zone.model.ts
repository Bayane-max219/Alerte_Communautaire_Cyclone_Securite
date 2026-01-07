export type ZoneType = 'REGION' | 'VILLE' | 'QUARTIER';

export interface Zone {
  id: number;
  name: string;
  type: ZoneType;
  parent_zone_id?: number | null;
  is_active: 1 | 0 | boolean;
}
