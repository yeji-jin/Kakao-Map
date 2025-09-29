# 📚 K-Map (~ING)

## 주요 기능

- **지점 표시**: Kakao Maps SDK를 활용하여 여러 지점을 지도에 마커로 렌더링
- **마커 클릭 이벤트**: 마커 클릭 시 해당 좌표로 이동 + 디테일 팝업 노출
- **전체 지점 표시 (fitBounds)**: 초기 로드 시 모든 지점이 화면에 보이도록 자동 맞춤
- **필터링**: 조건에 맞는 지점만 지도에 표시
- **검색**: 검색조건에 맞는 지점만 지도에 표시

## 🛠 기술 스택

- **Framework**: Next.js (React)
- **UI**: TailwindCSS v4
- **CSS**: module / TailwindCSS v4
- **지도 API**: react-kakao-maps-sdk
- **상태 관리**: React Context + Hooks
- **언어**: TypeScript

## 🛠 TODO

**반응형 최적화**: module code -> tailwind 변경  
**애니메이션 강화**: 마커 클릭 시 하이라이트 애니메이션 추가  
**배포 자동화**: Vercel 설정
