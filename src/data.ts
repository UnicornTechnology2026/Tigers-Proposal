// Edit the client name here once — it updates everywhere in the proposal.
export const CLIENT_NAME = "Tiger's Barrel";

export const COMPANY = {
  name: "Unicorn Events",
  type: "Social Media Marketing Agency",
  mobile: "+91 99212 24567",
  website: "www.unicorevent.com",
};

export const PROPOSAL = {
  title: "SOCIAL MEDIA MARKETING PROPOSAL",
  number: "UT/KFR/OOI",
  date: "24 November 2026",
  preparedBy: "Unicorn Event",
  category: "Social Media Marketing Services",
};

export const TOTAL_PAGES = 6;

export type ServiceIcon =
  | "reel"
  | "story"
  | "highlight"
  | "profile"
  | "report"
  | "visit"
  | "image";

export const SERVICES: {
  name: string;
  description: string;
  quantity: string;
  icon: ServiceIcon;
}[] = [
  {
    name: "Reels (Shoot + Edit)",
    description: "Video shooting, editing, and creation of engaging reels",
    quantity: "2 per month",
    icon: "reel",
  },
  {
    name: "Social Media Posts",
    description: "Creative and engaging posts to boost your brand visibility.",
    quantity: "10 per month",
    icon: "image",
  },
  {
    name: "Stories",
    description: "Regular social media stories to maintain audience engagement",
    quantity: "15 per month",
    icon: "story",
  },
  {
    name: "Instagram Highlights",
    description: "Highlight cover design and profile highlight setup",
    quantity: "One-time setup",
    icon: "highlight",
  },

  {
    name: "Bio Optimization",
    description: "Instagram bio improvement and profile optimization",
    quantity: "One-time setup",
    icon: "profile",
  },
  {
    name: "Performance Reporting",
    description: "Monthly social media performance analysis and reporting",
    quantity: "Every month",
    icon: "report",
  },
];

export const NOTES: string[] = [
  "Social media marketing services will continue for three consecutive months.",
  "Content will be planned and executed according to the agreed monthly schedule.",
  "The client will provide the necessary brand information, images, videos, and approvals wherever required.",
  "Any additional services outside the agreed scope will be discussed separately.",
  "Performance reports will be shared every month.",
  "The service provider and client will coordinate regularly to ensure smooth execution.",
];
