import { create } from "zustand";

interface Memo {
	content: string;
	id: number;
}
interface MemoStore {
	memoList: Memo[];
	addMemo: (val: string) => void;
	removeMemo: (id: number) => void;
}

export const useMemoStore = create<MemoStore>((set) => ({
	memoList: [],
	addMemo: (val) =>
		set((prev) => ({
			memoList: [...prev.memoList, { content: val, id: new Date().getTime() }],
		})),
	removeMemo: (id) =>
		set((prev) => ({
			memoList: prev.memoList.filter((e) => e.id !== id),
		})),
}));
