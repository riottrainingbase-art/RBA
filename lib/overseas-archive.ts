// Public read policy: preserve historical CMS rows but never promote a closed trip.
export const iyibsArchiveSlug="rba-united-incheon-iyibs-2027";
const archiveCopy={
 ja:{title:"韓国・仁川 IYIBS 2027｜RBA参加見送り・受付終了",summary:"2027年1月29〜31日のIYIBSについて、RBA UNITEDは今回の参加を見送ります。新規申込・決済は受け付けていません。",heading:"今回の遠征について",future:"今後の日韓育成交流",futureText:"今回の大会とは別に、将来の合同練習や交流試合などを検討します。開催・参加枠・料金は未確定です。"},
 en:{title:"Incheon IYIBS 2027 | RBA participation withdrawn; registration closed",summary:"RBA UNITED will not participate in the 29–31 January 2027 IYIBS tournament. New registration and payment are closed.",heading:"This tournament",future:"Future Korea–Japan development exchanges",futureText:"Separate future joint training and exchange games remain under consideration. Dates, places and fees are not confirmed."},
 "zh-tw":{title:"韓國仁川 IYIBS 2027｜RBA 不參加・停止受理",summary:"RBA UNITED 將不參加 2027 年 1 月 29–31 日的 IYIBS 賽事，停止接受新報名及付款。",heading:"本次遠征",future:"未來日韓培育交流",futureText:"另行規劃未來聯合訓練及交流賽，日期、名額與費用尚未確認。"},
 ko:{title:"인천 IYIBS 2027 | RBA 불참·접수 종료",summary:"RBA UNITED는 2027년 1월 29–31일 IYIBS 대회에 참가하지 않습니다. 신규 신청 및 결제는 받지 않습니다.",heading:"이번 대회",future:"향후 한일 육성 교류",futureText:"별도의 향후 합동 훈련과 교류 경기를 검토합니다. 일정, 정원 및 비용은 확정되지 않았습니다."}
} as const;
export function iyibsArchiveCopy(locale:keyof typeof archiveCopy){return archiveCopy[locale];}
export function isIyibsArchiveHref(href:string){return /(?:^|\/)journal\/rba-united-incheon-iyibs-2027\/?(?:[?#].*)?$/.test(href);}
export function archiveClosedIyibsPost<T extends {slug:string;locale:keyof typeof archiveCopy}>(post:T):T {
 if(post.slug!==iyibsArchiveSlug)return post;
 const c=iyibsArchiveCopy(post.locale);
 return {...post,title:c.title,standfirst:c.summary,aside_title:c.heading,aside_text:c.summary,
  hero_image_url:null,hero_image_alt:null,sections:[{heading:c.heading,paragraphs:[c.summary]},{heading:c.future,paragraphs:[c.futureText]}],
  cta_title:c.future,cta_body:c.futureText,evidence_level:null,evidence_summary:null,rba_interpretation:null,limitations:null,
  source_references:[],coach_application:[]};
}
