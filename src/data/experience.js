/**
 * Real experience timeline — sourced from the live portfolio, newest first.
 *
 * @typedef {Object} ExperienceItem
 * @property {string}  id        selects the translated copy in i18n → experience.items.<id>
 *                              (role, organization, period, bullets[])
 * @property {boolean} [current] highlights the newest entry on the timeline
 * @property {string}  [badgeKey] renders an extra milestone badge → experience.badges.<key>
 * @property {string[]} [tech]   chips (proper nouns, kept only where the source lists them)
 */

/** @type {ExperienceItem[]} */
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
