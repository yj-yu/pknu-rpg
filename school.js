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
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#004a98");
document.documentElement.style.setProperty("--c2", "#00a0e9");
