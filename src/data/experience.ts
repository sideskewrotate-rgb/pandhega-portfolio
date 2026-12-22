import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  RecommendationItem,
} from "@/lib/types";

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "exp-01",
    role: "Career Transition — AI Tools, Data Analytics & App Development",
    company: "Independent / Self-Directed Learning",
    location: "Indonesia",
    period: "July 2026 – Present",
    summary:
      "Self-directed development in AI tools, data analytics, and AI-assisted application building for sales pipeline management, manufacturing workflows, and decision support.",
    context:
      "Combining mechanical engineering, production planning, manufacturing operations, and technical B2B sales experience with emerging AI capabilities to build practical digital solutions.",
    focusAreas: [
      "AI-assisted research, workflow automation, and structured problem-solving",
      "Translating business requirements into working prototypes via iterative AI-assisted development",
      "Building personal tools for technical sales pipelines and manufacturing workflows",
      "Applying data-driven thinking and analytics to operational and commercial challenges",
    ],
  },
  {
    id: "exp-02",
    role: "Machine Fitter / Mechanical Assembly & Project Specialist",
    company: "Škoda Group North Region",
    location: "Otanmäki, Kainuu — Finland",
    period: "April 2024 – July 2026",
    summary:
      "Mechanical maintenance, precision assembly, and component inspection across heavy industrial machinery within European quality standards.",
    context:
      "On-site European industrial manufacturing contract focused on precision mechanical fitments, root-cause diagnostics, and reliable heavy machinery operations.",
    focusAreas: [
      "Executed mechanical maintenance and component inspection across heavy machinery with zero safety incidents",
      "Diagnosed root causes of equipment issues during production, reducing unplanned downtime and improving line performance",
      "Partnered with senior technicians to align mechanical fitments with European precision engineering and quality control standards",
      "Applied CNC manufacturing, tooling/jigs, and analytical troubleshooting skills on the shop floor",
    ],
  },
  {
    id: "exp-03",
    role: "Mechanic",
    company: "Škoda Group North Region",
    location: "Plzeň — Czechia",
    period: "October 2023 – April 2024",
    summary:
      "Industrial mechanical assembly and shop-floor operations in a European heavy-manufacturing environment.",
    context:
      "Contract role in Czechia preceding relocation to Škoda Group's Finland operations, building hands-on European industrial assembly discipline.",
    focusAreas: [
      "Industrial mechanical assembly and sub-assembly workflows",
      "Technical drawing interpretation, tolerance verification, and part fitting",
      "Analytical troubleshooting and cross-cultural industrial team collaboration",
    ],
  },
  {
    id: "exp-04",
    role: "Sales Engineer",
    company: "PT. Jaya Metal Teknika",
    location: "Cikarang Selatan, West Java — Indonesia",
    period: "September 2021 – July 2023",
    summary:
      "B2B technical sales for industrial CNC machinery, machine tools, cutting tools, spare parts, and end-to-end installation & aftersales coordination.",
    context:
      "Industrial machinery and spare-parts trading environment serving automotive and oil & gas accounts with principal partners across Europe, the USA, Japan, and Taiwan.",
    focusAreas: [
      "Secured a €206,000+ single-deal for a custom 3-axis Taiwanese CNC machine by pitching Total Cost of Ownership (TCO) and principal support",
      "Built and expanded long-term automotive and oil & gas accounts, achieving 95% customer satisfaction and 30% B2B lead pipeline expansion",
      "Advised engineers and buyers on cutting tools, jigs, and manual machinery (surface grinders, laser cutters, milling/lathes) to resolve machining bottlenecks",
      "Managed end-to-end CNC installation logistics, including 20 cm reinforced concrete foundation specs for zero-downtime commissioning",
    ],
  },
  {
    id: "exp-05",
    role: "Production Planning Control (PPIC)",
    company: "PT. Revolutek Dananjaya Mandiri",
    location: "Cibarusah, West Java — Indonesia",
    period: "June 2020 – June 2021",
    summary:
      "Production scheduling, SAP ERP (MM/PP) workflow optimization, and inventory control for precision oil & gas industrial components.",
    context:
      "Manufacturing environment producing precision industrial spare parts, valves, and wellhead components.",
    focusAreas: [
      "Streamlined production schedules, cutting overtime by 20% while maintaining peak output",
      "Revamped inventory control systems, reducing stock discrepancies by 15% and eliminating redundant manual audits",
      "Eliminated administrative bottlenecks using SAP ERP (MM/PP), boosting overall operational efficiency by 25%",
      "Partnered with procurement and logistics teams, improving On-Time In-Full (OTIF) delivery rates by 10%",
    ],
  },
];

export const EDUCATION_ITEM: EducationItem = {
  institution: "Politeknik ATMI Surakarta",
  degree: "Associate Degree (Diploma III / A.Md)",
  field: "Industrial Mechanical Technology (Teknik Mesin Industri)",
  period: "September 2016 – September 2019",
  academicFocus: [
    "CNC machining operations (CNC Lathe & CNC Milling)",
    "Manufacturing processes and workshop practice",
    "Industrial mechanical technology and precision measurement",
    "Final Assignment: Research of Maximum Depth of Cut Capabilities in Gedee Weiler MLZ-250G Lathe Machine",
  ],
};

export const CERTIFICATIONS_AND_QUALIFICATIONS: CertificationItem[] = [
  {
    title: "Project Initiation: Starting a Successful Project",
    type: "Formal Certification",
    issuer: "Google (Coursera)",
    period: "Issued Jun 2024",
    credentialId: "NYL6NW5RKJNX",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/NYL6NW5RKJNX",
    detail:
      "Project charter definition, stakeholder management, strategic thinking, and structured business writing.",
  },
  {
    title: "Foundation: Data, Data, Everywhere",
    type: "Formal Certification",
    issuer: "Google (Coursera)",
    period: "Issued May 2024",
    credentialId: "BQK2TG5F4Z6W",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/BQK2TG5F4Z6W",
    detail:
      "Data analytics foundations covering spreadsheets, SQL, data cleaning, and data visualization.",
  },
  {
    title: "Foundations of Project Management",
    type: "Formal Certification",
    issuer: "Google (Coursera)",
    period: "Issued Apr 2024",
    credentialId: "HTD4NYYHZBEE",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/HTD4NYYHZBEE",
    detail:
      "Core project management lifecycle, change management, organizational culture, and strategic execution.",
  },
  {
    title: "Learning Data Analytics",
    type: "Formal Certification",
    issuer: "LinkedIn Learning",
    period: "Issued Aug 2021",
    credentialId: "AUXLWjtdc5-VbtqpKxIT9pxOpPf7",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/b907d34e43376a4cdebf5e156757abc511c3c63bfe6381a700f7af82aa4054f4/?trk=backfilled_certificate",
    detail:
      "Foundational analytical workflows for interpreting operational and business datasets.",
  },
  {
    title: "Mechanical Design — Associate (CSWA SolidWorks)",
    type: "Formal Certification",
    issuer: "Dassault Systèmes",
    period: "Issued Sep 2019",
    credentialId: "C-4U365PYEBF",
    credentialUrl:
      "https://cv.virtualtester.com/qr/?b=SLDWRKS&i=C-4U365PYEBF",
    detail:
      "Certified SolidWorks Associate credential validating 3D CAD part modeling, assembly design, and engineering drawing proficiency.",
  },
  {
    title: "Rekayasa Komponen dan Mesin Industri (Mesin Perkakas)",
    type: "Formal Certification",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    period: "Issued Sep 2019 · Expired Sep 2021",
    credentialId: "LOG 078069 2019",
    detail:
      "Indonesian national professional competency certification in industrial component and machine-tool engineering.",
  },
  {
    title: "TOEIC — Score 815",
    type: "Formal Certification",
    issuer: "ETS",
    period: "Issued Mar 2019 · Expired Mar 2021",
    detail:
      "English proficiency assessment for international business and technical communication.",
  },
  {
    title: "ISO & DIN Standards Familiarity",
    type: "Technical Familiarity",
    detail:
      "Working familiarity with international and German industrial engineering standards.",
  },
  {
    title: "Fanuc CNC Control & 5-Axis Grinding Familiarity",
    type: "Technical Familiarity",
    detail:
      "Practical familiarity with Fanuc CNC controllers, G-code, tooling/jigs, and precision machining from training and industrial work.",
  },
  {
    title: "SAP ERP (MM / PP)",
    type: "Technical Familiarity",
    detail:
      "Hands-on operational experience with SAP Materials Management and Production Planning modules in manufacturing.",
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    language: "English",
    proficiency: "Professional Working Proficiency",
    note: "Duolingo Score 129 (Jul 2026) · TOEIC 815",
  },
  {
    language: "Indonesian",
    proficiency: "Native or Bilingual Proficiency",
  },
  {
    language: "Javanese",
    proficiency: "Native or Bilingual Proficiency",
  },
];

export const RECOMMENDATIONS: RecommendationItem[] = [
  {
    author: "Edo Adryanto",
    role: "LinkedIn Connection",
    date: "November 4, 2021",
    quote:
      "Pandhega adalah orang yg paham tentang manufacturing khususnya proses dan permesinan, selain itu juga memiliki skill menggambar dan analisis yg baik.",
    source: "LinkedIn Recommendation",
  },
];
