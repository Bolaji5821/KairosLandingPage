export interface Partner {
  slug: string;
  name: string;
  shortName: string;
  discountPercent: number;
  heroImage: { src: string; alt: string };
}

// Add future partners here, then render PartnerLanding from their route.
// These are marketing terms; eligibility is confirmed with each quote.
export const partners: Record<string, Partner> = {
  nextgenvp: {
    slug: "nextgenvp",
    name: "NextGen Venture Partners",
    shortName: "NextGen",
    discountPercent: 20,
    heroImage: {
      src: "/nextgen-partnership-hero-v2.png",
      alt: "Kairos Nexus Global and NextGen Venture Partners partnership. Kairos partners with NextGen to bring the future of hiring closer to companies in the partners’ network.",
    },
  },
};

export function getPartnerForPath(pathname: string): Partner | undefined {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  return Object.hasOwn(partners, slug) ? partners[slug] : undefined;
}
