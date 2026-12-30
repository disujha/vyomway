import { permanentRedirect } from "next/navigation";

export default function PartnershipsRedirectPage() {
  permanentRedirect("/about#partnerships");
}
