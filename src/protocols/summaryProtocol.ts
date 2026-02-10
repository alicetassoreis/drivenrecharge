import { Carrier } from "./carrierProtocol";
import { Recharge } from "./rechargeProtocol";

export type SummaryPhone = {
  id: number;
  number: string;
  document: string;
  name: string;
  description: string;
  carrier: Carrier;
  recharges: Recharge[];
};

export type SummaryResponse = {
  document: string;
  phones: SummaryPhone[];
};
