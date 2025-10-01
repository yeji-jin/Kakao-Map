import React from "react";
import Image from "next/image";
import { IBranch } from "@/types/type";
import style from "@/styles/BranchList.module.css";

interface BranchListProps {
	branches: IBranch[];
	onClickBranch: (branch: IBranch) => void;
}
const subwayClassMap: Record<string, string> = {
	"1": style.line1,
	"2": style.line2,
	"3": style.line3,
	"4": style.line4,
	"5": style.line5,
	"6": style.line6,
	"7": style.line7,
	"8": style.line8,
	"9": style.line9,
	신: style.line_shin,
	분: style.line_bun,
};

export default function BranchList({
	branches,
	onClickBranch,
}: BranchListProps) {
	return branches.length > 0 ? (
		<ul>
			{branches.map((branch) => (
				<li key={branch.path} onClick={() => onClickBranch(branch)}>
					<Image
						src={branch.thumb}
						width={300}
						height={140}
						alt={branch.path}
					/>
					<div className="flex flex-col gap-1 text-sm font-bold text-gray-600">
						<h5 className="mt-2.5 text-lg font-bold text-gray-950">
							{branch.path}
						</h5>
						<div className="mt-1 mb-2">
							{branch.subway.map((subway, idx) => (
								<span
									key={idx}
									className={`${subwayClassMap[subway]} ${style.subway}`}
								>
									{subway}
								</span>
							))}
						</div>
						<div>{branch.address}</div>
						<div>{branch.traffic}</div>
						<div>
							{branch.option?.map((opt, idx) => (
								<span key={idx}>{opt}</span>
							))}
						</div>
					</div>
				</li>
			))}
		</ul>
	) : (
		<p className="p-[16px]">검색결과가 없습니다.</p>
	);
}
