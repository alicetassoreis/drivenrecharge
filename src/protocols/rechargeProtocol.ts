export type Recharge = {
  id: number;
  phoneId: number;
  amount: number;
  createdAt: Date;
};

export type CreateRechargeData = Omit<Recharge, "id" | "createdAt">;
