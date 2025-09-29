import React from "react";
import { IBranch } from "@/types/type";
import style from "@/styles/Filter.module.css";

interface IFilterProps {
	selectedBranch?: IBranch | null;
	filter: string | null;
	filterOption: string[];
	onClickFilter: (content: string) => void;
}
export default function Filter({
	selectedBranch,
	filter,
	filterOption,
	onClickFilter,
}: IFilterProps) {
	return (
		<div
			className={`${style.filter_container} ${selectedBranch ? style.hide : ""}`}
		>
			<ul>
				{filterOption.map((content) => (
					<li key={content}>
						<button
							className={`${content === filter ? style.filter_active : ""}`}
							onClick={() => onClickFilter(content)}
						>
							{content}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}
