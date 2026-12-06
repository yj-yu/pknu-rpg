/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   지도는 국립부경대학교 대연캠퍼스(OSM). start 는 용소로 정문 안쪽, yaw 는 동쪽(캠퍼스 안)을 본다. */
window.SCHOOL = {
 "id": "pknu",
 "short": [
  "부경대",
  "PKNU"
 ],
 "full": [
  "국립부경대학교",
  "Pukyong National University"
 ],
 "campus": [
  "대연캠퍼스",
  "Daeyeon campus"
 ],
 "start": [
  -372,
  60
 ],
 "yaw": 1.5708,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "백경광장 단골",
   "Baekgyeong Plaza Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "부경대 전설",
   "PKNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "sea",
   "t": [
    "수산, 해양 건물 세 곳 둘러보기",
    "Visit three fisheries and ocean buildings"
   ],
   "rx": "수산|해양|양어장|수조",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "lib",
   "t": [
    "도서관 찾아가기",
    "Visit the library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "lab",
   "t": [
    "연구동 세 곳 둘러보기",
    "Visit three research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "food",
   "t": [
    "교내 식당, 카페 찾기",
    "Find a place to eat on campus"
   ],
   "kind": "food",
   "goal": 1,
   "xp": 60
  },
  {
   "id": "club",
   "t": [
    "학생회관이나 체육관 들르기",
    "Drop by the student center or gym"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 2곳",
    "2 admin buildings"
   ],
   "kind": "admin",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 3곳",
    "3 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "qsci",
   "t": [
    "자연과학 건물 3곳",
    "3 natural science buildings"
   ],
   "rx": "자연과학|과학관|생명|화학|물리",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#004a98");
document.documentElement.style.setProperty("--c2", "#00a0e9");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#005bac",
  "accent": "#7fd3ff"
 },
 "mascot": {
  "kind": "whale",
  "count": 6,
  "name": [
   "백경이와 뿌공이",
   "Baekgyeongi and Ppugongi"
  ],
  "about": [
   "부경대 상징 향유고래 백경이와 부산 갈매기 뿌공이가 함께 캠퍼스를 누벼요.",
   "Baekgyeongi the sperm whale, Pukyong's symbol, roams campus with Ppugongi the Busan seagull."
  ],
  "source": "https://www.metroseoul.co.kr/article/20220804500266",
  "cast": [
   {
    "kind": "whale",
    "name": [
     "백경이",
     "Baekgyeongi"
    ]
   },
   {
    "kind": "seagull",
    "name": [
     "뿌공이",
     "Ppugongi"
    ]
   }
  ],
  "emoji": "🐋"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-394, 63], "name": ["부경대학교 정문", "PKNU Main Gate"], "plate": ["국립부경대학교", "PUKYONG NATIONAL UNIVERSITY"], "about": ["대연캠퍼스 용소로 쪽 입구는 문 구조물 없이 열려 있어요. 분리대 화단과 낮은 이름돌, 오른쪽 대나무 숲이 보여요.", "The Daeyeon campus entrance off Yongso-ro is open with no gate frame: a planted median, a low name stone and a bamboo grove on the right."], "snap": 40, "w": 8, "parts": [{"t": "box", "s": [5, 1.3, 1], "p": [-11, 0.65, 1], "c": "#cfcbc1", "r": [0, 0, 0]}, {"t": "plate", "s": [4.0, 0.546], "p": [-11, 0.7150000000000001, 1.52], "bg": "#cfcbc1", "fg": "#123f7a", "ry": 0}, {"t": "ball", "s": [1.5, 1], "p": [0, 0.8999999999999999, 3], "c": "#3d6b3f", "k": [1.3, 0.7, 1]}, {"t": "ball", "s": [1.3, 1], "p": [0, 0.78, 7], "c": "#3d6b3f", "k": [1.3, 0.7, 1]}, {"t": "box", "s": [12, 1.4, 0.5], "p": [14, 0.7, 0], "c": "#a9aaa6"}]},
 {"id": "woongbi", "kind": "obelisk", "at": [-109.6, 30.8], "name": ["웅비탑", "Woongbi Tower"], "about": ["창학 100주년을 기념해 2024년에 세운 14미터 탑이에요.", "A 14-meter tower raised in 2024 for the 100th anniversary of the school's founding."], "h": 11, "r": 1.3, "color": "#dcdad3"},
 {"id": "baekgyeong", "kind": "sculpture", "at": [-233.7, 155], "name": ["백경탑", "Baekgyeong Tower"], "about": ["부경대의 흰 고래 백경을 기리는 탑.", "A tower named for Baekgyeong, PKNU's white whale."], "style": "ring", "h": 6},
 {"id": "baekgyeong_plaza", "kind": "rock", "at": [-140, -55], "w": 5.5, "h": 2.4, "color": "#9a9589", "name": ["백경광장", "Baekgyeong Plaza"], "plate": ["백경광장", "BAEKGYEONG PLAZA"], "about": ["대학본부, 웅비관과 청운관 사이에 펼쳐진 대연캠퍼스 중심 녹지 광장이에요.", "The central green plaza of Daeyeon Campus between the Administration Building, Ungbi Hall, and Cheongun Center."]},
 {"id": "walker_house", "kind": "stele", "at": [-151, -141], "w": 2.2, "h": 2.8, "color": "#4e5258", "name": ["워커하우스 기념비", "Walker House Monument"], "plate": ["워커하우스", "WALKER HOUSE"], "about": ["한국전쟁 당시 미8군 사령관 워커 장군이 지휘소로 사용한 1950년 건립 역사 건물(A17) 앞 기념비예요.", "A commemorative stele in front of Walker House (A17), built in 1950 and used as Gen. Walton Walker's Eighth Army command post during the Korean War."]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ loop: "east", name: ["교내 순환 셔틀", "Campus loop shuttle"], stops: [
    ["gate", "정문", "Main Gate", null, [-380, 62], 3.5],
    ["hq", "대학본부", "Administration Building", "대학본부", null, 3.5],
    ["lib", "학술정보관", "Academic Information Hall", null, [-176, 227], 3.5],
    ["eng", "공학1관", "College of Engineering 1", "공학1관", null, 3.5],
    ["dorm", "행복기숙사", "Happy Dormitory", null, [5, 240], 3.5],
    ["fish", "수산과학관", "College of Fisheries Science", "수산과학관", null, 3.5],
    ["gaon", "가온관", "Gaon Building", null, [-100, 60], 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["돼지국밥", "Pork and rice soup", "🍲", 1.14, 190], ["어묵탕", "Fish cake soup", "🍢", 1.16, 120]];

/* 화면(공용 갈래 줄 campus-dock.js): 학교 대표 기능을 아래 줄에 바로 꺼내 둔다 */
window.SCHOOL.ui = Object.assign({ pin: ["fishing"] }, window.SCHOOL.ui || {});
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 위키백과(구 본관 철거 뒤 새 본관), 대학저널 2014년 인문사회경영관 준공 기사(14층, 새 랜드마크), 아주경제 2024년 수산과학관 14층 증축 기사, 위키미디어 공용 사진 목록. 70~80년대 강의동은 콘크리트와 벽돌, 고층 새 건물은 유리와 화강석(재질 서술 자료는 적음) 로드뷰(2026-12-04): 웅비관은 연회색 석재판과 타일 5층, 기둥 사이 창, 회색 돌출 현관.
window.SCHOOL.facades = { mix: {stone:.45, ribbon:.35, glass:.1, brick:.1}, names: [["대학본부", "stone"], ["학술정보관", "stone"], ["인문사회경영관|창의관|가온관|미래관|수산과학관", "glass"], ["해양공동연구관|장영실관", "stone"], ["행복기숙사|세종[12]관", "dorm"], ["워커하우스", "brick"]], tint: {stone:"#e8e4de"} };
