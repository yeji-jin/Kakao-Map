import { createContext, useContext, ReactNode } from "react";
import { IBranch } from "@/types/type";

type FilteredBranchesProviderProps = {
	value: IBranch[];
	children: ReactNode;
};

const FilteredBranchesContext = createContext<IBranch[] | null>(null);

export const FilteredBranchesProvider = ({
	value,
	children,
}: FilteredBranchesProviderProps) => (
	<FilteredBranchesContext.Provider value={value}>
		{children}
	</FilteredBranchesContext.Provider>
);

export const useFilteredBranches = () => {
	const context = useContext(FilteredBranchesContext);
	if (context === null) {
		throw new Error("error");
	}
	return context;
};
