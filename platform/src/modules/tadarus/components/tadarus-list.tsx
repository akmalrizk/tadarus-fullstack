import type { Tadarus } from "../types";
import TadarusCard from "./tadarus-card";

interface TadarusProps {
    tadarus: Tadarus[]
}

export function TadarusList({ tadarus }: TadarusProps) {
		return (
			<div>
				{tadarus.map((tadarus) => {
					return <TadarusCard key={tadarus.id} {...tadarus} />;
				})}
			</div>
		);
	}
