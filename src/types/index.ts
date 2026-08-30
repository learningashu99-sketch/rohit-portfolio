/**
 * TypeScript Data & Component Types for Rohit Rai Portfolio
 */

export interface Creator {
  id: string;
  name: string;
  category: string;
  handle?: string;
  image?: string;
  logoUrl?: string;
  videoUrl?: string;
  posterUrl?: string;
  description?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
  posterUrl?: string;
  thumbnail?: string;
  creatorOrClient?: string;
  duration?: string;
  aspectRatio?: '16:9' | '9:16' | '2.39:1';
  tools?: string[];
  description?: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterCategory: string;
  videoUrl?: string;
  posterUrl?: string;
  aspectRatio?: '16:9' | '9:16' | '2.39:1';
  clientOrCreator?: string;
  description?: string;
  duration?: string;
  tools?: string[];
  featured?: boolean;
}

export type ToolCategory = 'editing' | 'color' | 'vfx' | 'audio' | 'workflow';

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  tagline?: string;
  description: string;
  workflowRole?: string;
  iconName?: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number | string;
  suffix?: string;
  description?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface CarouselControllerProps {
  activeIndex: number;
  totalItems: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect?: (index: number) => void;
  className?: string;
}
