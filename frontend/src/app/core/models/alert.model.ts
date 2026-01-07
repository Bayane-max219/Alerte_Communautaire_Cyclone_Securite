export type AlertType = 'CYCLONE' | 'PLUIE' | 'INONDATION' | 'SECURITE';
export type AlertLevel = 'INFORMATION' | 'VIGILANCE' | 'DANGER';
export type AlertStatus = 'EN_ATTENTE' | 'VALIDEE' | 'REJETEE';

export interface Alert {
  id: number;
  type: AlertType;
  level: AlertLevel;
  zone_id: number;
  zone_name?: string;
  zone_type?: string;
  description: string;
  status: AlertStatus;
  created_by: number;
  validated_by?: number | null;
  created_at: string;
  updated_at: string;
}
