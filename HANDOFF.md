# HANDOFF: 부경대 RPG

국립부경대학교(Pukyong National University) 대연캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(1순위 추천)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/pknu-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도(2026-12-03): 실제 대연캠퍼스. `tools/site.json` 원점 129.1055E 35.1339N, 범위 129.0955~129.1155, 35.1265~35.1415, 캠퍼스 경계 OSM way 480816518. 건물 2367채(캠퍼스 안 68, 건물 번호 A11, E14 같은 OSM ref 포함). 영어 이름 오타는 `overrides`에서 바로잡음.
- 시작: 용소로 정문 안쪽(-372, 60), 동쪽을 본다(`school.js`).
- 명소(`content/roles.json`): 정문, 백경광장, 대운동장, 잔디광장, 대학가 문화골목(경성대 앞). 역할 이야기 길은 대학본부, 학술정보관, 수산과학관을 거친다. 퀘스트에 수산, 해양 건물 셋(rx) 추가.
- 2026-12-03 KAIST RPG(main cdaf06f)의 캐릭터와 GTA식 놀이를 시립대 RPG(UOS-rpg 59a6cd9) 이식본에서 그대로 복사했다: 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전, 차종(경차, 세단, SUV, 셔틀, 로드스터 등), 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바. 지거국 공용 `gta.js`는 뺐다.

## KAIST에서 온 파일
| 파일 | 내용 |
| --- | --- |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css`, `content/vehicles/distance.json` | KAIST RPG 파일(시립대 이식본). 바꾼 곳은 시작 위치와 저장 키(`SCHOOL.start/yaw/id`), 셔틀 이름, 학교 색(`--c1/--c2`)뿐. KAIST 쪽이 고쳐지면 다시 복사하고 이 차이만 다시 넣는다 |
| `pknu-gta.js` | KAIST 모듈이 기대하는 고리를 부경대 지도로 채움: `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 빈 값, `K.createShuttleRoute`(정류장 7곳, 학술정보관과 가온관 정류장은 OSM의 실제 대연-용당 셔틀 정류장 자리) |
| `pknu-traffic.js` | `window.CampusTraffic`(차 고리 east/west 캠퍼스 순환, north 정문 밖 대학가, research 세종관, clinic 동쪽 C 구역, southwest 공학관, forecourt 대학본부 앞)와 `window.CampusPeople`(보행자 모이는 건물 이름). 고리는 `python3 tools/traffic_loops.py` 결과에서 골랐다(이웃 꼭짓점은 같은 도로 위에 있어야 함) |
| `tests/gta.js` | 차종 넷 이상, 차 뺏기, 운전해서 움직이는지 |

`world.js`, `rpg.js`, `roles.js`, `main.js`, `i18n.js`, `school.js`는 지거국 공용 엔진(지거국 저장소와 같음). 엔진을 고칠 때 학교 이름은 `window.SCHOOL`에서 읽는다.

## 다음 할 일
1. 그래픽: 건물 층수(OSM 값 확인), 수조실험동과 양어장, 바다 쪽 하늘
2. 학식, 길손 대화, 함께 걷기(시립대 `food.js`, `npc.js`, `net.js` 참고)
3. 광안리 바다는 지도 범위 밖(북동 약 2km). 넓히려면 bbox를 늘리고 `fetch_osm.py`, `build_campus.py`
