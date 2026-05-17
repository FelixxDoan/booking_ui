export type Service = {
    isActive: boolean;
    id: string;
    code: string;
    name: string;
    subject: string;
    description: string | null;
    durationMinutes: number;
    price: string;
    level: string;
    mode: string;
};

export type CreateServicePayload = {
  code: string;
  name: string;
  subject: string;
  description?: string | null;
  durationMinutes: number;
  price: number | string;
  level: string;
  mode: string;
  isActive?: boolean;
};

export type UpdateServicePayload = Partial<CreateServicePayload>;