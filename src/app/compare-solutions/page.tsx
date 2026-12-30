import { permanentRedirect } from "next/navigation";

export default function CompareSolutionsRedirectPage() {
  permanentRedirect("/solutions#compare");
}
