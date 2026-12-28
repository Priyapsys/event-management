import type {
  FieldNotePhoto,
  RouteStep,
  ServiceItem,
  SmallEventCard,
  TeamMember,
  ValueItem,
} from "../types";

export const FIELD_NOTES_PHOTOS: FieldNotePhoto[] = [
  {
    src: "/assets/wedding-table.jpg",
    alt: "Wedding table with flowers and candles (temporary image)",
    caption: "Weddings — temporary image, replace with yours",
    label: "Weddings",
    service: "Wedding",
    rotation: "-8deg",
  },
  {
    src: "/assets/birthday.jpg",
    alt: "Birthday celebration (temporary image)",
    caption: "Birthdays — temporary image, replace with yours",
    label: "Birthdays",
    service: "Birthday",
    rotation: "12deg",
  },
  {
    src: "/assets/festival.jpg",
    alt: "Festival crowd at night (temporary image)",
    caption: "Festivals — temporary image, replace with yours",
    label: "Festivals",
    service: "Festival / public event",
    rotation: "4deg",
  },
  {
    src: "/assets/corporate.jpg",
    alt: "Corporate event setup (temporary image)",
    caption: "Corporate — temporary image, replace with yours",
    label: "Corporate",
    service: "Corporate event",
    rotation: "-4deg",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    name: "Weddings",
    description: "Full-day planning & coordination",
    serviceParam: "Wedding",
  },
  {
    number: "02",
    name: "Birthdays",
    description: "Kids, milestones & surprises",
    serviceParam: "Birthday",
  },
  {
    number: "03",
    name: "Corporate",
    description: "Launches, offsites & annual days",
    serviceParam: "Corporate event",
  },
  {
    number: "04",
    name: "Festivals",
    description: "Public events & fests",
    serviceParam: "Festival / public event",
  },
  {
    number: "05",
    name: "Private parties",
    description: "House parties & celebrations",
    serviceParam: "Private party",
  },
];

export const ROUTE_STEPS: RouteStep[] = [
  {
    marker: "Start",
    title: "Tell us the day",
    description: "Event type, date, city, guests and budget. Ten minutes, no pressure.",
    coord: "13.0827° N",
    tiltClass: "tilt-left",
  },
  {
    marker: "Checkpoint 01",
    title: "We map it",
    description: "Theme, venue options, vendors and a clear estimate — item by item.",
    coord: "80.2707° E",
    tiltClass: "tilt-right",
  },
  {
    marker: "Checkpoint 02",
    title: "We build it",
    description: "Bookings, decor, food, music and rehearsals, confirmed in writing.",
    coord: "Elev 240m",
    tiltClass: "tilt-left-soft",
  },
  {
    marker: "Finish",
    title: "You live it",
    description: "We run the timeline on the day. You stay with your people.",
    coord: "Last song ♪",
    tiltClass: "tilt-right-soft",
  },
  {
    marker: "Your turn",
    title: "Start here",
    description: "Your date is the first coordinate. The rest is our job.",
    tiltClass: "route-step-cta tilt-left",
    isCta: true,
  },
];

export const VALUES: ValueItem[] = [
  {
    number: "V.01",
    name: "Honest budgets",
    body: "One written estimate before we start. If something costs more later, you hear it from us first, with options — never as a surprise on the final bill.",
  },
  {
    number: "V.02",
    name: "One point of contact",
    body: "You talk to one person who knows the whole route. No repeating yourself to five vendors — we carry the map, you carry the day.",
  },
  {
    number: "V.03",
    name: "Backup for everything",
    body: "Rain plan, power plan, late-vendor plan. A trail guide checks the weather before the climb; we check everything before your guests arrive.",
  },
  {
    number: "V.04",
    name: "You stay a guest",
    body: "On the day, problems come to us, not to you. Your only job is to be in the photos, not behind the scenes.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    role: "Member 01",
    name: "Name to add",
    image: "/assets/ceo-1.jpg",
    alt: "Generated placeholder portrait for team member 1",
    rotation: "-3deg",
  },
  {
    role: "Member 02",
    name: "Name to add",
    image: "/assets/ceo-2.jpg",
    alt: "Generated placeholder portrait for team member 2",
    rotation: "2deg",
  },
  {
    role: "Member 03",
    name: "Name to add",
    image: "/assets/ceo-3.jpg",
    alt: "Generated placeholder portrait for team member 3",
    rotation: "-2deg",
  },
  {
    role: "Member 04",
    name: "Name to add",
    image: "/assets/ceo-4.jpg",
    alt: "Generated placeholder portrait for team member 4",
    rotation: "3deg",
  },
  {
    role: "Member 05",
    name: "Name to add",
    image: "/assets/ceo-5.jpg",
    alt: "Generated placeholder portrait for team member 5",
    rotation: "-3deg",
  },
];

export const EVENT_TYPE_OPTIONS: string[] = [
  "Wedding",
  "Birthday",
  "Corporate event",
  "Festival / public event",
  "Private party",
  "Garden party",
  "Baby shower",
  "Dinner party",
  "Something else",
];

export const BUDGET_OPTIONS: string[] = [
  "Not sure yet",
  "Under ₹1 lakh",
  "₹1–3 lakh",
  "₹3–5 lakh",
  "₹5–10 lakh",
  "Above ₹10 lakh",
];
