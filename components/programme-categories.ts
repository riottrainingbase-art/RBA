import type { CalendarProgramme } from "./japanese-calendar-data";
import type { Locale } from "./site-frame";

export const programmeKinds=["clinic","camp","backbone","united","school","coach","other"] as const;
export type ProgrammeKind=typeof programmeKinds[number];
export function isProgrammeKind(value:string|null):value is ProgrammeKind{
  return value!==null&&(programmeKinds as readonly string[]).includes(value);
}
export function programmeKind(p:Pick<CalendarProgramme,"id"|"ongoing"|"pathway"|"category">):ProgrammeKind{
  if(p.id.startsWith("backbone-"))return "backbone";
  if(p.ongoing&&p.category==="TRAIN")return "school";
  if(p.pathway==="development-camp")return "camp";
  if(p.pathway==="clinic")return "clinic";
  if(p.pathway==="united")return "united";
  if(p.pathway==="coach"||p.category==="COACH")return "coach";
  return "other";
}
export const kindLabels:Record<Locale,Record<ProgrammeKind,string>>={
 ja:{clinic:"クリニック",camp:"育成キャンプ",backbone:"BACKBONE 3×3",united:"RBA UNITED",school:"スクール・定期活動",coach:"指導者教育",other:"その他の活動"},
 en:{clinic:"Clinics",camp:"Development camps",backbone:"BACKBONE 3×3",united:"RBA UNITED",school:"Regular school programmes",coach:"Coach education",other:"Other programmes"},
 "zh-tw":{clinic:"單日籃球訓練",camp:"培育營",backbone:"BACKBONE 3×3",united:"RBA UNITED",school:"定期訓練課程",coach:"教練研習",other:"其他活動"},
 "zh-cn":{clinic:"单日篮球训练",camp:"培育营",backbone:"BACKBONE 3×3",united:"RBA UNITED",school:"定期训练课程",coach:"教练研习",other:"其他活动"},
 ko:{clinic:"클리닉",camp:"육성 캠프",backbone:"BACKBONE 3×3",united:"RBA UNITED",school:"정기 스쿨",coach:"코치 교육",other:"기타 프로그램"}
};
export function kindHref(locale:Locale,kind:ProgrammeKind){
  return (locale==="en"?"":"/"+locale)+"/opportunities?program="+kind+"#opportunity-list";
}
