/**
 * External destinations referenced throughout the site copy.
 * Each one can be overridden without a code change by setting the matching
 * NEXT_PUBLIC_* environment variable (see .env.example). Until a real URL is
 * configured the link falls back to the help desk so no call to action dead-ends.
 */
const HELP_DESK_EMAIL = "success@APEXarsenal.us";

const env = (key: string, fallback: string) => process.env[key] || fallback;

export const links = {
  helpDeskEmail: HELP_DESK_EMAIL,
  helpDesk: `mailto:${HELP_DESK_EMAIL}`,
  solicitation: env("NEXT_PUBLIC_SOLICITATION_URL", "https://sam.gov/workspace/contract/opp/17f8feb450c74fdf98a1662fcb16d4bd/view"),
  rubric: env("NEXT_PUBLIC_RUBRIC_URL", `mailto:${HELP_DESK_EMAIL}?subject=Assessment%20rubric%20request`),
  account: env("NEXT_PUBLIC_ACCOUNT_URL", "https://ousd.appianportalsgov.com/4c7b1645-de77-425a-99a8-42c4ffcb0b2a-registration-portal"),
  submit: env("NEXT_PUBLIC_SUBMIT_URL", `mailto:${HELP_DESK_EMAIL}?subject=Solution%20submission`),
  manageSubmission: env("NEXT_PUBLIC_MANAGE_SUBMISSION_URL", `mailto:${HELP_DESK_EMAIL}?subject=Manage%20my%20submission`),
  governmentMarketplace: env("NEXT_PUBLIC_GOVERNMENT_MARKETPLACE_URL", `mailto:${HELP_DESK_EMAIL}?subject=Government%20Marketplace%20access`),
  officeHours: env("NEXT_PUBLIC_OFFICE_HOURS_URL", "https://outlook.office365.us/book/APEXArsenalOfficeHours@theari.us/?ismsaljsauthenabled"),
  videoMarketplace: env("NEXT_PUBLIC_VIDEO_MARKETPLACE_URL", ""),
  videoSubmission: env("NEXT_PUBLIC_VIDEO_SUBMISSION_URL", ""),
  videoGovernment: env("NEXT_PUBLIC_VIDEO_GOVERNMENT_URL", ""),
};

/**
 * Registration and submissions are not yet open. While true, every submit /
 * manage / marketplace-access / explore action renders grayed out with the
 * note below. Flip to false (or set NEXT_PUBLIC_SUBMISSIONS_OPEN=true) on opening day.
 */
export const SUBMISSIONS_CLOSED = process.env.NEXT_PUBLIC_SUBMISSIONS_OPEN !== "true";
export const OPENING_NOTE = "Note: Registration and submissions open 1 December, 2026";

/** True when a link is still pointing at the help-desk fallback. */
export const isFallback = (href: string) => href.startsWith("mailto:");
