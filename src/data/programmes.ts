export interface ProgrammeStep {
  title: string;
  description: string;
}

export interface ProgrammeLink {
  label: string;
  to: string;
}

export interface Programme {
  slug: string;
  number: string;
  shortName: string;
  headline: string;
  tagline: string;
  description: string;
  iconKey: string;
  image: string;
  accentClass: string;
  steps: ProgrammeStep[];
  ctaPrimary: { label: string; to: string };
  ctaSecondary?: { label: string; to: string };
  ctaTertiary?: { label: string; to: string };
  linkedProgrammes: ProgrammeLink[];
  keyPoints: string[];
}

export interface ConnectStep {
  verb: string;
  iconKey: string;
  description: string;
}

export interface CountyEvent {
  id: string;
  title: string;
  slug: string;
  date: string;
  time: string;
  venue: string;
  county: string;
  theme: string;
  status: string;
  confirmed: boolean;
  poster_url: string | null;
  summary: string;
  description: string;
  highlights: string[];
  video_url: string | null;
  published: boolean;
}
