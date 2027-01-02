export const HOMECOURT_PRICE_JPY = 3300;
export const homecourtFreeRegistrationUrl = (locale:"en"|"ja"|"zh-tw"|"zh-cn"|"ko") => `${locale==="en"?"":`/${locale}`}/my-homecourt/login`;
export const PARENT_COMMUNITY_URL = "https://tinyurl.com/2nhmh545";
export const COACH_COMMUNITY_URL = "https://tinyurl.com/5n7a9sjx";

export type HomecourtRole = "players" | "families" | "coaches";

export const homecourtRoles: Record<HomecourtRole, {
  label: string;
  shortLabel: string;
  description: string;
  items: string[];
}> = {
  players: {
    label: "選手の方へ",
    shortLabel: "PLAYER",
    description: "次に参加できる活動や、成長につながる学びを見つけるためのページです。",
    items: ["募集中のクリニック・キャンプ", "練習や試合に生かす育成コンテンツ", "参加後の振り返りと次の挑戦"],
  },
  families: {
    label: "保護者の方へ",
    shortLabel: "PARENT",
    description: "対象年代、費用、安全面、申込・決済の流れをまとめて確認できるページです。",
    items: ["申込状況と次に必要な手続き", "参加規約・安全方針・キャンセル条件", "保護者向けのお知らせとサポート"],
  },
  coaches: {
    label: "コーチ・指導者の方へ",
    shortLabel: "COACH",
    description: "TEAM TRAININGの練習設計、指導者講習、訪問トレーニング、地域連携について確認できるページです。",
    items: ["TEAM TRAINING：練習設計と振り返り", "RBA VISIT TRAINING：チーム訪問", "指導者向け講習・育成記事"],
  },
};

/** Public entry labels only. Never implies that registration or payment is required for events. */
export const homecourtEntryCopy = {
  ja: {
    wait:"登録再開のお知らせを受け取る",
    notice:"RBA IDの登録・ログインメールは現在調整中です。公式LINEで登録再開のお知らせを受け取れます。",
    optional:"クリニック・大会・遠征への申込に、RBA IDの登録やHOMECOURT PLUSの加入は追加の必須条件ではありません。各企画の参加条件・料金をご確認ください。",
    eventQuestion:"クリニックやRBA UNITEDへの参加に会員登録は必要ですか？",
    roles:{players:["選手の方へ","活動を探し、経験を記録し、次の練習につなげる。",["募集中のクリニック・キャンプ","練習や試合に生かす育成コンテンツ","参加後の振り返りと次の挑戦"]],families:["保護者の方へ","日程・対象・費用・安全面を確認し、子どもの次の挑戦を支える。",["申込状況と必要な手続き","参加規約・安全方針・取消条件","保護者向けのお知らせ"]],coaches:["指導者の方へ","練習を設計し、振り返り、指導を継続的に学ぶ。",["TEAM TRAINING：練習設計と振り返り","RBA VISIT TRAINING：チーム訪問","指導者向け講習・育成記事"]]}
  },
  en: {
    wait:"Get notified when registration reopens",
    notice:"RBA ID email registration and sign-in are being reviewed. Follow the official LINE account for reopening updates.",
    optional:"An RBA ID or HOMECOURT PLUS membership is not an additional prerequisite for clinic, tournament or exchange applications. Check each programme’s eligibility and fees.",
    eventQuestion:"Do I need a membership to apply for a clinic or RBA UNITED?",
    roles:{players:["For players","Find opportunities, record experiences and plan your next practice.",["Clinics and camps","Practical development resources","Post-event reflection and next steps"]],families:["For families","Review dates, eligibility, fees and safety before choosing a programme.",["Application status and next steps","Participation, safety and cancellation policies","Updates for families"]],coaches:["For coaches","Plan practice, reflect and keep learning.",["TEAM TRAINING: planning and reflection","RBA VISIT TRAINING: team visits","Coach clinics and development articles"]]}
  },
  "zh-tw": {
    wait:"接收註冊恢復通知",
    notice:"RBA ID 的電子郵件註冊與登入功能目前正在調整。可透過官方 LINE 接收恢復通知。",
    optional:"報名訓練課程、賽事或交流活動，不會額外要求註冊 RBA ID 或加入 HOMECOURT PLUS。請確認各活動的參加條件與費用。",
    eventQuestion:"報名訓練課程或 RBA UNITED 必須先加入會員嗎？",
    roles:{players:["球員專區","尋找活動、記錄經驗，為下一次練習做好準備。",["訓練課程與營隊","球員培育與實踐資源","活動後反思與下一步"]],families:["家長專區","確認日期、資格、費用及安全資訊，支持孩子的下一步。",["報名狀態與必要手續","參加、安全及取消規定","家長資訊與支援"]],coaches:["教練專區","設計練習、反思並持續學習。",["TEAM TRAINING：訓練設計與反思","RBA VISIT TRAINING：到隊指導","教練講習與培育文章"]]}
  },
  "zh-cn": {
    wait:"接收注册恢复通知",
    notice:"RBA ID 的电子邮件注册和登录功能目前正在调整。可通过官方 LINE 接收恢复通知。",
    optional:"报名训练课程、赛事或交流活动，不会额外要求注册 RBA ID 或加入 HOMECOURT PLUS。请确认各活动的参加条件和费用。",
    eventQuestion:"报名训练课程或 RBA UNITED 必须先成为会员吗？",
    roles:{players:["球员专区","寻找活动、记录经验，为下一次训练做好准备。",["训练课程与训练营","球员培养与实践资源","活动后反思与下一步"]],families:["家长专区","确认日期、资格、费用和安全信息，支持孩子的下一步。",["报名状态与必要手续","参加、安全及取消规定","家长信息与支持"]],coaches:["教练专区","设计训练、反思并持续学习。",["TEAM TRAINING：训练设计与反思","RBA VISIT TRAINING：到队指导","教练讲习与培养文章"]]}
  },
  ko: {
    wait:"가입 재개 알림 받기",
    notice:"RBA ID 이메일 가입 및 로그인 기능을 점검 중입니다. 공식 LINE에서 재개 소식을 받을 수 있습니다.",
    optional:"클리닉·대회·교류 신청에 RBA ID 가입 또는 HOMECOURT PLUS 구독이 추가 필수 조건은 아닙니다. 각 프로그램의 참가 조건과 비용을 확인하세요.",
    eventQuestion:"클리닉이나 RBA UNITED 신청에 회원 가입이 필요한가요?",
    roles:{players:["선수","활동을 찾고 경험을 기록하며 다음 훈련을 준비합니다.",["클리닉과 캠프","실전 성장 자료","참가 후 회고와 다음 단계"]],families:["보호자","일정·자격·비용·안전 정보를 확인하여 아이의 다음 도전을 지원합니다.",["신청 상태와 필요한 절차","참가·안전·취소 규정","보호자 안내 및 지원"]],coaches:["코치","훈련을 설계하고 돌아보며 꾸준히 배웁니다.",["TEAM TRAINING: 훈련 설계와 회고","RBA VISIT TRAINING: 팀 방문 지도","코치 교육 및 성장 자료"]]}
  }
} as const;
