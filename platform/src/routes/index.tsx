import { createFileRoute } from "@tanstack/react-router";
import TadarusForm from "#/modules/tadarus/components/tadarus-form";
import { TadarusList } from "#/modules/tadarus/components/tadarus-list";
import { getTadarus } from "#/modules/tadarus/lib/get-tadarus";

export const Route = createFileRoute("/")({
	component: Home,
	loader: getTadarus,
});

function Home() {
	const tadarus = Route.useLoaderData();

	return (
		<>
			<TadarusForm />
			<TadarusList tadarus={tadarus} />
		</>
	);
}
