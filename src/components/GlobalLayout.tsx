"use client";

import style from "@/styles/GlobalLayout.module.css";
import { IBranch } from "@/types/type";
import { ReactNode, useEffect, useMemo, useState } from "react";
import MapDetail from "./MapDetail";
import {
	IoIosArrowBack,
	IoIosArrowDown,
	IoIosArrowForward,
	IoIosArrowUp,
} from "react-icons/io";
import SearchInput from "./SearchBar";
import Filter from "./Filter";
import BranchList from "./BranchList";
import { useDetectMobile } from "@/hooks/useDetectMobile";
import { useMobileStore } from "@/store/useMobileStore";
import { useBranchStore } from "@/store/branchStore";

export default function GlobalLayout({ children }: { children: ReactNode }) {
	const {
		branches,
		selectedBranch,
		searchQuery,
		filter,
		setSelectedBranch,
		fetchBranches,
		setSearchQuery,
		setFilter,
	} = useBranchStore();

	useDetectMobile();
	const isMobile = useMobileStore((state) => state.isMobile);
	const [isNavOpen, setIsNavOpen] = useState(true);
	const onClickNav = () => setIsNavOpen(!isNavOpen);
	const onClickBranch = (branch: IBranch) => setSelectedBranch(branch);
	const filterOption = ["option1", "option2", "option3", "option4"];
	const onClickFilter = (option: string) => {
		filter === option ? setFilter(null) : setFilter(option);
	};

	const filteredBranches = useMemo(() => {
		return useBranchStore.getState().getFilteredBranches();
	}, [branches, searchQuery, filter]);

	const getDisplayBranches = () => {
		if (filteredBranches.length > 0) return filteredBranches;
		if (searchQuery !== "") return []; // 검색어는 있지만 결과 없음
		return branches; // 검색어 없음 -> 전체
	};

	useEffect(() => {
		fetchBranches();
	}, []);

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
						<button className={style.button} onClick={onClickNav}>
							{isNavOpen ? (
								<IoIosArrowDown size={20} />
							) : (
								<IoIosArrowUp size={20} />
							)}
						</button>
						<h3 className={style.branch_num}>
							총 {getDisplayBranches().length} 개 지점
						</h3>
						<BranchList
							branches={getDisplayBranches()}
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
							총 {getDisplayBranches().length} 개 지점
						</h3>
						<BranchList
							branches={getDisplayBranches()}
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
				{children}
				{/* <FilteredBranchesProvider value={filteredBranches}>
				</FilteredBranchesProvider> */}
			</main>
		</div>
	);
}
