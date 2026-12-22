import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from "@/lib/types";

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "exp-01",
    role: "Technical Sales Engineer",
    company: "PT. Java Metal Teknika",
    location: "EJIP, Cikarang, Bekasi — Indonesia",
    period: "September 2021 – Recent / Ongoing",
    summary:
      "Industrial machinery, machine tools, spare parts, and aftersales service coordination.",
    context:
      "Industrial machinery and spare-parts trading environment working with technical support partners across Europe, the USA, Japan, and Taiwan.",
    focusAreas: [
      "Technical product consultation for industrial machinery and machine tools",
      "Clarifying customer operational and technical requirements",
      "Industrial machine tools and spare parts sales workflows",
      "Coordinating aftersales and technical support communication",
      "Customer relationship and sales opportunity management",
    ],
  },
  {
    id: "exp-02",
    role: "PPIC — Production Planning & Inventory Control",
    company: "Oil & Gas Manufacturing Environment",
    location: "Indonesia",
    period: "June 2020 – May 2021",
    summary:
      "Production planning and inventory control for precision industrial components.",
    context:
      "Manufacturing environment producing industrial spare parts, valves, and wellhead components.",
    focusAreas: [
      "Production scheduling and manufacturing workflow coordination",
      "Inventory planning for spare parts, valves, and wellhead components",
      "Cross-functional alignment between production floor and delivery requirements",
    ],
  },
  {
    id: "exp-03",
    role: "Machine Fitter",
    company: "Industrial Manufacturing",
    location: "Finland",
    period: "International Experience",
    summary:
      "Hands-on mechanical fitting, assembly, and machine-related operations in a European industrial setting.",
    context:
      "International industrial manufacturing work focused on precision assembly standards and shop-floor execution.",
    focusAreas: [
      "Mechanical fitting and precision assembly",
      "Machine-related shop-floor operations",
      "Working within European industrial quality and safety standards",
    ],
  },
  {
    id: "exp-04",
    role: "Mechanical Assembler",
    company: "Industrial Manufacturing",
    location: "Czech Republic",
    period: "International Experience (~5 Months)",
    summary:
      "Industrial mechanical assembly experience in a European manufacturing environment.",
    context:
      "Structured assembly operations reinforcing practical mechanical build discipline and tolerance awareness.",
    focusAreas: [
      "Industrial mechanical assembly and sub-assembly workflows",
      "Technical drawing interpretation and part verification",
      "Cross-cultural industrial team collaboration",
    ],
  },
];

export const EDUCATION_ITEM: EducationItem = {
  institution: "Polytechnic ATMI Surakarta",
  degree: "Associate Degree (Diploma III / A.Md)",
  field: "Industrial Mechanical Technology",
  academicFocus: [
    "CNC machining operations",
    "CNC Lathe and CNC Milling",
    "Manufacturing processes and workshop practice",
    "Industrial mechanical technology and precision measurement",
  ],
};

export const CERTIFICATIONS_AND_QUALIFICATIONS: CertificationItem[] = [
  {
    title: "TOEIC — Score 815",
    type: "Formal Certification",
    detail: "English proficiency assessment for international business and technical communication.",
  },
  {
    title: "Indonesian National Professional Certification",
    type: "Formal Certification",
    detail: "National competency certification in mechanical / industrial domain.",
  },
  {
    title: "ISO & DIN Standards Familiarity",
    type: "Technical Familiarity",
    detail: "Working familiarity with international and German industrial engineering standards.",
  },
  {
    title: "Fanuc CNC Control Systems Familiarity",
    type: "Technical Familiarity",
    detail: "Practical familiarity with Fanuc CNC controllers from machining training and industrial context.",
  },
];
