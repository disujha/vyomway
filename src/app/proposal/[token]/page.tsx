import type { Metadata } from "next";
import { PrivateProposalView } from "@/components/proposal/PrivateProposalView";

export const metadata: Metadata = {
  title: "Private Developer Proposal — VYOMWAY",
  description:
    "Access-controlled Metro connectivity feasibility proposal prepared by VYOMWAY.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function PrivateDeveloperProposalPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <PrivateProposalView token={token} />;
}
