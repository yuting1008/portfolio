export type Palette = {
  base: string;
  blobs: { color: string; at: string }[];
};

export type Project = {
  slug: string;
  title: string;
  label: string;
  year?: string;
  section: "work" | "side-quest";
  summary: string;
  details?: string[];
  stack?: string[];
  links?: { label: string; href: string }[];
  confidential?: boolean;
  cover?: { src: string; alt: string; still?: string };
  palette: Palette;
};

export const projects: Project[] = [
  {
    slug: "futureclassroom",
    title: "FutureClassroom",
    label: "Internship",
    year: "2026",
    section: "work",
    summary:
      "A course analysis dashboard at National Taiwan University that presents AI analysis results to students and professors.",
    details: [
      "Built during my internship at Computer and Information Management Division, Office of Academic Affairs at NTU.",
    ],
    stack: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    cover: {
      src: "/covers/futureclassroom-dashboard.mp4",
      still: "/covers/futureclassroom-dashboard-still.jpg",
      alt: "The NTU Classroom Interaction Analytics dashboard on a laptop, showing a class status breakdown, peak and lowest activity periods, a chart of student activity over the lecture and a classroom seating map",
    },
    palette: {
      base: "#5f8fd0",
      blobs: [
        { color: "#b4dcf2", at: "12% 18%" },
        { color: "#2f5fb8", at: "86% 82%" },
        { color: "#8fd1c4", at: "78% 12%" },
      ],
    },
  },
  {
    slug: "futureclassroom-chatbot",
    title: "FutureClassroom AI Chatbot",
    label: "Internship",
    year: "2026",
    section: "work",
    summary:
      "An AI chatbot that answers frequently asked questions about FutureClassroom.",
    details: [
      "Built during my internship at Computer and Information Management Division, Office of Academic Affairs at NTU.",
    ],
    stack: ["Python", "TypeScript", "React", "Vite", "Tailwind CSS"],
    cover: {
      src: "/covers/futureclassroom-chatbot-chat.mp4",
      still: "/covers/futureclassroom-chatbot-chat-still.jpg",
      alt: "A chat with the FutureClassroom squirrel assistant: asked how to connect the projector, it says to plug both the HDMI and USB cables from the wireless projection transmitter into your laptop",
    },
    palette: {
      base: "#8379d4",
      blobs: [
        { color: "#cbbcf4", at: "18% 82%" },
        { color: "#4f45b8", at: "82% 18%" },
        { color: "#efb6d6", at: "88% 88%" },
      ],
    },
  },
  {
    slug: "siemens-buildingx",
    title: "Siemens BuildingX AI Agent",
    label: "Capstone Project",
    year: "2026",
    section: "work",
    summary: "",
    confidential: true,
    palette: {
      base: "#2a3240",
      blobs: [
        { color: "#46546b", at: "22% 30%" },
        { color: "#1b222d", at: "82% 82%" },
        { color: "#56667f", at: "72% 18%" },
      ],
    },
  },
  {
    slug: "expert-finder",
    title: "Expert Finder",
    label: "Internship",
    year: "2025",
    section: "work",
    summary:
      "A Microsoft Teams message extension for Copilot that lets people find experts by skills, location and availability through Microsoft Graph.",
    details: ["Built during my internship at Microsoft."],
    stack: ["Azure", "JavaScript", "Teams Toolkit", "Graph API"],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/yuting1008/MSFT-Expert-Finder",
      },
    ],
    cover: {
      src: "/covers/expert-finder-flow.mp4",
      still: "/covers/expert-finder-teams.webp",
      alt: "Expert Finder in Microsoft Teams on a laptop, showing a search for Azure and the matching expert card",
    },
    palette: {
      base: "#dc8a55",
      blobs: [
        { color: "#f7c98f", at: "14% 24%" },
        { color: "#c45a3a", at: "86% 74%" },
        { color: "#efa49d", at: "72% 10%" },
      ],
    },
  },
  {
    slug: "cosign",
    title: "Cosign",
    label: "Hackathon Project",
    year: "2026",
    section: "side-quest",
    summary:
      "A gamified web app that helps family and friends of Deaf people learn American Sign Language (ASL).",
    details: ["Built during Cal Hacks 13.0."],
    stack: ["Python", "TypeScript", "React", "SpacetimeDB"],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/yuting1008/cosign",
      },
    ],
    cover: {
      src: "/covers/cosign-learn-centered.png",
      alt: "Cosign in a browser, showing the Learn page with a First words lesson to continue and lessons for Family and Mealtime",
    },
    palette: {
      base: "#4b9e86",
      blobs: [
        { color: "#acdec3", at: "20% 20%" },
        { color: "#2b7a67", at: "80% 82%" },
        { color: "#f1d38c", at: "86% 14%" },
      ],
    },
  },
  {
    slug: "coachcue",
    title: "CoachCue",
    label: "Course Project",
    year: "2026",
    section: "side-quest",
    summary:
      "CoachCue lets a soccer coach speak feedback into earbuds during practice, ties each remark to the moment on video, and turns it into a coach-approved note and assignment for every player.",
    details: ["Built during UC Berkeley CS160."],
    stack: ["Swift"],
    cover: {
      src: "/covers/coachcue.gif",
      still: "/covers/coachcue-still.png",
      alt: "CoachCue on an iPhone, showing the Riverside FC U14 Girls home screen with sessions awaiting review, processing and upcoming",
    },
    palette: {
      base: "#c9576e",
      blobs: [
        { color: "#f4b0a8", at: "18% 22%" },
        { color: "#8f2f52", at: "84% 80%" },
        { color: "#f2d08a", at: "80% 12%" },
      ],
    },
  },
];

export function projectsIn(section: Project["section"]) {
  return projects.filter((project) => project.section === section);
}

export function findProject(section: Project["section"], slug: string) {
  return projects.find(
    (project) =>
      project.section === section &&
      project.slug === slug &&
      !project.confidential,
  );
}

export function projectHref(project: Project) {
  return project.section === "work"
    ? `/work/${project.slug}`
    : `/side-quest/${project.slug}`;
}
