export type Entry = {
  start: string;
  end: string;
  place: string;
  role: string;
  url: string;
  current?: boolean;
};

export const experience: Entry[] = [
  {
    start: "Feb 2026",
    end: "Present",
    place: "National Taiwan University",
    role: "Software Engineer Intern",
    url: "https://www.ntu.edu.tw/",
    current: true,
  },
  {
    start: "Aug 2025",
    end: "Dec 2025",
    place: "Appier",
    role: "Technical Solution Engineer Intern",
    url: "https://www.appier.com/",
  },
  {
    start: "Jul 2024",
    end: "Jun 2025",
    place: "Microsoft",
    role: "Technical Architect Intern",
    url: "https://www.microsoft.com/en-us/hub",
  },
  {
    start: "Feb 2024",
    end: "Jun 2024",
    place: "PricewaterhouseCoopers (PwC)",
    role: "Application Consultant Intern",
    url: "https://www.pwc.com/",
  },
  {
    start: "Jul 2023",
    end: "Aug 2023",
    place: "DBS Bank",
    role: "Data Engineer Intern",
    url: "https://www.dbs.com/",
  },
];

export const education: Entry[] = [
  {
    start: "Aug 2026",
    end: "May 2027",
    place: "University of California, Berkeley",
    role: "Master of Engineering, Electrical Engineering and Computer Sciences",
    url: "https://www.berkeley.edu/",
    current: true,
  },
  {
    start: "Sep 2021",
    end: "Jun 2026",
    place: "National Taiwan University",
    role: "Bachelor of Business Administration, Information Management",
    url: "https://www.ntu.edu.tw/",
  },
  {
    start: "Feb 2026",
    end: "Jun 2026",
    place: "Lille Catholic University",
    role: "Exchange Student, Software Engineering",
    url: "https://www.univ-catholille.fr/",
  },
];
