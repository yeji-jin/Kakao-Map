import { create } from "zustand";
import { IBranch } from "@/types/type";

interface IBranchState {
	branches: IBranch[];
	selectedBranch: IBranch | null;
	searchQuery: string;
	filter: string | null;

	setSearchQuery: (query: string) => void;
	setFilter: (filter: string | null) => void;
	setSelectedBranch: (branch: IBranch | null) => void;
	fetchBranches: () => Promise<void>;
	getFilteredBranches: () => IBranch[];
	resetFilters: () => void;
}

export const useBranchStore = create<IBranchState>((set, get) => ({
	branches: [],
	searchQuery: "",
	filter: null,
	filteredBranches: [],
	selectedBranch: null,

	setSearchQuery: (query) => set({ searchQuery: query }),
	setFilter: (filter) => set({ filter }),
	setSelectedBranch: (branch) => set({ selectedBranch: branch }),
	getFilteredBranches: () => {
		const { branches, searchQuery, filter } = get();
		return branches.filter(
			(branch) =>
				(searchQuery === "" || branch.path.includes(searchQuery)) &&
				(filter === null || branch.option?.includes(filter)),
		);
	},
	fetchBranches: async () => {
		try {
			const res = await fetch("/locations.json");
			const data: IBranch[] = await res.json();
			set({ branches: data });
		} catch (err) {
			console.error("fetchBranches error:", err);
		}
	},
	resetFilters: () => {
		set({ searchQuery: "", filter: null, selectedBranch: null });
	},
}));
