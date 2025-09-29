import GlobalLayout from "@/components/GlobalLayout";
import { BranchProvider } from "@/context/BranchContext";
import { MobileProvider } from "@/context/MobileContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
	return (
		<BranchProvider>
			<MobileProvider>
				<GlobalLayout>
					<Component {...pageProps} />;
				</GlobalLayout>
			</MobileProvider>
		</BranchProvider>
	);
}
