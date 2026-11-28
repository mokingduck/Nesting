export type Phase = { id: string; name: string; summary: string; we: string[]; you: string[]; outcome: string };

export const PHASES: Phase[] = [
  {
    id: "talk",
    name: "Talk",
    summary: "A short call about how your team gets this done today.",
    we: ["Ask how you collect RSVPs, volunteers or members now", "Look at the spreadsheets, forms and chats you already use", "Say plainly if you do not need us"],
    you: ["Thirty minutes", "A rough idea of your budget and your next big date"],
    outcome: "We both know whether this is a fit.",
  },
  {
    id: "plan",
    name: "Plan",
    summary: "One price and one schedule, in writing, before any work.",
    we: ["Write what we will build, and what we will leave for later", "Give a fixed price and dates for each step", "Suggest a smaller first version if the budget is tight"],
    you: ["Read it and tell us what is wrong", "Pay the first half to begin"],
    outcome: "A short document you can show your board.",
  },
  {
    id: "build",
    name: "Build",
    summary: "You try a working version on your own phone, early.",
    we: ["Share a live link as soon as the first screen works", "Change things the moment you point at them", "Test sign-in and permissions with every role"],
    you: ["Try it and say what feels wrong", "Share real wording and photos"],
    outcome: "An app you have already used before it launches.",
  },
  {
    id: "handoff",
    name: "Hand over",
    summary: "The keys, the guide and a walkthrough with whoever will run it.",
    we: ["Move the code, hosting and data into your accounts", "Write the guide for running it without us", "Walk your organizer through it on a call"],
    you: ["Pay the second half when it works", "Choose whether to add the care plan"],
    outcome: "You own it, and you can run it.",
  },
];
