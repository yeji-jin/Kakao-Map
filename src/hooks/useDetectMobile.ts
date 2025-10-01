import { useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import { useMobileStore } from "../store/useMobileStore";

export function useDetectMobile() {
	const setIsMobile = useMobileStore((state) => state.setIsMobile);
	const isMobileQuery = useMediaQuery({ query: "(max-width:800px)" });

	useEffect(() => {
		setIsMobile(isMobileQuery);
	}, [isMobileQuery, setIsMobile]);
}
