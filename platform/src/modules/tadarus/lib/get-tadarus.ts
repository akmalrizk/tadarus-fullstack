import type { Tadarus } from "../types";

export async function getTadarus(): Promise<Tadarus[]> {
	try {
		const response = await fetch("http://localhost:8000/tadarus");
		const data = await response.json();
		return data;
	} catch (error) {
		console.error(error);
	}

	return [];
}
