import { useBranch } from "@/context/BranchContext";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import style from "@/styles/MapDetail.module.css";
import { IoClose } from "react-icons/io5";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Image from "next/image";
import { useBranchStore } from "@/store/branchStore";

interface MapDetailProps {
	isNavOpen: boolean;
	setIsNavOpen: Dispatch<SetStateAction<boolean>>;
}
export default function MapDetail({ isNavOpen, setIsNavOpen }: MapDetailProps) {
	const { selectedBranch, setSelectedBranch } = useBranchStore();
	const [show, setShow] = useState(false);
	if (!selectedBranch) return;

	useEffect(() => {
		selectedBranch ? setShow(true) : setShow(false);
	}, [selectedBranch]);

	return (
		<div
			className={style.popup}
			style={{
				transform: !show
					? "translateX(-100%)"
					: isNavOpen
						? "translateX(0)"
						: "translateX(-660px)",
			}}
		>
			<div className={style.popup_header}>
				<button
					className="flex items-center justify-center"
					onClick={() => setSelectedBranch(null)}
				>
					<IoClose size={20} />
				</button>
			</div>
			<div className={style.detail_wrap}>
				<Image
					src={selectedBranch.thumb}
					width={300}
					height={140}
					alt={selectedBranch.path}
					className={style.thumb}
				/>
				<h2>{selectedBranch.path}</h2>
				<p>{selectedBranch.address}</p>
				<p>{selectedBranch.traffic}</p>
			</div>
			<button
				className={style.expanded_button}
				onClick={() => setIsNavOpen(!isNavOpen)}
			>
				{isNavOpen ? (
					<IoIosArrowBack size={20} />
				) : (
					<IoIosArrowForward size={20} />
				)}
			</button>
		</div>
	);
}
