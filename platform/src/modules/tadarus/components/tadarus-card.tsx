interface TadarusCardProps {
	juz: number;
	fromSurah: string;
	toSurah: string;
}

export default function TadarusCard({
	juz,
	fromSurah,
	toSurah,
}: TadarusCardProps) {
	return (
		<div>
			Juz {juz} from Surah {fromSurah} to Surah {toSurah}
		</div>
	);
}
