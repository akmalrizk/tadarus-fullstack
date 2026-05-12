import z from "zod";

export const CreateTadarusSchema = z.object({
	juz: z.number().int().min(1).max(30),
	fromSurah: z.string().min(1),
	toSurah: z.string().min(1)
});