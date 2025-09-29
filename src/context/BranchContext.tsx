import { createContext, useContext, useState, useEffect } from "react";
import { IBranch } from "@/types/type";

interface BranchContextProps {
	branches: IBranch[];
	selectedBranch: IBranch | null;
	setSelectedBranch: (branch: IBranch | null) => void;
}

const BranchContext = createContext<BranchContextProps | undefined>(undefined);

export function BranchProvider({ children }: { children: React.ReactNode }) {
	const [branches, setBranches] = useState<IBranch[]>([]);
	const [selectedBranch, setSelectedBranch] = useState<IBranch | null>(null);

	useEffect(() => {
		fetch("/locations.json")
			// fetch("/mock.json")
			.then((res) => res.json())
			.then((data) => setBranches(data));
	}, []);

	return (
		<BranchContext.Provider
			value={{ branches, selectedBranch, setSelectedBranch }}
		>
			{children}
		</BranchContext.Provider>
	);
}
export function useBranch() {
	const context = useContext(BranchContext);
	if (!context) {
		throw new Error("useBranch error");
	}
	return context;
}
