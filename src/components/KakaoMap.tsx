import { useEffect, useMemo, useRef, useState } from "react";
import { IBranch } from "@/types/type";
import Script from "next/script";
import { CustomOverlayMap, Map } from "react-kakao-maps-sdk";
import style from "@/styles/KakaoMap.module.css";
import { TiMinus, TiPlus } from "react-icons/ti";
import { RiResetLeftFill } from "react-icons/ri";
import { useRouter } from "next/router";
import { useBranchStore } from "@/store/branchStore";

const KAKAO_SDK_URL = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_APP_JS_KEY}&autoload=false`;

type MapProps = {
	onMapCreate?: (map: kakao.maps.Map) => void;
};

const KakaoMap = ({ onMapCreate }: MapProps) => {
	const mapRef = useRef<kakao.maps.Map | null>(null);
	const router = useRouter();
	const [mapCreated, setMapCreated] = useState(false);
	const {
		branches,
		selectedBranch,
		searchQuery,
		filter,
		setSelectedBranch,
		resetFilters,
	} = useBranchStore();
	const mapCenter = { lat: 37.496492494842684, lng: 127.02968746392129 };

	const filteredBranches = useMemo(() => {
		return useBranchStore.getState().getFilteredBranches();
	}, [branches, searchQuery, filter]);

	const displayBranches =
		filteredBranches && filteredBranches.length > 0
			? filteredBranches
			: branches;

	const onClickMarker = (branch: IBranch) => {
		setSelectedBranch(branch);
		if (!mapRef.current) return;
		const [lat, lng] = branch.position;
		mapRef.current.setCenter(new kakao.maps.LatLng(lat, lng));
		mapRef.current.setLevel(2);
	};

	const zoomIn = () =>
		mapRef.current && mapRef.current.setLevel(mapRef.current.getLevel() - 1);
	const zoomOut = () =>
		mapRef.current && mapRef.current.setLevel(mapRef.current.getLevel() + 1);
	const resetMap = () => {
		setSelectedBranch(null);
		resetFilters();
		fitBounds();
	};
	const fitBounds = () => {
		if (!mapRef.current) return;
		const bounds = new kakao.maps.LatLngBounds();
		displayBranches.forEach((branch) => {
			bounds.extend(
				new kakao.maps.LatLng(branch.position[0], branch.position[1]),
			);
		});
		mapRef.current.setBounds(bounds);
	};

	const handleCreate = (mapInstance: kakao.maps.Map) => {
		mapRef.current = mapInstance;
		if (onMapCreate) onMapCreate(mapInstance);
	};

	useEffect(() => {
		if (!mapRef.current) return;
		setTimeout(() => fitBounds(), 10);
	}, [displayBranches]);

	return (
		<>
			<Script src={KAKAO_SDK_URL} strategy="beforeInteractive" />
			<Map
				center={mapCenter}
				key={router.asPath}
				style={{ width: "100%", height: "100%" }}
				ref={mapRef}
				onCreate={(mapInstance) => {
					mapRef.current = mapInstance;
					handleCreate(mapInstance);
					if (displayBranches.length === 0) return;
					if (!mapCreated && displayBranches.length > 0) {
						setTimeout(() => fitBounds(), 10);
						setMapCreated(true);
					}
				}}
			>
				{displayBranches.map((branch, index) => (
					<CustomOverlayMap
						key={index}
						position={{ lat: branch.position[0], lng: branch.position[1] }}
						clickable
					>
						<div
							className={`${style.marker} ${selectedBranch?.path === branch.path ? style.marker_active : ""}`}
							onClick={() => onClickMarker(branch)}
						>
							{branch.path}
						</div>
					</CustomOverlayMap>
				))}
			</Map>
			<div className={style.controller}>
				<button onClick={zoomIn}>
					<TiPlus size={20} />
				</button>
				<button onClick={zoomOut}>
					<TiMinus size={20} />
				</button>
				<button onClick={resetMap}>
					<RiResetLeftFill size={20} />
				</button>
			</div>
		</>
	);
};

export default KakaoMap;
