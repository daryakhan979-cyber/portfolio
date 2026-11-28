/**
 * Home-page sections in display order. A section whose data is empty is hidden
 * everywhere: on the page, in the navbar and in the command palette.
 */
import {
  awards,
  certifications,
  education,
  experience,
  languages,
  leadership,
  projects,
  publications,
  referees,
  skills,
  teaching,
  testScores,
} from "@/data/profile";

export type SectionId =
  | "about"
  | "education"
  | "experience"
  | "publications"
  | "certifications"
  | "projects"
  | "teaching"
  | "awards"
  | "skills"
  | "languages"
  | "leadership"
  | "referees"
  | "contact";

export interface SectionLink {
  id: SectionId;
  label: string;
  /** Shown in the desktop navbar (the rest are in the drawer and command palette). */
  primary: boolean;
}

const ALL_SECTIONS: (SectionLink & { visible: boolean })[] = [
  { id: "about", label: "About", primary: true, visible: true },
  { id: "education", label: "Education", primary: true, visible: education.length > 0 },
  { id: "experience", label: "Experience", primary: true, visible: experience.length > 0 },
  { id: "publications", label: "Publications", primary: true, visible: publications.length > 0 },
  { id: "certifications", label: "Certifications", primary: true, visible: certifications.length > 0 },
  { id: "projects", label: "Projects", primary: true, visible: projects.length > 0 },
  { id: "teaching", label: "Teaching", primary: false, visible: teaching.length > 0 },
  { id: "awards", label: "Awards", primary: false, visible: awards.length > 0 },
  { id: "skills", label: "Skills", primary: false, visible: Object.keys(skills).length > 0 },
  { id: "languages", label: "Languages & Tests", primary: false, visible: languages.length + testScores.length > 0 },
  { id: "leadership", label: "Leadership", primary: false, visible: leadership.length > 0 },
  { id: "referees", label: "Referees", primary: false, visible: referees.length > 0 },
  { id: "contact", label: "Contact", primary: true, visible: true },
];

export const sectionLinks: SectionLink[] = ALL_SECTIONS.filter((s) => s.visible).map(
  ({ id, label, primary }) => ({ id, label, primary }),
);
