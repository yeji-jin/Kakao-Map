"use client";

import {
	createContext,
	useContext,
	useState,
	useEffect,
	ReactNode,
} from "react";
import { useMediaQuery } from "react-responsive";

interface IMobileProviderProps {
	children: ReactNode;
}
const MobileContext = createContext(false);

export function MobileProvider({ children }: IMobileProviderProps) {
	const [isMobile, setIsMobile] = useState(false);
	const mobile = useMediaQuery({ query: "(max-width:800px)" });

	useEffect(() => {
		setIsMobile(mobile);
	}, [mobile]);

	return (
		<MobileContext.Provider value={isMobile}>{children}</MobileContext.Provider>
	);
}

export function useMobile() {
	return useContext(MobileContext);
}
