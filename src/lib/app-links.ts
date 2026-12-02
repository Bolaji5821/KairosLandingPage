export type SignupIntent = "talent" | "company";

const APP_URL = "https://app.kairosng.com";

export function getAppLoginUrl() {
  return `${APP_URL}/auth/login`;
}

export function getAppJobUrl(jobId: string) {
  return `${APP_URL}/jobs/${encodeURIComponent(jobId)}`;
}

export function getAppSignupUrl(intent: SignupIntent) {
  return `${APP_URL}/auth/onboarding?intent=${intent}`;
}
