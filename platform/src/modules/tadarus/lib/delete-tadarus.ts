export async function deleteTadarus(id: number) {
	try {
		const response = await fetch(`http://localhost:8000/tadarus/${id}`, {
			method: "DELETE",
		});
		if (!response.ok) {
			throw new Error("Failed to delete Tadarus report");
		}
	} catch (error) {
		console.error(error);
		throw error;
	}
}
