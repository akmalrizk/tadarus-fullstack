import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { tadarusRouter } from "./modules/tadarus/router.js";
import { cors } from "hono/cors";

const app = new Hono().use(cors()).route("/tadarus", tadarusRouter);

serve(
	{
		fetch: app.fetch,
		port: 8000,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port}`);
	},
);
