/**
 * Real identity — sourced from the live portfolio (mohanadtawfik.lovable.app).
 * Every fact the site renders traces back here or to the other files in
 * src/data/. Nothing is hardcoded in components.
 */
import photo from "../assets/profile.webp";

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
  /** Formatted number for display. */
  phoneDisplay: "(+967) 775-132-702",
  /** Pre-filled professional opener for the WhatsApp CTA (from the live site). */
  whatsappPrefill:
    "Hi Mohanad, I visited your portfolio and would like to discuss a role or project with you.",
  /** Pre-filled professional openers for the WhatsApp CTA. */
  whatsappPrefillAr:
    "مرحباً مهند، زرت ملفك الشخصي وأرغب في مناقشة وظيفة أو مشروع معك.",
  /** Public profiles. */
  github: "https://github.com/MohanadTawfik",
  linkedin: "https://www.linkedin.com/in/mohanadtawfik",
  /** Canonical site URL — used in SEO docs and the sitemap. */
  siteUrl: "https://mohanadtawfik.lovable.app",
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
