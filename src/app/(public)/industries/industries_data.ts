

// 👇 this type automatically infers keys and values
export type IndustryKey = keyof typeof IndustryData;

export type KPI = {
  title: string;
  isDown:false | true;
  value: string;
};

export type IndustryInfo = {
  icon: string;
  heroHeading: string;
  body: string;
  kpis: readonly KPI[];
  challengesHeading: string;
  challenges: readonly string[];
  solutionsHeading: string;
  solutions: readonly string[];
};

export const IndustryData: Record<string, IndustryInfo> = {
  manufacturing: {
    icon: "🏭",
    heroHeading: "Bridge the skill gap and build your workforce faster",
    body: "Standardize assessments across plants and roles. Ensure every technician, engineer, and supervisor is skilled, verified, and job-ready.",
    kpis: [
      { title: "Skill-match accuracy", isDown:false, value: "40–60%" },
      { title: "Integrity risk", isDown:true, value: "45–70%" },
      { title: "Time saved per hire", isDown:false, value: "25–40%" }
    ],
    challengesHeading: "What’s Holding Your Manufacturing Hiring Back",
    challenges: [
      "Paper-based assessments delay bulk hiring",
      "Inconsistent evaluation across plants",
      "Identity and credential checks are manual",
      "Poor role-fit drives attrition"
    ],
    solutionsHeading: "How InterviewGod Transforms Manufacturing Hiring",
    solutions: [
      "AI skill tests for production, QA, and maintenance",
      "Proctoring & KYC for verified authenticity",
      "Unified scoring rubrics across sites",
      "Dashboards to track hiring KPIs centrally"
    ]
  },

  retailEcommerce: {
    icon: "🛍️",
    heroHeading: "Handle seasonal hiring without losing consistency",
    body: "Hire at scale while ensuring quality and authenticity across outlets and fulfillment centers.",
    kpis: [
      { title: "Candidate dropouts", isDown:true, value: "30–45%" },
      { title: "Integrity risk", isDown:true, value: "35–60%" },
      { title: "Time saved per hire", isDown:false, value: "25–40%" }
    ],
    challengesHeading: "What’s Holding Your Retail Hiring Back",
    challenges: [
      "Manual filtering slows high-volume recruitment",
      "Store-level interviews lack consistency",
      "No centralized authenticity checks",
      "High dropout and re-hire costs"
    ],
    solutionsHeading: "How InterviewGod Transforms Retail Hiring",
    solutions: [
      "AI shortlisting for sales & warehouse roles",
      "Proctoring and KYC for verified hires",
      "Multi-role templates for different outlets",
      "Real-time dashboards for location performance"
    ]
  },

  consulting: {
    icon: "💼",
    heroHeading: "Find real problem-solvers, not rehearsed candidates",
    body: "Evaluate how candidates think, not what they memorized. Standardize assessment across teams and regions.",
    kpis: [
      { title: "Time-to-hire", isDown:true, value: "25–40%" },
      { title: "Integrity risk", isDown:true, value: "40–60%" },
      { title: "Time saved per hire", isDown:false, value: "20–35%" }
    ],
    challengesHeading: "What’s Holding Your Consulting Hiring Back",
    challenges: [
      "Interview quality varies by interviewer",
      "Analytical skills hard to benchmark",
      "Proxy or coached candidates pass easily",
      "Feedback lacks structure"
    ],
    solutionsHeading: "How InterviewGod Transforms Consulting Hiring",
    solutions: [
      "Custom AI interviews with objective scoring",
      "Psychometrics for communication & fit",
      "Proctoring & KYC ensure fairness",
      "Central dashboards benchmark every role"
    ]
  },

  financialServices: {
    icon: "💰",
    heroHeading: "Maintain trust and compliance across every hire",
    body: "Secure AI interviews with KYC and audit trails that meet banking and fintech compliance standards.",
    kpis: [
      { title: "Time-to-hire", isDown:true, value: "30–45%" },
      { title: "Integrity risk", isDown:true, value: "50–70%" },
      { title: "Time saved per hire", isDown:false, value: "25–40%" }
    ],
    challengesHeading: "What’s Holding Your Financial Hiring Back",
    challenges: [
      "Multiple verification layers delay progress",
      "Risk of identity fraud in remote assessments",
      "Unstructured interviews reduce objectivity",
      "Heavy compliance documentation workload"
    ],
    solutionsHeading: "How InterviewGod Transforms Financial Hiring",
    solutions: [
      "KYC & proctoring secure every interview",
      "Role-specific assessments for audit & ops",
      "Encrypted data and audit dashboards",
      "Central compliance log for regulators"
    ]
  },

  healthcare: {
    icon: "🏥",
    heroHeading: "Ensure every hire meets safety and compliance standards",
    body: "Verified interviews, license validation, and proctoring built for healthcare and clinical hiring integrity.",
    kpis: [
      { title: "Time-to-hire", isDown:true, value: "35–55%" },
      { title: "Integrity risk", isDown:true, value: "45–70%" },
      { title: "Time saved per hire", isDown:false, value: "25–40%" }
    ],
    challengesHeading: "What’s Holding Your Healthcare Hiring Back",
    challenges: [
      "Manual verification delays staffing",
      "Inconsistent evaluations across units",
      "Risk of identity mismatch",
      "No unified audit system"
    ],
    solutionsHeading: "How InterviewGod Transforms Healthcare Hiring",
    solutions: [
      "Verified assessments for medical & support staff",
      "License & ID checks built-in",
      "Proctoring & behavior tracking",
      "Audit dashboards for HR & regulators"
    ]
  },

  logistics: {
    icon: "🚚",
    heroHeading: "Manage high-volume, high-turnover hiring with confidence",
    body: "Keep your operations running with verified, job-fit workers hired quickly and fairly.",
    kpis: [
      { title: "Time-to-hire", isDown:true, value: "40–60%" },
      { title: "Attrition", isDown:true, value: "20–35%" },
      { title: "Time saved per hire", isDown:false, value: "25–40%" }
    ],
    challengesHeading: "What’s Holding Your Logistics Hiring Back",
    challenges: [
      "High-volume recruitment needs consistency",
      "Background checks slow onboarding",
      "Poor role-fit increases churn",
      "Hard to track site-level performance"
    ],
    solutionsHeading: "How InterviewGod Transforms Logistics Hiring",
    solutions: [
      "Bulk AI screening with integrity checks",
      "KYC validation for field roles",
      "Role-fit psychometric testing",
      "Central dashboards by region or hub"
    ]
  },

  construction: {
    icon: "🏗️",
    heroHeading: "Eliminate hiring delays across scattered job sites",
    body: "Verified, role-based interviews and identity checks to onboard skilled workers faster and safer.",
    kpis: [
      { title: "Time-to-hire", isDown:true, value: "35–55%" },
      { title: "Integrity risk", isDown:true, value: "40–65%" },
      { title: "Quality of hire", isDown:false, value: "30–50%" }
    ],
    challengesHeading: "What’s Holding Your Construction Hiring Back",
    challenges: [
      "Manual document checks slow progress",
      "No unified evaluation method",
      "Limited insight into skill validity",
      "Regional hiring silos cause delays"
    ],
    solutionsHeading: "How InterviewGod Transforms Construction Hiring",
    solutions: [
      "AI interviews for engineers & on-site staff",
      "KYC & proctoring for authenticity",
      "Unified scoring across regions",
      "Dashboards to track project readiness"
    ]
  },

  pharmaceuticals: {
    icon: "💊",
    heroHeading: "Stay compliant while hiring at speed",
    body: "Role-specific, audit-ready interviews and credential checks designed for regulated pharma environments.",
    kpis: [
      { title: "Time-to-hire", isDown:true, value: "30–50%" },
      { title: "Integrity risk", isDown:true, value: "40–70%" },
      { title: "Time saved per hire", isDown:false, value: "25–40%" }
    ],
    challengesHeading: "What’s Holding Your Pharma Hiring Back",
    challenges: [
      "Compliance documentation takes weeks",
      "Technical interview quality varies",
      "Global teams lack standardization"
    ],
    solutionsHeading: "How InterviewGod Transforms Pharma Hiring",
    solutions: [
      "Auto-KYC & credential validation",
      "Standardized technical & behavioral scoring",
      "Central dashboards for audit readiness"
    ]
  }
} as const;
