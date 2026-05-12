import useTadarusForm from "../hooks/use-tadarus-form";

export default function TadarusForm() {
	const {
		tadarusJuz,
		tadarusFromSurah,
		tadarusToSurah,
		handleChangeTadarusJuz,
		handleChangeTadarusFromSurah,
		handleChangeTadarusToSurah,
		handleCreateTadarus,
	} = useTadarusForm();

	return (
		<div>
			<input
				type="number"
				min={1}
				max={30}
				placeholder="Juz"
				value={tadarusJuz}
				onChange={handleChangeTadarusJuz}
			/>
			<input
				placeholder="From Surah"
				value={tadarusFromSurah}
				onChange={handleChangeTadarusFromSurah}
			/>
			<input
				placeholder="To Surah"
				value={tadarusToSurah}
				onChange={handleChangeTadarusToSurah}
			/>
			<button type="button" onClick={handleCreateTadarus}>
				Input Tadarus Report
			</button>
		</div>
	);
}
