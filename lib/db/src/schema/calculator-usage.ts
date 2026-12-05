import { integer, pgTable, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const calculatorUsageTable = pgTable("soap_calculator_usage", {
  id: text("id").primaryKey(),
  count: integer("count").notNull().default(0),
});

export const insertCalculatorUsageSchema = createInsertSchema(calculatorUsageTable);
export type InsertCalculatorUsage = z.infer<typeof insertCalculatorUsageSchema>;
export type CalculatorUsage = typeof calculatorUsageTable.$inferSelect;
