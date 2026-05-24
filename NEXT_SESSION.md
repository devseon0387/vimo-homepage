# 비모 홈페이지 — 다음 세션 픽업 노트

> 마지막 작업: 2026-05-04 · 마스터 포트폴리오 페이지 목업

## 어디까지 했나

**Lusion 스타일 마스터 포트폴리오 페이지 목업** 만드는 중.
참조: https://lusion.co/projects/of_the_oak

### 작업한 파일
- `app/lab/master/page.tsx` — 라우트
- `components/lab/MasterPortfolioMockup.tsx` — 메인 컴포넌트
- `package.json` — `lenis` 추가됨

### 라이브 URL
- 데스크톱: `http://localhost:4000/lab/master`
- 프로덕션 미배포

### 구현된 것
1. **Lenis 가로 lerp 스크롤** (lerp 0.08, snap 없음, 연속 흐름)
2. **4 슬라이드 구조**:
   - §1 인트로 (좌: 메타·SERVICES·LINKS·CTA / 우: 16:10 메인 영상)
   - §2 거대 타이포 *"ISN'T JUST A WEBSITE"* + 3:4 컨셉 영상
   - §3 풀스크린 영상 + 좌하단 캡션
   - §4 결과 메트릭(카운터) + 16:9 인터뷰 영상
3. **5가지 디테일 애니메이션**:
   - 상단 marquee (30초 무한 루프)
   - Letter-by-letter 텍스트 reveal (cubic-bezier easing)
   - 슬라이드별 패럴랙스 (텍스트·영상 다른 속도)
   - 영상 placeholder 스크롤 연동 scale·opacity
   - 숫자 카운터 (in-view 발화, 2.3M / 47)
   - 호버·tap 마이크로 인터랙션
   - 재생 아이콘 호흡 애니메이션 (2.6초)
4. **인디케이터**: 점 4개 + 연속 진행 바 + % 카운터
5. **모바일 fallback 미구현** (다음 세션 과제)

### 영상은 모두 placeholder
실제 mp4·webm 인코딩은 아직 안 함. 본인이 *컷편집 후 영상 자료 준비* 후 진행.

## 다음 세션 시작점

### 1. 우선순위 미정 결정사항
- [ ] 첫 마스터 포트폴리오 = 어느 비모 작업?
- [ ] 슬라이드 개수 (4개 유지? 6~8개로 확장?)
- [ ] 영상 호스팅 (Supabase Storage / Cloudflare R2 / Cloudinary)
- [ ] 데이터 저장 (하드코딩 v1 / Supabase `master_portfolios` 테이블)
- [ ] 모바일 처리 (가로 스와이프 / 세로 스크롤 자동 변경)

### 2. 기술 결정 확정 (이전 세션)
- ✓ 코덱: **WebM (VP9) + MP4 (H.264) 폴백** 둘 다 인코딩
- ✓ ffmpeg 명령어:
  ```
  # WebM (VP9) — 30~40% 더 가벼움
  ffmpeg -i input.mov -c:v libvpx-vp9 -crf 31 -b:v 0 \
    -an -vf "scale=1920:-2" -row-mt 1 -tile-columns 2 output.webm

  # MP4 (H.264) — 폴백
  ffmpeg -i input.mov -c:v libx264 -crf 22 -preset slow \
    -movflags +faststart -an -vf "scale=1920:-2" -pix_fmt yuv420p output.mp4
  ```
- ✓ HTML 패턴:
  ```html
  <video autoplay muted loop playsInline preload="metadata" poster="thumb.jpg">
    <source src="clip.webm" type="video/webm">
    <source src="clip.mp4" type="video/mp4">
  </video>
  ```

### 3. 코드 다음 단계 후보
- VideoPlaceholder를 진짜 `<video>` 컴포넌트로 교체
- IntersectionObserver로 viewport 인식 재생/일시정지
- 모바일 세로 스크롤 fallback 레이아웃
- 슬라이드 간 마스크 와이프 전환 (요청 시)
- 커서 따라 영상이 미세 기울기 (Lusion 디테일)

### 4. 미정 콘텐츠
실제 마스터 포트폴리오 1편 결정 시 필요:
- 영상 5~10개 (인트로·컨셉·풀스크린·디테일·인터뷰·엔딩)
- 정지 이미지 2~3장
- 카피 (제목·설명·서비스·결과 메트릭)

## 참조

- Lusion of_the_oak: https://lusion.co/projects/of_the_oak
- Active Theory 케이스 스터디 패턴
- Lenis docs: https://github.com/darkroomengineering/lenis
- 프로젝트 메인: 비모 홈페이지 (Next.js 16, 포트 4000)
