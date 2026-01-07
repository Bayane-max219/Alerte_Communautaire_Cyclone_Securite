export type UserRole = 'CITOYEN' | 'CONTRIBUTEUR' | 'MODERATEUR' | 'ADMIN';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
