const BAND_INFO = {
  name: "Mrs. GREEN APPLE",
  nameJp: "ミセスグリーンアップル",
  formedYear: "2013",
  activePeriod: "2013 – 현재",
  genre: "록 / 팝 록",
  label: "EMI Records (유니버설 뮤직)",
  intro:
    "청춘, 희망, 사랑과 갈등을 경쾌한 멜로디에 담아내는 일본의 3인조 록 밴드.",
  description:
    "2013년 도쿄 결성. 감성적이면서도 힘 있는 사운드와 시적인 가사로 일본 음악 씬의 중심에 섰다. 2020년 멤버 교체 후 3인조로 재정비, 2022년 활동 재개 이후 도쿄돔 공연과 월드 투어로 영향력을 넓히고 있다.",
};

/* 2. 멤버 */
const MEMBERS = [
  {
    id: "omori",
    name: "大森元貴",
    nameRo: "오모리 모토키",
    position: "Vocal & Guitar",
    photo: "img/omori.jpg",
    intro:
      "보컬리스트이자 작곡가. 압도적인 보컬과 시적인 가사로 청춘을 그린다.",
    birthdate: "1996.09.14",
    instrument: "보컬, 기타",
    features: "몽환적이면서도 힘 있는 보이스. 대부분의 곡을 작사·작곡.",
    activities: "밴드의 모든 방향성을 이끄는 중심 멤버.",
  },
  {
    id: "wakai",
    name: "若井滉斗",
    nameRo: "와카이 히로토",
    position: "Guitar (Leader)",
    photo: "img/wakai.jpg",
    intro: "기타리스트. 섬세한 테크닉과 폭발적인 솔로가 특징.",
    birthdate: "1996.02.24",
    instrument: "기타",
    features: "정확하고 감각적인 플레이. 감정선을 기타로 표현.",
    activities: "라이브 즉흥 연주로 기타 팬들의 지지를 받는다.",
  },
  {
    id: "fujisawa",
    name: "藤澤涼架",
    nameRo: "후지사와 료카",
    position: "Keyboards",
    photo: "img/fujisawa.jpg",
    intro: "키보디스트. 풍성한 코드와 멜로디로 사운드에 색을 입힌다.",
    birthdate: "1996.10.19",
    instrument: "피아노, 신디사이저",
    features: "클래식 피아노 기반의 탄탄한 연주력과 신스 다루기.",
    activities: "편곡에서 화성과 사운드 디자인을 담당.",
  },
];

/* 3. 대표곡 */
const SONGS = [
  {
    id: "ao-to-natsu",
    title: "青と夏",
    titleRo: "Ao to Natsu",
    year: "2018",
    cover: "img/ao-to-natsu.jpg",
    intro: "여름의 청량함과 청춘의 설렘을 담은 시그니처 송.",
    description: "경쾌한 기타 리프와 풍성한 코러스가 어우러진 대표 여름곡.",
    mood: "청량, 에너제틱",
    situation: "여름 드라이브, 페스티벌",
    youtube:
      "https://www.youtube.com/results?search_query=mrs+green+apple+ao+to+natsu",
    spotify:
      "https://open.spotify.com/search/mrs%20green%20apple%20ao%20to%20natsu",
    tags: ["청량", "여름"],
  },
  {
    id: "dancehall",
    title: "ダンスホール",
    titleRo: "Dance Hall",
    year: "2022",
    cover: "img/dancehall.jpg",
    intro: "활동 재개를 알린 짜릿한 댄스 록.",
    description: "2년 공백을 깨고 발표된 컴백 곡. 자신감 넘치는 보컬.",
    mood: "신나는, 컴백",
    situation: "기분 전환, 새 출발",
    youtube:
      "https://www.youtube.com/results?search_query=mrs+green+apple+dancehall",
    spotify: "https://open.spotify.com/search/mrs%20green%20apple%20dancehall",
    tags: ["신나는", "컴백"],
  },
  {
    id: "que-sera-sera",
    title: "ケセラセラ",
    titleRo: "Que Sera Sera",
    year: "2023",
    cover: "img/que-sera-sera.jpg",
    intro: "있는 그대로를 노래하는 따뜻한 위로의 찬가.",
    description:
      "완벽하지 않아도 괜찮다는 메시지. SNS 대화제, 밀리언 스트리밍.",
    mood: "따뜻함, 위로",
    situation: "지친 하루 끝, 잔잔한 아침",
    youtube:
      "https://www.youtube.com/results?search_query=mrs+green+apple+que+sera+sera",
    spotify:
      "https://open.spotify.com/search/mrs%20green%20apple%20que+sera+sera",
    tags: ["따뜻함", "위로"],
  },
  {
    id: "bluebird",
    title: "ブルーバード",
    titleRo: "Blue Bird",
    year: "2024",
    cover: "img/bluebird.jpg",
    intro: "푸른 하늘을 향해 날아오르는 청춘의 찬가.",
    description: "앨범 Folktale 리드곡. 자유와 희망을 향한 질주.",
    mood: "웅장, 희망",
    situation: "아침 러닝, 도전 앞둔 순간",
    youtube:
      "https://www.youtube.com/results?search_query=mrs+green+apple+bluebird",
    spotify: "https://open.spotify.com/search/mrs%20green%20apple+bluebird",
    tags: ["웅장", "희망"],
  },
];

/* 4. 연혁 */
const TIMELINE = [
  { year: "2013", title: "결성", desc: "도쿄에서 결성.", icon: "🌱" },
  {
    year: "2015",
    title: "메이저 데뷔",
    desc: "『Speaking』으로 EMI 데뷔.",
    icon: "✨",
  },
  {
    year: "2018",
    title: "『青と夏』 히트",
    desc: "여름 시그니처 송으로 대형 밴드로 부상.",
    icon: "☀️",
  },
  {
    year: "2020",
    title: "활동 중단",
    desc: "멤버 탈퇴로 연말부터 휴식.",
    icon: "🌙",
  },
  {
    year: "2022",
    title: "3인조 재개",
    desc: "『ダンスホール』로 컴백.",
    icon: "🚀",
  },
  {
    year: "2023",
    title: "도쿄돔 공연",
    desc: "첫 단독 돔 공연 성공.",
    icon: "🏟️",
  },
  {
    year: "2024",
    title: "『Folktale』 발매",
    desc: "새 정규 앨범으로 성장 입증.",
    icon: "📖",
  },
];

/* 5. 수상 */
const AWARDS = [
  { year: "2019", ceremony: "MTV VMA Japan", title: "최우수 록 비디오상" },
  { year: "2020", ceremony: "Japan Record Awards", title: "우수 작품상" },
  { year: "2023", ceremony: "MTV VMA Japan", title: "올해의 아티스트" },
  { year: "2023", ceremony: "Billboard Japan", title: "올해의 아티스트" },
];

/* 6. 디스코그래피 */
const DISCOGRAPHY = [
  {
    id: "progress",
    title: "Progress",
    type: "정규 1집",
    releaseDate: "2016.12",
    cover: "img/album-progress.jpg",
    track: "StaRt",
    desc: "첫 정규 앨범. 가능성을 입증.",
  },
  {
    id: "ensemble",
    title: "Ensemble",
    type: "정규 2집",
    releaseDate: "2019.01",
    cover: "img/album-ensemble.jpg",
    track: "点描の唄",
    desc: "대중적 인기를 결정지은 명반.",
  },
  {
    id: "folktale",
    title: "Folktale",
    type: "정규 3집",
    releaseDate: "2024.11",
    cover: "img/album-folktale.jpg",
    track: "ブルーバード",
    desc: "3인조 완성을 보여주는 대작.",
  },
  {
    id: "dancehall-s",
    title: "ダンスホール",
    type: "싱글",
    releaseDate: "2022.07",
    cover: "img/album-dancehall.jpg",
    track: "ダンスホール",
    desc: "컴백 싱글. 새 챕터 선언.",
  },
];

/* 7. 갤러리 */
const GALLERY = [
  { id: "g1", src: "img/g1.jpg", alt: "공연 사진", category: "공연" },
  { id: "g2", src: "img/g2.jpg", alt: "멤버 사진", category: "멤버" },
  { id: "g3", src: "img/g3.jpg", alt: "앨범 아트", category: "앨범" },
  { id: "g4", src: "img/g4.jpg", alt: "뮤직비디오", category: "뮤비" },
  { id: "g5", src: "img/g5.jpg", alt: "페스티벌", category: "공연" },
  { id: "g6", src: "img/g6.jpg", alt: "스틸컷", category: "뮤비" },
];

/* 8. 매력 */
const APPEALS = [
  {
    icon: "🌈",
    title: "희망적 메시지",
    desc: "어두운 현실 속 빛을 향해 나아가자는 따뜻한 메시지.",
  },
  {
    icon: "🎹",
    title: "감성적 음악",
    desc: "서정적 멜로디와 정교한 편곡으로 감정에 스며든다.",
  },
  {
    icon: "🎤",
    title: "뛰어난 라이브",
    desc: "압도적 퍼포먼스. 페스티벌과 돔 공연을 장악.",
  },
  {
    icon: "🎛️",
    title: "다양한 장르",
    desc: "록·팝·발라드·댄스까지 폭넓게 소화.",
  },
  {
    icon: "📖",
    title: "청춘의 가사",
    desc: "불안과 설렘을 시처럼 그려내 세대 공감.",
  },
  {
    icon: "🥁",
    title: "뛰어난 연주",
    desc: "실력파 3인조의 앙상블이 사운드를 빚는다.",
  },
];

/* 9. 소셜 */
const SOCIALS = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@MrsGREENAPPLE",
    icon: "youtube",
  },
  {
    name: "Spotify",
    url: "https://open.spotify.com/artist/5ImhDS0ChdotUHtt6Tt7Xu",
    icon: "spotify",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/mrs_green_apple_official/",
    icon: "instagram",
  },
  { name: "X", url: "https://twitter.com/MGAP_official", icon: "twitter" },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@mgap_official",
    icon: "tiktok",
  },
  { name: "공식홈", url: "https://www.mrs-greenapple.com/", icon: "globe" },
];

window.MGA_DATA = {
  BAND_INFO,
  MEMBERS,
  SONGS,
  TIMELINE,
  AWARDS,
  DISCOGRAPHY,
  GALLERY,
  APPEALS,
  SOCIALS,
};
