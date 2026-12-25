export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Try the API in the Playground",
    "ko": "플레이그라운드에서 API 체험",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Run one Google search request in the Playground.",
      "Read the response fields for the Google Search API."
    ],
    "stepsKo": [
      "플레이그라운드에서 구글 검색 1건 실행.",
      "구글 검색 API 응답 필드 읽어보기."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "ko-market-baseline",
    "phase": 0,
    "start": 3,
    "end": 7,
    "kind": "analytics",
    "en": "Measure Korean traffic baseline",
    "ko": "한국어 유입 기준선 측정",
    "channels": [
      "analytics",
      "searchconsole"
    ],
    "steps": [
      "Record Korean visits and top landing pages.",
      "Save a dated snapshot of queries from Korea."
    ],
    "stepsKo": [
      "한국 방문 수와 상위 랜딩 페이지 기록.",
      "한국 검색어 스냅샷을 날짜와 함께 저장."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 30
  },
  {
    "id": "glossary-ko",
    "phase": 0,
    "start": 3,
    "end": 8,
    "kind": "planning",
    "en": "Agree on a Korean product glossary",
    "ko": "한국어 제품 용어집 확정",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "List Korean terms for credits and API key.",
      "Get the terms reviewed by the docs owner."
    ],
    "stepsKo": [
      "크레딧·API 키의 한국어 표기 정하기.",
      "문서 담당자에게 용어 검토 받기."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "pricing-ko",
    "phase": 1,
    "start": 14,
    "end": 24,
    "kind": "documentation",
    "en": "Localize the pricing page into Korean",
    "ko": "요금제 페이지 한국어화",
    "channels": [
      "docs",
      "searchconsole"
    ],
    "steps": [
      "Translate all six plan cards and the FAQ.",
      "Add hreflang links and a Korean title tag."
    ],
    "stepsKo": [
      "요금제 카드 6개와 자주 묻는 질문 번역.",
      "hreflang 링크와 한국어 제목 태그 추가."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "glossary-ko",
      "ko-market-baseline"
    ]
  },
  {
    "id": "quickstart-ko",
    "phase": 0,
    "start": 9,
    "end": 18,
    "kind": "documentation",
    "en": "Publish a Korean quickstart guide",
    "ko": "한국어 퀵스타트 문서 발행",
    "channels": [
      "docs",
      "github"
    ],
    "steps": [
      "Translate the first API call into a Korean guide.",
      "Add screenshots of the dashboard in Korean."
    ],
    "stepsKo": [
      "첫 API 호출을 한국어 가이드로 번역.",
      "대시보드 화면을 한국어로 캡처해 첨부."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "glossary-ko",
      "product-preview"
    ]
  },
  {
    "id": "community-seeding",
    "phase": 1,
    "start": 8,
    "end": 21,
    "kind": "seeding",
    "en": "Join Korean developer communities",
    "ko": "한국 개발자 커뮤니티 참여",
    "channels": [
      "discord",
      "reddit"
    ],
    "steps": [
      "Post weekly answers in Korean dev forums.",
      "Track questions about SERP data and API cost."
    ],
    "stepsKo": [
      "한국어 개발 포럼에 매주 답변 달기.",
      "SERP 데이터·API 비용 질문 기록."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ko-market-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "naver-guide-ko",
    "phase": 1,
    "start": 14,
    "end": 24,
    "kind": "documentation",
    "en": "Write a Naver API migration guide",
    "ko": "네이버 검색 API 전환 가이드",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Show how one GET call returns Naver results.",
      "Cover local, news and shopping fields."
    ],
    "stepsKo": [
      "GET 요청 한 번으로 네이버 결과 받는 법.",
      "로컬·뉴스·쇼핑 결과 필드 다루기."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "glossary-ko",
      "ko-market-baseline"
    ]
  },
  {
    "id": "yt-tutorial-ko",
    "phase": 1,
    "start": 20,
    "end": 34,
    "kind": "video",
    "en": "Film a Korean API tutorial",
    "ko": "한국어 API 튜토리얼 영상",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Record a ten-minute build with Korean captions.",
      "Publish it on the channel with a Korean title."
    ],
    "stepsKo": [
      "한국어 자막으로 10분 빌드 영상 녹화.",
      "한국어 제목으로 유튜브에 공개."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "quickstart-ko"
    ]
  },
  {
    "id": "company-list",
    "phase": 1,
    "start": 18,
    "end": 26,
    "kind": "research",
    "en": "Build a Korean prospect list",
    "ko": "한국 타깃 기업 리스트 작성",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Collect Korean startups, agencies and schools.",
      "Note each data use case and public contact."
    ],
    "stepsKo": [
      "한국 스타트업·에이전시·학교 수집.",
      "각 회사 활용 사례와 공개 연락처 기록."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ko-market-baseline"
    ]
  },
  {
    "id": "bootcamp-partner",
    "phase": 1,
    "start": 26,
    "end": 44,
    "kind": "partner",
    "en": "Partner with a Korean coding school",
    "ko": "한국 코딩 부트캠프 제휴",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Offer students free credits for a class demo.",
      "Agree on a guest lecture slot next term."
    ],
    "stepsKo": [
      "수업 데모용 무료 크레딧 제공하기.",
      "다음 학기 특강 일정 합의."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "company-list"
    ]
  },
  {
    "id": "mcp-demo-ko",
    "phase": 1,
    "start": 26,
    "end": 40,
    "kind": "building",
    "en": "Build a Korean MCP starter demo",
    "ko": "한국어 MCP 예제 공개",
    "channels": [
      "github",
      "claude"
    ],
    "steps": [
      "Connect SerpApi MCP to a Korean chat prompt.",
      "Publish the repo with a Korean README."
    ],
    "stepsKo": [
      "SerpApi MCP를 한국어 프롬프트로 연결.",
      "한국어 README로 깃허브에 공개."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "quickstart-ko"
    ]
  },
  {
    "id": "outreach-campaign",
    "phase": 1,
    "start": 30,
    "end": 50,
    "kind": "campaign",
    "en": "Email Korean teams a trial offer",
    "ko": "한국 기업에 체험 제안 메일",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Send a short Korean note with a search example.",
      "Log replies and book calls in the shared sheet."
    ],
    "stepsKo": [
      "검색 예시와 짧은 한국어 메일 발송.",
      "답장을 기록하고 통화 일정 잡기."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "company-list",
      "naver-guide-ko"
    ]
  },
  {
    "id": "meetup-talk",
    "phase": 1,
    "start": 40,
    "end": 56,
    "kind": "event",
    "en": "Speak at a Korean meetup",
    "ko": "한국 밋업에서 발표",
    "channels": [
      "product"
    ],
    "steps": [
      "Pitch a talk on collecting Naver search results.",
      "Share the deck and demo link afterward."
    ],
    "stepsKo": [
      "네이버 검색 수집 주제로 발표 제안.",
      "발표 자료와 데모 링크 공유."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "yt-tutorial-ko",
      "community-seeding"
    ]
  },
  {
    "id": "starter-coupon-test",
    "phase": 2,
    "start": 36,
    "end": 56,
    "kind": "testing",
    "en": "Test a Korean starter credit offer",
    "ko": "한국어 신규 크레딧 혜택 실험",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Offer 500 extra searches to Korean signups.",
      "Split Korean signups 50/50 for two weeks."
    ],
    "stepsKo": [
      "한국 신규 가입자에게 검색 500건 추가.",
      "2주 동안 가입자를 반반으로 나눠 비교."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pricing-ko",
      "ko-market-baseline"
    ]
  },
  {
    "id": "onboarding-email-ko",
    "phase": 2,
    "start": 44,
    "end": 58,
    "kind": "conversion",
    "en": "Translate onboarding emails into Korean",
    "ko": "온보딩 메일 한국어화",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Rewrite the first three welcome emails in Korean.",
      "Link each email to the Korean quickstart."
    ],
    "stepsKo": [
      "환영 메일 첫 3통을 한국어로 작성.",
      "각 메일에 한국어 퀵스타트 링크 연결."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pricing-ko",
      "starter-coupon-test"
    ]
  },
  {
    "id": "discord-ko",
    "phase": 2,
    "start": 50,
    "end": 64,
    "kind": "seeding",
    "en": "Open a Korean user channel",
    "ko": "한국 사용자 채널 개설",
    "channels": [
      "discord",
      "slack"
    ],
    "steps": [
      "Invite early Korean users to a shared chat.",
      "Post weekly tips and collect questions."
    ],
    "stepsKo": [
      "한국 초기 사용자를 채팅방에 초대.",
      "매주 팁을 올리고 질문 수집."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "community-seeding",
      "meetup-talk"
    ],
    "repeatEvery": 7
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 10,
    "end": 88,
    "kind": "analytics",
    "en": "Review Korean funnel numbers weekly",
    "ko": "한국 퍼널 지표 주간 점검",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Check Korean visits, signups and docs searches.",
      "Log the one change to try next week."
    ],
    "stepsKo": [
      "한국 유입·가입·문서 검색 매주 확인.",
      "다음 주에 시도할 변경 하나 기록."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ko-market-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "feedback-loop",
    "phase": 3,
    "start": 34,
    "end": 80,
    "kind": "research",
    "en": "Send local feedback to product",
    "ko": "현지 피드백을 제품팀에 전달",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "Collect Korean user questions and feature gaps.",
      "Post a monthly digest to the product team."
    ],
    "stepsKo": [
      "한국 사용자 질문과 기능 요청 수집.",
      "매달 제품팀에 요약 정리 전달."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "company-list",
      "community-seeding"
    ],
    "repeatEvery": 30
  },
  {
    "id": "monthly-report",
    "phase": 3,
    "start": 30,
    "end": 86,
    "kind": "planning",
    "en": "Publish a monthly Korean market report",
    "ko": "한국 시장 월간 리포트 발행",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Summarize Korean traffic, signups and top content.",
      "Share it in the weekly company update."
    ],
    "stepsKo": [
      "한국 유입·가입·인기 콘텐츠 요약.",
      "주간 전사 업데이트에 공유."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-review"
    ],
    "repeatEvery": 30
  },
  {
    "id": "quarter-plan",
    "phase": 3,
    "start": 80,
    "end": 90,
    "kind": "planning",
    "en": "Plan the next Korean quarter",
    "ko": "다음 분기 한국 계획 수립",
    "channels": [
      "slack",
      "analytics"
    ],
    "steps": [
      "Pick three bets for next quarter from the data.",
      "Confirm scope with the marketing lead."
    ],
    "stepsKo": [
      "데이터를 보고 다음 분기 3가지 과제 선정.",
      "마케팅 리드와 범위 확정."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "monthly-report",
      "starter-coupon-test"
    ]
  }
];

const roadmapVersion = "20261223-serpapi-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'serpapi-growth-strategy-v1';
    const revisionKey = 'serpapi-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Get hands-on with the product before writing a single Korean word. Run a Google and a Naver search in the Playground and read the response docs.",
    "briefKo": "한국어 콘텐츠를 쓰기 전에 제품을 직접 써 본다. 플레이그라운드에서 구글·네이버 검색을 한 번씩 돌리고 응답 문서를 읽는다.",
    "kpi": "Both a Google and a Naver request returned in the Playground.",
    "kpiKo": "플레이그라운드에서 구글·네이버 요청을 각 1건 이상 성공.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "ko-market-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Fix a starting line for every later number: Korean visits, top landing pages and the queries people from Korea actually use. Save it so the monthly report can compare against day 3.",
    "briefKo": "이후 모든 숫자의 출발선을 고정한다. 한국 방문 수, 상위 랜딩 페이지, 한국에서 들어오는 실제 검색어를 날짜와 함께 저장해 월간 리포트에서 비교한다.",
    "kpi": "A dated baseline sheet with Korean visits, top 10 pages and 20 queries.",
    "kpiKo": "한국 방문 수·상위 10페이지·검색어 20개를 날짜와 함께 기록한 기준표.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "glossary-ko": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A shared Korean word list keeps every page, doc and video consistent. Fix terms for credits, searches, API key, SERP and plan names, then get them reviewed by the docs owner.",
    "briefKo": "한국어 단어 목록을 공유해야 페이지·문서·영상이 같은 말을 쓴다. 크레딧, 검색 수, API 키, SERP, 요금제 이름의 표기를 정하고 문서 담당자의 검토를 받는다.",
    "kpi": "A glossary of at least 30 reviewed terms.",
    "kpiKo": "검토를 마친 용어 30개 이상의 용어집.",
    "gate": "Glossary reviewed by the docs owner.",
    "gateKo": "문서 담당자 검토 완료.",
    "url": "/market-research/search"
  },
  "pricing-ko": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Korean buyers currently read pricing in English. Ship a Korean pricing page with all six plans, the FAQ and hreflang so search engines serve it to Korean queries.",
    "briefKo": "한국 구매자는 지금 영어 요금제를 읽는다. 6개 요금제와 자주 묻는 질문, hreflang을 갖춘 한국어 요금제 페이지를 내고 한국어 검색어에 노출되게 한다.",
    "kpi": "Korean pricing page indexed and receiving visits.",
    "kpiKo": "한국어 요금제 페이지 색인 및 유입 발생.",
    "gate": "Native Korean review before publish.",
    "gateKo": "한국어 원어민 감수 후 게시.",
    "url": "/market-research/competitors"
  },
  "quickstart-ko": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The first Korean asset with SEO value: a quickstart that takes a Korean reader from signup to first API call. Publish it as a Korean docs page and link it from the Korean pricing page.",
    "briefKo": "한국어 첫 자산이자 검색 유입 자산이다. 한국 독자가 가입부터 첫 API 호출까지 갈 수 있는 퀵스타트를 한국어 문서 페이지로 내고, 한국어 요금제 페이지에서 연결한다.",
    "kpi": "Korean quickstart live; docs search and copy-code events tracked.",
    "kpiKo": "한국어 퀵스타트 공개 및 문서 검색·코드 복사 이벤트 계측.",
    "gate": "Published on serpapi.com with hreflang and reviewed by a developer.",
    "gateKo": "serpapi.com에 hreflang 포함 공개, 개발자 리뷰 완료.",
    "url": "/market-research/opportunities"
  },
  "community-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Show up weekly where Korean developers already ask about search data, scraping and API costs. Answer in Korean, never drop bare links, and log recurring questions for the feedback loop.",
    "briefKo": "한국 개발자가 검색 데이터·스크래핑·API 비용을 묻는 곳에 매주 들어간다. 링크만 던지지 말고 한국어로 답하며, 반복 질문은 피드백 루프용으로 기록한다.",
    "kpi": "Weekly replies posted and questions logged.",
    "kpiKo": "매주 답변 게시 수와 수집한 질문 수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "naver-guide-ko": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Korean demand around Naver search APIs has shifted to cost and closure questions. A migration guide that shows one GET call returning Naver local, news and shopping JSON captures that intent.",
    "briefKo": "네이버 검색 API 검색어는 비용과 종료를 묻는 쪽으로 옮겨갔다. GET 요청 한 번으로 네이버 로컬·뉴스·쇼핑 JSON을 받는 전환 가이드로 이 수요를 잡는다.",
    "kpi": "Guide published and ranking for Naver API queries.",
    "kpiKo": "가이드 공개 및 네이버 API 검색어 순위 진입.",
    "gate": "Code samples tested against the live Naver API endpoint.",
    "gateKo": "네이버 API 실호출로 코드 샘플 검증 완료.",
    "url": "/market-research/search"
  },
  "yt-tutorial-ko": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "One ten-minute Korean tutorial beats ten written posts for trust. Build something small on screen, caption it in Korean and publish on the SerpApi channel with a Korean title and description.",
    "briefKo": "신뢰는 10분짜리 한국어 영상 하나가 글 열 개보다 낫다. 작은 것을 화면에서 직접 만들고 한국어 자막·제목·설명을 달아 SerpApi 채널에 올린다.",
    "kpi": "One tutorial published; watch time and docs clicks tracked.",
    "kpiKo": "튜토리얼 1편 공개, 시청 시간과 문서 클릭 추적.",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "company-list": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A working list of Korean startups, agencies and schools that clearly need search data: SEO tools, price monitors, AI agent builders, research labs. Note the use case and a public contact for each.",
    "briefKo": "검색 데이터가 분명히 필요한 한국 스타트업·에이전시·학교 목록을 만든다. SEO 도구, 가격 모니터링, AI 에이전트, 연구실이 대상이며 각 항목에 활용 사례와 공개 연락처를 적는다.",
    "kpi": "50 qualified Korean organizations with use case and contact.",
    "kpiKo": "활용 사례·연락처를 갖춘 한국 조직 50곳.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "bootcamp-partner": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Coding schools need real APIs for project weeks. Offer class credits and a guest session so students meet SerpApi inside their curriculum instead of after graduation.",
    "briefKo": "코딩 부트캠프는 프로젝트 주간에 쓸 실제 API가 필요하다. 수업용 크레딧과 특강을 제안해 졸업 후가 아니라 커리큘럼 안에서 SerpApi를 만나게 한다.",
    "kpi": "One signed partner with a class demo date.",
    "kpiKo": "수업 데모 일정이 잡힌 제휴 1건.",
    "gate": "Partner agrees to share aggregate usage numbers.",
    "gateKo": "제휴처가 집계 사용량 공유에 동의.",
    "url": "/creator-scout"
  },
  "mcp-demo-ko": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Korean AI builders search for MCP and search-API examples. A small Korean-prompt starter repo turns that search traffic into GitHub stars and fresh API keys.",
    "briefKo": "한국 AI 빌더는 MCP와 검색 API 예제를 검색한다. 한국어 프롬프트로 된 작은 스타터 저장소가 그 검색 유입을 스타와 새 API 키로 바꾼다.",
    "kpi": "Repo public; first 20 stars and tracked clone traffic.",
    "kpiKo": "저장소 공개 후 스타 20개 및 클론 유입 확인.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "outreach-campaign": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the prospect list into conversations: short Korean emails with one concrete search example and a trial offer, then a follow-up a week later. Log every reply and meeting in the CRM.",
    "briefKo": "기업 목록을 대화로 바꾼다. 구체적인 검색 예시 하나와 체험 제안을 담은 짧은 한국어 메일을 보내고 일주일 뒤 후속 메일을 보낸다. 답장과 미팅은 전부 기록한다.",
    "kpi": "Reply rate above 10 percent and 5 booked calls.",
    "kpiKo": "답장률 10% 이상, 통화 5건 예약.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "meetup-talk": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A 20-minute Korean talk at a local meetup or webinar puts a face on the brand. Reuse the video topic, demo live and end with a Korean quickstart link.",
    "briefKo": "한국 밋업이나 웨비나에서 20분 발표로 브랜드에 얼굴을 붙인다. 영상 주제를 재활용해 라이브 데모를 보여주고 한국어 퀵스타트 링크로 마무리한다.",
    "kpi": "One talk delivered and attendee signups tracked by source.",
    "kpiKo": "발표 1회 및 출처별 참석자 가입 추적.",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "starter-coupon-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test whether a larger Korean starter allowance moves signups from free signup to a first successful search. Randomize Korean signups 50/50 for two weeks and compare activation and paid conversion.",
    "briefKo": "한국 신규 가입자에게 검색 건수를 더 얹어 주면 첫 검색 성공으로 넘어가는지 실험한다. 2주 동안 반반 무작위 배정으로 활성화율과 유료 전환을 비교한다.",
    "kpi": "Activation lift of 5 points or more at no coupon cost.",
    "kpiKo": "쿠폰 비용 없이 활성화율 5포인트 이상 개선.",
    "gate": "Stop if cost per activated account rises.",
    "gateKo": "활성 계정당 비용이 오르면 중단.",
    "url": "/market-research/competitors"
  },
  "onboarding-email-ko": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The first three welcome emails decide whether a Korean signup ever runs a search. Rewrite them in Korean, keep one action per email and link to the Korean quickstart.",
    "briefKo": "한국 가입자가 첫 검색을 하느냐는 환영 메일 첫 3통에서 갈린다. 한국어로 다시 쓰고 메일마다 행동을 하나로 좁혀 한국어 퀵스타트로 연결한다.",
    "kpi": "Click-through rate on Korean welcome emails.",
    "kpiKo": "한국어 환영 메일 클릭률.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "discord-ko": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Give Korean users a room to ask questions in their own language. Seed it with the five most common questions from the community and post a weekly tip.",
    "briefKo": "한국 사용자가 모국어로 질문할 공간을 만든다. 커뮤니티에서 가장 많았던 질문 다섯 개로 시작하고 매주 팁을 올린다.",
    "kpi": "30 members and 5 answered questions per week.",
    "kpiKo": "멤버 30명 및 주당 답변 질문 5건.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A 30-minute weekly pass over Korean visits, signups, docs searches and community replies. Write down the single change to test next week so the plan stays evidence-driven.",
    "briefKo": "매주 30분 동안 한국 유입·가입·문서 검색·커뮤니티 답변을 훑는다. 다음 주에 시험할 변경 하나를 적어 계획이 데이터에 붙어 있게 한다.",
    "kpi": "A dated review note every week.",
    "kpiKo": "매주 날짜가 찍힌 점검 노트 1건.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "feedback-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Local users tell us what the product misses. Collect Korean questions, missing APIs and pricing objections and send a monthly digest to product and marketing.",
    "briefKo": "현지 사용자는 제품에 빠진 것을 말해 준다. 한국 사용자 질문, 없는 API, 가격 불만을 모아 매달 제품팀과 마케팅에 요약해 전달한다.",
    "kpi": "Monthly digest delivered with 5 or more logged items.",
    "kpiKo": "월 1회, 항목 5개 이상 담은 요약 전달.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "monthly-report": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "One page a month for the company: Korean visits, signups, best content, community size and what you will change. Compare against the day-3 baseline, not last week.",
    "briefKo": "월 1회 한 장으로 한국 유입·가입·인기 콘텐츠·커뮤니티 규모와 다음 변경을 보고한다. 지난주가 아니라 3일차 기준선과 비교한다.",
    "kpi": "Monthly report published by the 5th.",
    "kpiKo": "매달 5일까지 리포트 발행.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "quarter-plan": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Close the loop: pick three bets for the next Korean quarter based on the 90 days of data, and confirm scope and budget with marketing.",
    "briefKo": "루프를 닫는다. 90일 데이터를 근거로 다음 분기 한국 과제 3개를 고르고 마케팅과 범위·예산을 확정한다.",
    "kpi": "Next-quarter plan signed off with three bets.",
    "kpiKo": "과제 3개를 담은 다음 분기 계획 승인.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
