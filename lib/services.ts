// The six things Nesting builds. Used on the home page, /services and the request form.
export type Service = {
  id: string;
  name: string;
  short: string;
  lead: string;
  gets: string[];
  goodFor: string[];
  topic: string; // matches an option in the request form
  example?: { label: string; href: string };
};

export const SERVICES: Service[] = [
  {
    id: "websites",
    name: "Websites",
    short: "A clear front door that works on a phone.",
    lead: "Most visitors will open your site on a phone, in a hurry, looking for one thing: when, where, or how to reach you. We design for that moment first.",
    gets: [
      "Up to five pages, written with you and designed phone-first",
      "Events, contact details and a request form that emails you",
      "Your domain and hosting set up in your own accounts",
      "A written guide for editing the site yourself",
    ],
    goodFor: ["Clubs and leagues", "Local businesses", "Cultural associations"],
    topic: "Website",
  },
  {
    id: "members",
    name: "Member accounts",
    short: "Sign-in, approval and a view for each role.",
    lead: "When some information is only for members, you need accounts. We set up sign-in that people can actually use, with an approval step so you decide who gets in.",
    gets: [
      "Email sign-in, with an optional Google button",
      "Admin approval for new accounts",
      "Roles for members, admins and an owner",
      "Permission rules, tested for every role",
    ],
    goodFor: ["Membership groups", "Faith communities", "School organizations"],
    topic: "Member app and sign-in",
  },
  {
    id: "events",
    name: "Events and volunteers",
    short: "Open jobs, RSVPs and rosters in one place.",
    lead: "A group chat is good at saying hello and poor at counting. We replace the scroll-back with one board where people see what is open and answer in a tap.",
    gets: [
      "A volunteer board showing the spots left for each job",
      "RSVPs: going, maybe, or can’t make it",
      "A roster for organizers showing who is coming",
      "A “your jobs” list so volunteers can find their own shifts",
    ],
    goodFor: ["Festivals and fundraisers", "Youth programs", "Community groups"],
    topic: "Events and volunteer tools",
    example: { label: "See GATSapp", href: "/work/gatsapp" },
  },
  {
    id: "ai",
    name: "Drafting helpers",
    short: "AI that writes the first draft. A person sends it.",
    lead: "Writing the same announcement for the tenth time is the job a draft helper does well. It suggests; your organizer reads, edits and decides.",
    gets: [
      "Draft an event, with volunteer roles, from a short description",
      "Draft an announcement for WhatsApp or email",
      "Every AI draft is labeled and checked before it goes out",
      "A monthly usage cap you set, so costs stay predictable",
    ],
    goodFor: ["Busy organizers", "Groups that post often"],
    topic: "Events and volunteer tools",
  },
  {
    id: "language",
    name: "Second language",
    short: "Your whole app in the language your members speak.",
    lead: "Translation by software is a start, not a finish. We build the app so it switches language everywhere, then ask a fluent reader to check the wording.",
    gets: [
      "Every screen, button and message available in two languages",
      "A fluent reader reviews the wording before launch",
      "Right-to-left and non-Latin scripts supported",
      "Members pick their language once and it is remembered",
    ],
    goodFor: ["Cultural associations", "Immigrant-serving nonprofits"],
    topic: "Member app and sign-in",
    example: { label: "See it in Tamil", href: "/work/gatsapp" },
  },
  {
    id: "handoff",
    name: "Handoff and care",
    short: "It is yours. We write the guide, and stay on call if you like.",
    lead: "You should never be locked in. The code, hosting and database all live in your accounts, and we write down how to run them. If you would rather not, the care plan keeps us on call.",
    gets: [
      "Code in your GitHub, hosting in your Vercel, data in your Supabase",
      "A setup and maintenance guide in plain language",
      "A walkthrough call with the person who will run it",
      "Optional month-to-month care plan for fixes and updates",
    ],
    goodFor: ["Every project"],
    topic: "Not sure yet",
  },
];
