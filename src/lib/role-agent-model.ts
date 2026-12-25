type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "localization",
    "name": [
      "Localization loop",
      "한국어 현지화 루프"
    ],
    "steps": [
      "Pick one English page or doc from the gap list, draft the Korean version with the glossary, get a native review, publish with hreflang and log the URL in the tracker.",
      "영어 페이지나 문서 하나를 골라 용어집으로 한국어 초안을 쓰고 원어민 감수를 거쳐 hreflang과 함께 게시한 뒤 추적표에 URL을 남긴다."
    ],
    "measurement": [
      "Korean page views, docs searches and time to first API call for visitors of localized pages.",
      "한국어 페이지 조회수, 문서 검색 수, 현지화 페이지 방문자의 첫 API 호출까지 걸린 시간."
    ],
    "channels": [
      "docs",
      "searchconsole"
    ]
  },
  {
    "id": "community",
    "name": [
      "Community pulse",
      "커뮤니티 반응 수집"
    ],
    "steps": [
      "Spend a fixed weekly block answering Korean developer threads, then tag every recurring question by topic and feed the count into the monthly digest.",
      "매주 정해진 시간에 한국 개발자 글에 답변하고, 반복되는 질문을 주제별로 태그해 월간 요약에 반영한다."
    ],
    "measurement": [
      "Replies posted per week, questions logged per topic and referral visits from each community.",
      "주당 답변 수, 주제별 수집 질문 수, 커뮤니티별 유입 방문 수."
    ],
    "channels": [
      "discord",
      "reddit"
    ]
  },
  {
    "id": "content",
    "name": [
      "Korean content engine",
      "한국어 콘텐츠 제작"
    ],
    "steps": [
      "Take one Korean search query or recurring community question, turn it into a blog post or short video with a runnable example, and link it to the Korean quickstart.",
      "한국어 검색어나 반복 질문 하나를 골라 실행 가능한 예제가 담긴 글이나 짧은 영상으로 만들고 한국어 퀵스타트로 연결한다."
    ],
    "measurement": [
      "Impressions and clicks per Korean content piece, assisted signups.",
      "한국어 콘텐츠별 노출·클릭 수와 기여 가입 수."
    ],
    "channels": [
      "youtube",
      "docs",
      "searchconsole"
    ]
  },
  {
    "id": "outreach",
    "name": [
      "Partner outreach",
      "기업·학교 아웃리치"
    ],
    "steps": [
      "Work the Korean prospect list in small batches with a Korean example in every email, then move every reply into a call or a class demo and log the outcome.",
      "한국 기업 목록을 소량씩 돌며 메일마다 한국어 예시를 넣고, 답장은 통화나 수업 데모로 이어 기록한다."
    ],
    "measurement": [
      "Emails sent, reply rate, calls booked and accounts activated from outreach.",
      "발송 수, 답장률, 예약 통화 수, 아웃리치에서 활성화된 계정 수."
    ],
    "channels": [
      "gmail",
      "hubspot"
    ]
  },
  {
    "id": "review",
    "name": [
      "Korean growth review",
      "한국 성장 리뷰"
    ],
    "steps": [
      "Every Monday read Korean visits, signups, activation and docs searches against the baseline, write the one change to test next week and send the monthly version to the whole company.",
      "매주 월요일에 기준선 대비 한국 유입·가입·활성화·문서 검색을 읽고 다음 주에 시험할 변경 하나를 적어 두며, 월간판은 전사에 공유한다."
    ],
    "measurement": [
      "Baseline variance per metric, number of experiments shipped per month.",
      "지표별 기준선 대비 변화량, 월별 실험 실행 수."
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "review",
  "ko-market-baseline": "review",
  "glossary-ko": "localization",
  "quickstart-ko": "localization",
  "pricing-ko": "localization",
  "naver-guide-ko": "localization",
  "community-seeding": "community",
  "yt-tutorial-ko": "content",
  "mcp-demo-ko": "content",
  "company-list": "outreach",
  "bootcamp-partner": "outreach",
  "outreach-campaign": "outreach",
  "meetup-talk": "content",
  "starter-coupon-test": "review",
  "onboarding-email-ko": "localization",
  "discord-ko": "community",
  "weekly-review": "review",
  "feedback-loop": "community",
  "monthly-report": "review",
  "quarter-plan": "review"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
