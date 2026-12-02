import { getPartnerForPath, partners, type Partner } from "./partners";

const storageKey = "kairos_partner_referral";
let currentReferral: Partner | undefined;

// Keep attribution within this browser tab, including navigation away from
// the partner page. A referral is a lead source, never discount authorization.
export function rememberPartnerReferral(partner: Partner) {
  currentReferral = partner;
  try {
    window.sessionStorage.setItem(storageKey, partner.slug);
  } catch {
    // The in-memory value still works when browser storage is blocked.
  }
}

export function getPartnerReferral(): Partner | undefined {
  if (typeof window === "undefined") return undefined;
  const routePartner = getPartnerForPath(window.location.pathname);
  if (routePartner) {
    rememberPartnerReferral(routePartner);
    return routePartner;
  }
  try {
    const slug = window.sessionStorage.getItem(storageKey);
    if (slug && Object.hasOwn(partners, slug)) return partners[slug];
  } catch {
    // Fall back to this session's in-memory attribution.
  }
  return currentReferral;
}

export function withPartnerReferral(message: string): string {
  const partner = getPartnerReferral();
  if (!partner) return message;
  return `${message}\n\nReferral partner: ${partner.name}\nReferral source: ${partner.slug}\nPartner page: /${partner.slug}`;
}
