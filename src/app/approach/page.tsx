import { permanentRedirect } from "next/navigation";

export default function ApproachRedirectPage() {
  permanentRedirect("/about#approach");
}
