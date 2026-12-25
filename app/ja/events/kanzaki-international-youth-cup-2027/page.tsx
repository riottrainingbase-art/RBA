import { redirect } from "next/navigation";

// The cup is now presented as a same-days section of the Kozaki development
// camp page (merged 2026-12-25). This URL permanently folds into it.
export default function Page() {
  redirect("/ja/events/chiba-development-camp-2027#kanzaki-cup");
}
