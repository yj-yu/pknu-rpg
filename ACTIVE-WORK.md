# ACTIVE-WORK

## QA-001 / RIG-004 P0 — 2026-12-06, verify
- 기준 main `3020f4c3a82d0ed59dfb7936b579cf97b8273fa1`, 열린 PR 0, 허브 games.json 34개. 부경대 main 3020f4c3 [QA 47637097011](https://github.com/yj-yu/pknu-rpg/actions/runs/47637097011): server 36/37, room.test.js:238의 claim 응답 ok undefined로 실패, 아바타/옷장 skipped, 실제 PC/모바일 E/터치 정차 승하차 PASS(117.88m, landed/blocked=false/occupied=false). [Pages 47637097010](https://github.com/yj-yu/pknu-rpg/actions/runs/47637097010) 성공(마지막 확인 배포 SHA 3020f4c3, QA 실패와 별개). 금오공대 [QA 47637086958](https://github.com/yj-yu/kumoh-rpg/actions/runs/47637086958) 서버/아바타/옷장/승하차 단계 성공, [Pages 47637086851](https://github.com/yj-yu/kumoh-rpg/actions/runs/47637086851) 성공. 공용 기존 실제 경북대 차량 47595076931 성공, 템플릿 Pages 47633972864 skipped.
- 공용/부경대 동일 room.test.js 원본 blob 361110b4: 기존 테스트가 다음 메시지를 무조건 claim 응답으로 해석. 서버는 100ms tick에서 상태 메시지도 전송. 실제 실패 패킷 본문 로그 없음; 원인 후보를 Node EventEmitter로 재현(상태 먼저 도착 시 원래 단언 실패). 전송 전 이벤트 구독 및 claim 종류 필터, 실제 응답의 종류/차량/성공/소유자 전부 엄격 비교. close/abort 포함 7개 모의 시나리오 통과(Node 22), 수정 전체 파일의 import/import.meta 제거 후 JS 구문 검사 통과. 새 회귀도 추가. 변경 blob `6a4e6c390efe587fca27c46e3bac1ed2b185dfc4`, 변경 커밋은 본 파일과 같은 Git commit 참조.
- 보호: 실제 서버/게임 코드, 저장/지도/차량/캐릭터/워크플로/스케줄 무변경. 로컬 ws 의존성 및 GitHub DNS 제약으로 실제 서버 통합/새 브라우저 미실행. 다음 한 가지: 부경대 기존 QA의 서버 38개 및 실제 아바타/차량 결과 확인, 실패면 실제 로그로 재진단. 실기기 FPS, 주행/점프, 실제 두 플레이어 게임 미검증. 신규 검사 전 다른 대학 전파 보류. 새 세션 초기화 주장 없음.

## 학교 콘텐츠/지도 — 2026-12-07
- 기준 main 63d5c43019f3ececb407ec90f188a0bc65a67a94, 열린 PR 0, 기존 Pages 및 캐릭터/차량 QA 성공 확인. C21 5층/20.2m 추정 보정, 지도 재생성 override 동기화, 바다 과학 체험 준비팀 5단계(기본 단계 40 XP씩 + 완료 180 XP), 장소 대사 3개와 운세 수집 카드 1개. 기존 엔진/테스트/저장키 불변. 출처 docs/CONTENT.md.
- 정적 JSON 구조/동선/보존 검사 39개 통과. 건물 2367개, 도로 1335개, 기존 지형/윤곽 보존. 실제 새 배포/브라우저/FPS 미검증. 다음: C15 신축 건물의 허가된 윤곽/높이와 정밀 외관 확보 후 추가. Mapillary 및 Blender 미사용.
