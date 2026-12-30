import { permanentRedirect } from "next/navigation";

export default function StationsRedirectPage() {
  permanentRedirect("/atlas#station-studies");
}
