import { z } from "zod";
import { ROLE_LABELS } from "../constants/roles.js";

const userBase = {
  name: z.string().min(2).max(80),
  email: z.string().email(),
  role: z.enum(ROLE_LABELS),
  isActive: z.boolean().optional()
};

export const createUserSchema = z.object({
  body: z.object({
    ...userBase,
    password: z.string().min(8)
  }),
  params: z.object({}),
  query: z.object({})
});

export const updateUserSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80).optional(),
    email: z.string().email().optional(),
    password: z.string().min(8).optional(),
    role: z.enum(ROLE_LABELS).optional(),
    isActive: z.boolean().optional()
  }),
  params: z.object({
    userId: z.string().min(1)
  }),
  query: z.object({})
});
