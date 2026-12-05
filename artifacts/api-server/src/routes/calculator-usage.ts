import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, calculatorUsageTable } from "@workspace/db";
import { GetCalculatorUsageResponse, RecordCalculatorUsageResponse } from "@workspace/api-zod";

const router: IRouter = Router();
const CALCULATOR_ID = "cold-process-soap";
const STARTING_BASELINE = 1017;

router.get("/calculator-usage", async (_req, res): Promise<void> => {
  const [usage] = await db
    .select({ count: calculatorUsageTable.count })
    .from(calculatorUsageTable)
    .where(eq(calculatorUsageTable.id, CALCULATOR_ID))
    .limit(1);

  res.json(GetCalculatorUsageResponse.parse({ count: usage?.count ?? STARTING_BASELINE }));
});

router.post("/calculator-usage", async (_req, res): Promise<void> => {
  const [usage] = await db
    .insert(calculatorUsageTable)
    .values({ id: CALCULATOR_ID, count: STARTING_BASELINE + 1 })
    .onConflictDoUpdate({
      target: calculatorUsageTable.id,
      set: { count: sql`${calculatorUsageTable.count} + 1` },
    })
    .returning({ count: calculatorUsageTable.count });

  res.json(RecordCalculatorUsageResponse.parse({ count: usage.count }));
});

export default router;
