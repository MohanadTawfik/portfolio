/**
 * Real identity — sourced from the live portfolio (mohanadtawfik.vercel.app).
 * Every fact the site renders traces back here or to the other files in
 * src/data/. Nothing is hardcoded in components.
 *
 * Handles are the root facts; profile URLs derive from them, so a renamed
 * account is fixed in exactly one place. Components never parse these URLs.
 */
import photo from "../assets/profile.webp";

/**
 * @typedef {Object} Profile
 * @property {string} name             full legal name (SEO, footer, copyright)
 * @property {string} brand            short display name (navbar)
 * @property {string} initials         monogram fallback
 * @property {string} location         About location card
 * @property {string} email            professional email
 * @property {string} whatsapp         digits-only international number (wa.me/<n>)
 * @property {string} whatsappPrefill  English opener for the WhatsApp CTA
 * @property {string} whatsappPrefillAr Arabic opener for the WhatsApp CTA
 * @property {string} githubUser       GitHub username — root of every GitHub URL
 * @property {string} github           public GitHub profile URL (derived)
 * @property {string} linkedinHandle   LinkedIn vanity handle — root of the URL
 * @property {string} linkedin         public LinkedIn URL (derived)
 * @property {string} siteUrl          canonical site URL (SEO sync reference)
 * @property {string} cvFile           CV path ("./cv.pdf" — file not shipped yet)
 * @property {string} photo            real portrait import
 * @property {string} timezone         contact-section local time zone
 */

/** GitHub username — the single root for all GitHub URLs on the site. */
const githubUser = "MohanadTawfik";
/** LinkedIn vanity handle — the single root for the LinkedIn URL + display. */
const linkedinHandle = "mohanadtawfik";

export const profile = {
  /** Full legal name (SEO, footer, schema.org). */
  name: "Mohanad Tawfik Sultan Abdulaziz",
  /** Short display name used in the navbar. */
  brand: "Mohanad Abdulaziz",
  /** Monogram fallback (matches the original site's brand mark). */
  initials: "MA",
  /** Location shown in the About card. */
  location: "Yemen · Remote Worldwide",
  /** Professional email. */
  email: "mohanad.t.abdulaziz@gmail.com",
  /** WhatsApp number, international format, digits only (wa.me/<number>). */
  whatsapp: "967775132702",
  /** Pre-filled professional opener for the WhatsApp CTA (from the live site). */
  whatsappPrefill:
    "Hi Mohanad, I visited your portfolio and would like to discuss a role or project with you.",
  /** Pre-filled professional opener for the WhatsApp CTA (Arabic). */
  whatsappPrefillAr:
    "مرحباً مهند، زرت ملفك الشخصي وأرغب في مناقشة وظيفة أو مشروع معك.",
  /** Public profiles — derived from the handles above. */
  githubUser,
  github: `https://github.com/${githubUser}`,
  linkedinHandle,
  linkedin: `https://www.linkedin.com/in/${linkedinHandle}`,
  /** Canonical site URL — keep in sync with index.html canonical + sitemap. */
  siteUrl: "https://mohanadtawfik.vercel.app",
  /**
   * CV download. The live site does not expose a CV yet — drop the real file
   * at public/cv.pdf and this link goes live as-is. Until then the hero CTA
   * points here and the docs flag it as the one remaining content TODO.
   */
  cvFile: "./cv.pdf",
  /** Real portrait (from the live site), imported above. */
  photo,
  /** Contact timezone shown in the contact section. */
  timezone: "Asia/Aden",
};

/** Absolute GitHub repository URL — the account name lives only here. */
export const githubRepoUrl = (slug) => `https://github.com/${githubUser}/${slug}`;
