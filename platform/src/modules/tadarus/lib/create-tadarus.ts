import type { Tadarus } from "../types";

export async function createTadarus(
	juz: number,
	fromSurah: string,
	toSurah: string,
): Promise<Tadarus> {
	const response = await fetch("http://localhost:8000/tadarus", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ juz, fromSurah, toSurah }),
	});
	const data = await response.json();
	return data;
}
