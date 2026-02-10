import * as repository from "../repositories/summaryRepository";
import { SummaryResponse, SummaryPhone } from "../protocols/summaryProtocol";
import { Recharge } from "../protocols/rechargeProtocol";

type SummaryRow = {
  id: number;
  number: string;
  document: string;
  name: string;
  description: string;
  carrierId: number;
  carrierName: string;
  carrierCode: number;
  rechargeId: number | null;
  amount: number | null;
  rechargeCreatedAt: Date | null;
};

export async function getSummary(document: string): Promise<SummaryResponse> {
  const result = await repository.getSummary(document);

  const phonesMap = new Map<number, SummaryPhone>();

  result.rows.forEach((row: SummaryRow) => {
    if (!phonesMap.has(row.id)) {
      phonesMap.set(row.id, {
        id: row.id,
        number: row.number,
        document: row.document,
        name: row.name,
        description: row.description,
        carrier: {
          id: row.carrierId,
          name: row.carrierName,
          code: row.carrierCode,
        },
        recharges: [],
      });
    }

    if (row.rechargeId) {
      const recharge: Recharge = {
        id: row.rechargeId,
        phoneId: row.id,
        amount: Number(row.amount),
        createdAt: row.rechargeCreatedAt!,
      };

      phonesMap.get(row.id)!.recharges.push(recharge);
    }
  });

  return {
    document,
    phones: Array.from(phonesMap.values()),
  };
}
