"use client";

import { useBranch } from "@/context/BranchContext";
import style from "@/styles/GlobalLayout.module.css";
import { IBranch } from "@/types/type";
import { ReactNode, useState } from "react";
import MapDetail from "./MapDetail";
import { useMobile } from "@/context/MobileContext";
import { FilteredBranchesProvider } from "@/context/FilteredBranchesContext";
import {
	IoIosArrowBack,
	IoIosArrowDown,
	IoIosArrowForward,
	IoIosArrowUp,
} from "react-icons/io";
import SearchInput from "./SearchBar";
import Filter from "./Filter";
import BranchList from "./BranchList";

export default function GlobalLayout({ children }: { children: ReactNode }) {
	const { branches, selectedBranch, setSelectedBranch } = useBranch();
	const isMobile = useMobile();
	const [isNavOpen, setIsNavOpen] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const [filter, setFilter] = useState<string | null>(null);
	const onClickNav = () => setIsNavOpen(!isNavOpen);
	const onClickBranch = (branch: IBranch) => setSelectedBranch(branch);
	const filterOption = ["option1", "option2", "option3", "option4"];
	const onClickFilter = (option: string) => {
		filter === option ? setFilter(null) : setFilter(option);
	};
	const filteredBranches = branches.filter(
		(branch) =>
			// 검색어 조건
			(searchQuery === "" || branch.path.includes(searchQuery)) &&
			// 필터 선택 조건
			(filter === null || branch.option?.includes(filter)),
	);

	return (
		<div className={style.container}>
			{isMobile ? (
				<>
					<div className={style.search_wrap}>
						<SearchInput
							value={searchQuery}
							onChange={setSearchQuery}
							className={style.input_wrap}
						/>
					</div>
					{/* filter */}
					<Filter
						selectedBranch={selectedBranch}
						filter={filter}
						filterOption={filterOption}
						onClickFilter={onClickFilter}
					/>
					{/* list */}
					<section
						className={style.list_container}
						style={{
							transform: !isNavOpen ? "translateY(100%)" : "translateY(0)",
						}}
					>
						{/* trigger btn */}
						{!selectedBranch && (
							<button className={style.button} onClick={onClickNav}>
								{isNavOpen ? (
									<IoIosArrowDown size={20} />
								) : (
									<IoIosArrowUp size={20} />
								)}
							</button>
						)}
						<h3 className={style.branch_num}>
							총{" "}
							{filteredBranches.length > 0
								? filteredBranches.length
								: branches.length}{" "}
							개 지점
						</h3>
						<BranchList
							branches={
								filteredBranches.length > 0 ? filteredBranches : branches
							}
							onClickBranch={onClickBranch}
						/>
					</section>
				</>
			) : (
				<div className={`${style.header} ${isNavOpen ? "" : style.close}`}>
					<div className={style.search_wrap}>
						<SearchInput
							value={searchQuery}
							onChange={setSearchQuery}
							className={style.input_wrap}
						/>
					</div>
					{/* list */}
					<section className={style.list_container}>
						<h3 className={style.branch_num}>
							총{" "}
							{filteredBranches.length > 0
								? filteredBranches.length
								: branches.length}{" "}
							개 지점
						</h3>
						<BranchList
							branches={
								filteredBranches.length > 0 ? filteredBranches : branches
							}
							onClickBranch={onClickBranch}
						/>
					</section>
					{/* filter */}
					<Filter
						selectedBranch={selectedBranch}
						filter={filter}
						filterOption={filterOption}
						onClickFilter={onClickFilter}
					/>
					{/* trigger btn */}
					{!selectedBranch && (
						<button className={style.button} onClick={onClickNav}>
							{isNavOpen ? (
								<IoIosArrowBack size={20} />
							) : (
								<IoIosArrowForward size={20} />
							)}
						</button>
					)}
				</div>
			)}
			{/* MapDetailModal */}
			{selectedBranch && (
				<MapDetail isNavOpen={isNavOpen} setIsNavOpen={setIsNavOpen} />
			)}
			{/* Map */}
			<main className={style.main}>
				<FilteredBranchesProvider value={filteredBranches}>
					{children}
				</FilteredBranchesProvider>
			</main>
		</div>
	);
}
