import { z } from "zod";

const recordBody = z.object({
  amount: z.number().positive(),
  type: z.enum(["income", "expense"]),
  category: z.string().min(2).max(50),
  date: z.string().datetime(),
  notes: z.string().max(300).optional().default("")
});

export const createRecordSchema = z.object({
  body: recordBody,
  params: z.object({}),
  query: z.object({})
});

export const updateRecordSchema = z.object({
  body: recordBody.partial(),
  params: z.object({
    recordId: z.string().min(1)
  }),
  query: z.object({})
});

export const listRecordSchema = z.object({
  body: z.object({}),
  params: z.object({}),
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    type: z.preprocess((value) => {
      if (typeof value === "string" && value.trim() === "") return undefined;
      return value;
    }, z.enum(["income", "expense"]).optional()),
    category: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    search: z.string().optional()
  })
});
