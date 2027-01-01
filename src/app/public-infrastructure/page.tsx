import { permanentRedirect } from "next/navigation";

export default function PublicInfrastructureRedirectPage() {
  permanentRedirect("/public-authorities");
}
