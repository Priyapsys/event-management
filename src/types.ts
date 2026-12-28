export type RoutePath = "/" | "/about" | "/enquire";

export type ChapterId = "top" | "services" | "process" | "about" | "team" | "enquire";

export interface ServiceItem {
  number: string;
  name: string;
  description: string;
  serviceParam: string;
}

export interface SmallEventCard {
  number: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

export interface FieldNotePhoto {
  src: string;
  alt: string;
  caption: string;
  label: string;
  service: string;
  rotation: string;
}

export interface RouteStep {
  marker: string;
  title: string;
  description: string;
  coord?: string;
  tiltClass: string;
  isCta?: boolean;
}

export interface ValueItem {
  number: string;
  name: string;
  body: string;
}

export interface TeamMember {
  role: string;
  name: string;
  image: string;
  alt: string;
  rotation: string;
}

export interface EnquiryFormState {
  name: string;
  contact: string;
  eventType: string;
  date: string;
  city: string;
  guests: string;
  budget: string;
  notes: string;
}
