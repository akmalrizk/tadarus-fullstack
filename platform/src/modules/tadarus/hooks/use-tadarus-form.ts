import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { createTadarus } from "../lib/create-tadarus";

type InputEvent = React.ChangeEvent<HTMLInputElement>;

export default function useTadarusForm() {
	const router = useRouter();
	const [tadarusJuz, setTadarusJuz] = useState(1);
	const [tadarusFromSurah, setTadarusFromSurah] = useState("");
	const [tadarusToSurah, setTadarusToSurah] = useState("");

	function handleChangeTadarusJuz(e: InputEvent) {
		const value = Number(e.target.value);
		setTadarusJuz(value);
	}

	function handleChangeTadarusFromSurah(e: InputEvent) {
		const value = e.target.value;
		setTadarusFromSurah(value);
	}

	function handleChangeTadarusToSurah(e: InputEvent) {
		const value = e.target.value;
		setTadarusToSurah(value);
	}

	async function handleCreateTadarus() {
		await createTadarus(tadarusJuz, tadarusFromSurah, tadarusToSurah);
		await router.invalidate();
		setTadarusJuz(1);
		setTadarusFromSurah("");
		setTadarusToSurah("");
	}
	return {
		tadarusJuz,
		tadarusFromSurah,
		tadarusToSurah,
		handleChangeTadarusJuz,
		handleChangeTadarusFromSurah,
		handleChangeTadarusToSurah,
		handleCreateTadarus,
	};
}
