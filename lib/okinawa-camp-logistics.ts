// RBA organiser reported obtaining the facility's agreement on 2026-11-02.
// Gym use was formally permitted by Itoman Youth Center on 2026-12-06, as per the submitted plan; the permit document is handed over at check-in. Lodging-use procedures were not confirmed in writing and remain being finalized, together with capacity, times, meals, transfers and staffing.
export const OKINAWA_CAMP_LOGISTICS = {
  updatedOn: "2026-12-13",
  finalDayTrainingConfirmed: true,
  accommodationConfirmed: false,
  accommodation: "糸満青少年の家",
  address: "沖縄県糸満市賀数347番地",
  startDate: "2026-12-22",
  endDate: "2026-12-24",
  nights: 2,
  gymConfirmed: true,
  requestedGymSlots: [
    { date: "2026-12-22", hours: "14:00〜18:00" },
    { date: "2026-12-23", hours: "9:00〜17:00" },
    { date: "2026-12-24", hours: "9:00〜15:00" },
  ],
} as const;

export const OKINAWA_CAMP_LOGISTICS_COPY = {
  ja: {
    status: "体育館利用は正式許可済み｜宿泊手続きは調整中",
    summary: "糸満青少年の家の体育館利用は、提出した計画のとおり施設から正式に許可されています（許可書はチェックイン時に交付）。宿泊利用の手続き、安全な受入人数、集合解散時刻、食事・送迎・追加スタッフは調整中です。",
    departure: "12月24日も練習を実施します。施設側に確認済みです。集合・解散時刻の詳細は確定後にご案内します。",
  },
  en: {
    status: "Gym use formally permitted | overnight arrangements being finalized",
    summary: "Gym use at Itoman Youth Center has been formally permitted for the December 22–24 camp, as per the plan submitted by RBA; the permit document will be handed over at check-in. Overnight-use paperwork, safe capacity, arrival/departure times, meals, transfers and staffing are still being finalized.",
    departure: "Basketball training will also take place on 24 December; the organiser has confirmed facility availability. Exact arrival and departure times will follow.",
  },
  "zh-tw": {
    status: "體育館使用已獲正式許可｜住宿手續協調中",
    summary: "糸満青少年の家體育館使用已依RBA提交的計畫獲場地方正式許可（許可文件將於報到時交付）。住宿使用手續、安全接待人數、集合與解散時間、餐食、接駁與工作人員仍在協調中。",
    departure: "12月24日亦將進行籃球訓練，主辦方已向場地確認。集合與解散時間確定後另行通知。",
  },
  "zh-cn": {
    status: "体育馆使用已获正式许可｜住宿手续协调中",
    summary: "糸满青少年的家体育馆使用已按RBA提交的计划获场地方正式许可（许可文件将于报到时交付）。住宿使用手续、安全接待人数、集合与解散时间、餐食、接驳与工作人员仍在协调中。",
    departure: "12月24日也将进行篮球训练，主办方已向场地确认。集合与解散时间确定后另行通知。",
  },
  ko: {
    status: "체육관 사용 정식 허가 완료 | 숙박 절차 조율 중",
    summary: "이토만 청소년의 집 체육관 사용은 RBA가 제출한 계획대로 시설 측의 정식 허가를 받았습니다(허가서는 체크인 시 교부). 숙박 이용 절차, 안전 수용 인원, 집합·해산 시각, 식사·교통편 및 추가 스태프는 조율 중입니다.",
    departure: "12월 24일에도 농구 훈련을 진행하며, 주최 측은 시설 이용 가능 여부를 확인했습니다. 세부 집합·해산 시각은 확정 후 안내합니다.",
  },
} as const;
