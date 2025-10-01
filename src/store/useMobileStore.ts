import { create } from "zustand";

interface IMobileState {
	isMobile: boolean;
	setIsMobile: (value: boolean) => void;
}

export const useMobileStore = create<IMobileState>((set) => ({
	isMobile: false,
	setIsMobile: (value) => set({ isMobile: value }),
}));
