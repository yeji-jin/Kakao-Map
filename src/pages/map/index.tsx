import { useMemoStore } from "@/store/memoList";
import { useState } from "react";

export default function PageMap() {
	const [inputValue, setInputValue] = useState<string>("");
	const { memoList, removeMemo, addMemo } = useMemoStore();
	return (
		<div>
			<div className="bg-brand flex h-screen items-center justify-center">
				{/* <h1 className="hover:text-brand text-primary mb:text-red-500 text-3xl font-bold">
					test
				</h1>
				<div className="heading1 flex items-center bg-white p-4 text-2xl text-red-500">
					test
				</div> */}
				{/* memo */}
				<div className="flex flex-col items-center justify-center gap-4">
					<div className="flex w-full flex-col gap-4">
						{memoList.map((e) => (
							<div className="bg-white">
								<div key={e.id}>{e.content}</div>
								<button onClick={() => removeMemo(e.id)}>삭제</button>
							</div>
						))}
					</div>
					<div className="bg-white">
						<input
							type="text"
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
						/>
						<button onClick={() => addMemo(inputValue)}>저장</button>
					</div>
				</div>
			</div>
		</div>
	);
}
