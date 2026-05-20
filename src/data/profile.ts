// Single source of truth for portfolio content.
// Populated from LinkedIn profile (https://www.linkedin.com/in/rahilqureshii/).
// Edit freely — types below keep things in shape.

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  bullets: string[];
};

export type Project = {
  name: string;
  description: string;
  tags?: string[];
  href?: string;
};

export type Education = {
  school: string;
  degree: string;
  start: string;
  end: string;
  notes?: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const profile = {
  name: "Rahil Qureshi",
  headline: "Executive @DataEngine",
  location: "Pune District, Maharashtra, India",
  about:
    "Mobile and desktop application engineer with 4+ years building production apps across medical lab software, ed-tech, and inventory domains. I work primarily in Flutter and Android, with a strong foundation in SQL, real-time data, and cloud-backed mobile architectures.",

  experience: [
    {
      company: "DataEngine",
      role: "Executive",
      start: "Mar 2025",
      end: "Present",
      location: "Pune, Maharashtra, India · Hybrid",
      bullets: [
        "Developing Windows and mobile applications for medical laboratories.",
        "Working across research, mobile application development, and adjacent product engineering skills.",
      ],
    },
    {
      company: "STEMM One Cloudworks Pvt Ltd",
      role: "Flutter Developer",
      start: "Sep 2024",
      end: "Mar 2025",
      location: "Pune, Maharashtra, India · On-site",
      bullets: [
        "Built Android and Flutter applications across a range of client deliverables.",
      ],
    },
    {
      company: "Virtusa",
      role: "Software Engineer",
      start: "Jun 2022",
      end: "Aug 2024",
      location: "Hyderabad, Telangana, India",
      bullets: [
        "Shipped Android and Flutter applications across enterprise client engagements.",
        "Worked across 16+ related skills spanning mobile, backend integration, and tooling.",
      ],
    },
    {
      company: "AcadPal",
      role: "Flutter Developer",
      start: "Jul 2021",
      end: "May 2022",
      location: "Pune, Maharashtra, India",
      bullets: [
        "Built Android and Flutter applications for an education-technology product.",
      ],
    },
    {
      company: "Hungreebee Technologies LLP",
      role: "Flutter Developer (Internship)",
      start: "Aug 2021",
      end: "Oct 2021",
      location: "Pune, Maharashtra, India",
      bullets: [
        "Internship focused on Flutter and Android development.",
      ],
    },
  ] satisfies Experience[],

  projects: [
    {
      name: "Steel Godown",
      description:
        "Web-based inventory management and tracking system. Real-time stock levels across categories and locations, seamless purchase/sale/transfer workflows, per-transaction reporting, and a clean UI tuned for complex inventory operations.",
      tags: ["OOP", "SQL", "Web"],
    },
    {
      name: "GF CET/JEE",
      description:
        "MHT-CET / JEE exam preparation app for Godavari College of Engineering, Jalgaon. 500+ downloads.",
      tags: ["Flutter", "Android", "Education"],
    },
    {
      name: "TraceFace: Face Attendance",
      description:
        "Kiosk-mode attendance app for workplaces using on-device face recognition. Built at STEMM One Cloudworks — handles enrollment, check-in/out, and syncs records to the cloud.",
      tags: ["Flutter", "Android", "Firebase"],
      href: "https://play.google.com/store/apps/details?id=com.trace.trace_attendance_kiosk&hl=en",
    },
  ] as Project[],

  skills: {
    Mobile: ["Flutter", "Android", "Mobile Application Development"],
    Desktop: ["Windows Application Development", "Flutter Desktop", "WinUI"],
    "Backend & Data": [
      "Oracle SQL",
      "PLSQL",
      "SQL",
      "Cloud Firestore",
      "Supabase",
      "WebSocket",
      "SFTP",
    ],
    Foundations: [
      "Object-Oriented Programming",
      "Programming Languages",
      "Research Skills",
    ],
  } as Record<string, string[]>,

  education: [
    {
      school: "Zeal College of Engineering & Research, Pune",
      degree: "Bachelor of Engineering — Computer Engineering",
      start: "2019",
      end: "2022",
    },
    {
      school: "Somayya Polytechnic",
      degree: "Diploma in Computer Science and Engineering",
      start: "2016",
      end: "2019",
      notes: "Grade: 80.45%",
    },
  ] satisfies Education[],

  certifications: [] as Array<{ name: string; issuer: string; year: string }>,

  contact: {
    email: "rahilq838@gmail.com",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/rahilqureshii/" },
      { label: "GitHub", href: "https://github.com/rahilq838" },
    ] satisfies SocialLink[],
  },
};
