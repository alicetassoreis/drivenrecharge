export type Phone = {
  id: number;
  number: string;
  document: string;
  name: string;
  description: string;
  carrierId: number;
  createdAt: Date;
};

export type CreatePhoneData = Omit<Phone, "id" | "createdAt">;
