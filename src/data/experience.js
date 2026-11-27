/**
 * Real experience timeline — sourced from the live portfolio, newest first.
 * - `id` selects the translated copy in src/i18n/en.js / ar.js → experience.items.<id>
 * - `current` highlights the newest entry on the timeline.
 * - `badgeKey` renders an extra milestone badge → experience.badges.<key>.
 * - `tech` chips are proper nouns, kept only where the source lists them.
 */
export const experience = [
  {
    id: "consultant",
    current: true,
    tech: ["PHP", "Laravel", "React", "Node.js", "Flutter", "Python"],
  },
  { id: "mohaseb" },
  { id: "oas" },
  { id: "hackathon", badgeKey: "secondPlace" },
  { id: "albaha" },
];
