import { Hono } from "hono";
import { prisma } from "../../utils/prisma";
import { zValidator } from "@hono/zod-validator";
import { CreateTadarusSchema } from "./schema";

export const tadarusRouter = new Hono()
	.get("/", async (c) => {
		const tadarus = await prisma.tadarus.findMany();
		return c.json(tadarus);
	})
	.post("/", zValidator("json", CreateTadarusSchema), async (c) => {
		const body = c.req.valid("json");

		const newTadarus = await prisma.tadarus.create({
			data: {
				juz: body.juz,
				fromSurah: body.fromSurah,
				toSurah: body.toSurah,
			},
		});

		return c.json(newTadarus);
	})
	.delete("/:id", async (c) => {
		const id = c.req.param("id");

		await prisma.tadarus.delete({
			where: {
				id: Number(id),
			},
		});

		return c.json({ message: "Tadarus Report deleted successfully!" });
	});
