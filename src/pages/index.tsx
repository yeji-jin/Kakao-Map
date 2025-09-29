import Head from "next/head";
import styles from "@/styles/Home.module.css";
import { Inter, Noto_Sans_KR } from "next/font/google";
import KakaoMap from "@/components/KakaoMap";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});
const notoSansKr = Noto_Sans_KR({
	subsets: ["latin"],
	weight: ["400", "500", "700"],
	variable: "--font-noto-sans-kr",
});

export default function Home() {
	return (
		<>
			<Head>
				<title>Project | Map</title>
				<meta name="description" content="Project | Map" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/favicon.ico" />
			</Head>
			<section
				className={`${inter.variable} ${notoSansKr.variable} ${styles.wrapper}`}
			>
				<KakaoMap />
			</section>
		</>
	);
}
