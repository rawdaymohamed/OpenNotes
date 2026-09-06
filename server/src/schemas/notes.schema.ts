import { z } from "zod";
export const createNoteSchema = z.object({
  title: z.string().trim().min(1).max(40),
  content: z.string().optional(),
});
export const updateNoteSchema = z.object({
  title: z.string().trim().min(1).max(40).optional(),
  content: z.string().optional(),
});
