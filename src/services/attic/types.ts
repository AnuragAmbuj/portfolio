import { ReactNode } from "react";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "site" | "docs" | "repo";
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectSnippet {
  title: string;
  lines: string[];
}

export interface Challenge {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  icon: ReactNode;
  tags: string[];
  screenshots: ProjectScreenshot[];
  links: ProjectLink[];
  snippet?: ProjectSnippet;
  steps: ProjectHighlight[];
  productPath?: string;
}
