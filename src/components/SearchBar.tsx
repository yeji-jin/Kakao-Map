import Link from "next/link";
import { IoSearchOutline } from "react-icons/io5";
import { TiDelete } from "react-icons/ti";

interface ISearchInputProps {
	value: string;
	onChange: (value: string) => void;
	className?: string;
}

export default function SearchInput({
	value,
	onChange,
	className,
}: ISearchInputProps) {
	return (
		<>
			<h1 className="text-2xl font-bold">
				<Link href={"/"}>📚 K-Map</Link>
			</h1>
			<div className={className}>
				<input
					type="text"
					placeholder="검색해보세요"
					value={value}
					onChange={(e) => onChange(e.target.value)}
				/>
				{value === "" ? (
					<button>
						<IoSearchOutline size={24} />
					</button>
				) : (
					<button onClick={() => onChange("")}>
						<TiDelete size={24} />
					</button>
				)}
			</div>
		</>
	);
}
