import type { Metadata } from "next";
import { PartnerLanding } from "@/components/partners/partner-landing";
import { partners } from "@/lib/partners";

const partner = partners.nextgenvp;

export const metadata: Metadata = {
  title: "Kairos × NextGen Venture Partners | Your next hire",
  description:
    "Build your team with skilled African talent. Startups in the NextGen Venture Partners network receive 20% off eligible talent payments through Kairos.",
  alternates: { canonical: "https://kairosng.com/nextgenvp" },
  openGraph: {
    title: "Kairos × NextGen Venture Partners",
    description: "The right people for your next stage of growth. Exclusive 20% partner discount on eligible talent payments.",
    url: "https://kairosng.com/nextgenvp",
  },
};

export default function NextGenPage() {
  return <PartnerLanding partner={partner} />;
}
