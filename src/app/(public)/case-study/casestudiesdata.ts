import demoCard from "@/assets/homepage/demoCard.png";
import engineer from "@/assets/casestudy/engineer.svg";
import students from "@/assets/casestudy/students.svg";


export const caseStudies = [
  {
    id: 1,
    title: "Manufacturing",
    description:
      "Manufacturing thrives on efficiency, precision, and dependable labor. But identifying candidates with the right technical and safety skills is challenging — especially when hiring must scale fast during production surges or plant expansions.",
    problems:
      "Manufacturing hiring faces mismatched technical skills, long training cycles, and difficulty scaling workforce for production surges. Traditional hiring lacks visibility into on-ground readiness and safety awareness.",
    solution:
      "InterviewGod helps evaluate practical skills, safety knowledge, and process understanding through AI-led scenario assessments. It reduces mismatches, accelerates onboarding, and builds a more reliable, shop-floor-ready workforce.",
    pdf: "/pdfs/Manufacturing.pdf",
    image:engineer
  },
  {
    id: 2,
    title: "Pharmaceuticals",
    description:
      "The pharmaceutical industry operates at the intersection of science, safety, and speed. As new molecules, technologies, and regulations emerge, companies must balance compliance and innovation — yet talent acquisition often lags behind the industry’s fast-paced evolution. Identifying candidates who understand both technical precision and ethical responsibility remains a major challenge.",
    problems:
      "Pharma companies struggle with lengthy hiring cycles, strict regulatory compliance, and scarcity of candidates with specialized R&D, QA, and production expertise. Skill mismatches and poor onboarding processes delay drug development and increase operational costs.",
    solution:
      "InterviewGod enables pharma teams to hire faster and smarter with AI-driven role-based assessments that test both technical and compliance-oriented skills. Automated proctoring ensures credibility, while data-backed insights reduce screening time — helping companies build trustworthy, research-ready teams aligned with industry standards.",
    pdf: "/pdfs/pharma.pdf",
    image:engineer
  },
  {
    id: 3,
    title: "Retail & E-commerce",
    description:
      "Retail and e-commerce thrive on speed, consistency, and customer experience. But with hundreds of stores, multiple regions, and diverse role types, hiring often becomes fragmented. Different managers use different standards, leading to uneven candidate evaluations, delayed onboarding, and poor visibility across teams.",
    problems:
      "Retail and e-commerce companies face decentralized hiring, varied evaluation methods, and limited coordination between online and offline roles. As a result, hiring cycles are long, quality checks inconsistent, and dispute rates high — making it harder to maintain service standards and store-level efficiency.",
    solution:
      "InterviewGod unifies large-scale retail hiring through AI Resume Screening, Multi-skill and Role-based Assessments, and Psychometric Analysis for customer-facing roles. With AI Report Summaries and Skill-wise Insights, hiring becomes structured, transparent, and comparable across stores and regions — reducing screening time, improving decision alignment, and ensuring consistent talent quality.",
    pdf: "/pdfs/RetailEcommerce.pdf",
    image:students
  },
  {
    id: 4,
    title: "Consulting",
    description:
      "Consulting thrives on precision, expertise, and client trust. With multiple mandates and high-volume hiring across roles, firms must maintain both speed and quality. Yet evaluation often depends on subjective judgment, creating inconsistency across recruiters and delays in submissions and client approvals.",
    problems:
      "Consulting firms struggle with inconsistent candidate evaluations, disconnected recruiter workflows, and limited visibility into hiring decisions. Manual processes slow down submissions, reduce recruiter alignment, and increase the risk of client escalations.",
    solution:
      "InterviewGod brings structure and consistency to consulting recruitment by ensuring uniform evaluations, clear rationale for selections, and faster turnaround between candidate screening and client delivery. The result is improved recruiter agreement, reduced offer slippage, and higher confidence across client submissions.",
    pdf: "/pdfs/Consultancy.pdf",
  },
  {
    id: 5,
    title: "Financial Services",
    description:
      "The financial services industry demands precision, security, and compliance. From banking and payments to fraud analytics and insurance tech, every hiring decision carries high stakes. Yet with complex roles and distributed teams, evaluations often become inconsistent, documentation scattered, and approvals slow — impacting both speed and trust.",
    problems:
      "Financial service firms face uneven candidate evaluations, lack of standardization across panels, and long approval cycles. Manual reviews, compliance dependencies, and fragmented rationales create inefficiencies and raise the risk of mis-hires in sensitive, audit-heavy domains.",
    solution:
      "InterviewGod enables structured, defensible, and faster hiring decisions by aligning every panel to consistent evaluation standards. Recruiters and hiring managers gain clearer visibility into candidate strengths and rationale, leading to reduced screening time, faster onboarding, and higher panel agreement across roles.",
    pdf: "/pdfs/Financialservices.pdf",
  },
  {
    id: 6,
    title: "Healthcare",
    description:
      "Healthcare and healthtech companies operate where technology, empathy, and regulation intersect. Hiring the right talent means balancing medical knowledge, technical ability, and emotional intelligence — yet most teams still assess these areas separately, creating fragmented and biased evaluations.",
    problems:
      "Healthcare organizations struggle with inconsistent evaluation between technical and domain experts, lack of structured methods for behavioral assessment, and unclear rationales behind hiring decisions. This leads to slow hiring cycles, weak stakeholder alignment, and uncertainty around final selections.",
    solution:
      "InterviewGod brings consistency and clarity to healthcare hiring by aligning technical, domain, and behavioral evaluation into one structured process. Decision-makers gain clear, defensible candidate insights, faster turnaround times, and improved confidence in every hire — ensuring the right people are chosen for roles that directly impact care quality and trust.",
    pdf: "/pdfs/Healthcare.pdf",
  },
  {
    id: 7,
    title: "Logistics & Supply Chain",
    description:
      "Logistics and supply chain operations demand precision, coordination, and consistency across regions. As businesses scale to multiple cities or warehouse networks, hiring becomes complex — with each local team applying different standards for what defines operational excellence. This leads to mismatched evaluations, unclear feedback, and uneven hiring outcomes.",
    problems:
      "Companies in logistics and supply chain struggle with decentralized evaluations, inconsistent scoring across city or hub leads, and a lack of structured frameworks to compare candidates fairly. Manual reviews slow decision-making and often result in higher mis-hire rates and lower trust in final selections.",
    solution:
      "InterviewGod helps create a unified, comparable evaluation framework that balances technical, operational, and leadership capabilities. By standardizing how candidates are assessed across locations, companies achieve faster hiring cycles, stronger manager alignment, and improved accuracy in selecting dependable, field-ready talent.",
    pdf: "/pdfs/LogisticsSupplychain.pdf",
  },
  {
    id: 8,
    title: "Construction & Real Estate",
    description:
      "Construction and real estate companies operate across multiple projects, cities, and disciplines — from design and engineering to site execution and client delivery. Each role demands unique technical, operational, and leadership skills, but evaluations often vary across regions, making comparisons and decisions inconsistent.",
    problems:
      "Firms face inconsistent candidate evaluations between project offices, weak documentation of hiring rationales, and limited cross-zone comparability. Regional panels apply different criteria, leading to uneven candidate ranking, delayed approvals, and frequent disputes between leadership and project teams.",
    solution:
      "InterviewGod brings alignment and transparency to construction hiring by unifying technical, operational, and leadership evaluations into one standardized process. Centralized decision frameworks ensure cross-region consistency, faster approvals, and stronger alignment between design, sales, and site execution teams — resulting in fewer escalations and smarter hiring across all project zones.",
    pdf: "/pdfs/Construction.pdf",
  },
];


export const CaseStudiesGrouped={
  "TechAndInnovation":[
     {
    id: 2,
    title: "Pharmaceuticals",
    description:
      "The pharmaceutical industry operates at the intersection of science, safety, and speed. As new molecules, technologies, and regulations emerge, companies must balance compliance and innovation — yet talent acquisition often lags behind the industry’s fast-paced evolution. Identifying candidates who understand both technical precision and ethical responsibility remains a major challenge.",
    problems:
      "Pharma companies struggle with lengthy hiring cycles, strict regulatory compliance, and scarcity of candidates with specialized R&D, QA, and production expertise. Skill mismatches and poor onboarding processes delay drug development and increase operational costs.",
    solution:
      "InterviewGod enables pharma teams to hire faster and smarter with AI-driven role-based assessments that test both technical and compliance-oriented skills. Automated proctoring ensures credibility, while data-backed insights reduce screening time — helping companies build trustworthy, research-ready teams aligned with industry standards.",
    pdf: "/pdfs/pharma.pdf",
    image:engineer
  },
   {
    id: 6,
    title: "Healthcare",
    description:
      "Healthcare and healthtech companies operate where technology, empathy, and regulation intersect. Hiring the right talent means balancing medical knowledge, technical ability, and emotional intelligence — yet most teams still assess these areas separately, creating fragmented and biased evaluations.",
    problems:
      "Healthcare organizations struggle with inconsistent evaluation between technical and domain experts, lack of structured methods for behavioral assessment, and unclear rationales behind hiring decisions. This leads to slow hiring cycles, weak stakeholder alignment, and uncertainty around final selections.",
    solution:
      "InterviewGod brings consistency and clarity to healthcare hiring by aligning technical, domain, and behavioral evaluation into one structured process. Decision-makers gain clear, defensible candidate insights, faster turnaround times, and improved confidence in every hire — ensuring the right people are chosen for roles that directly impact care quality and trust.",
    pdf: "/pdfs/Healthcare.pdf",
    image:students
  },
   {
    id: 8,
    title: "Construction & Real Estate",
    description:
      "Construction and real estate companies operate across multiple projects, cities, and disciplines — from design and engineering to site execution and client delivery. Each role demands unique technical, operational, and leadership skills, but evaluations often vary across regions, making comparisons and decisions inconsistent.",
    problems:
      "Firms face inconsistent candidate evaluations between project offices, weak documentation of hiring rationales, and limited cross-zone comparability. Regional panels apply different criteria, leading to uneven candidate ranking, delayed approvals, and frequent disputes between leadership and project teams.",
    solution:
      "InterviewGod brings alignment and transparency to construction hiring by unifying technical, operational, and leadership evaluations into one standardized process. Centralized decision frameworks ensure cross-region consistency, faster approvals, and stronger alignment between design, sales, and site execution teams — resulting in fewer escalations and smarter hiring across all project zones.",
    pdf: "/pdfs/Construction.pdf",

  },
],"BussinessAndService":[
 
    {
    id: 3,
    title: "Retail & E-commerce",
    description:
      "Retail and e-commerce thrive on speed, consistency, and customer experience. But with hundreds of stores, multiple regions, and diverse role types, hiring often becomes fragmented. Different managers use different standards, leading to uneven candidate evaluations, delayed onboarding, and poor visibility across teams.",
    problems:
      "Retail and e-commerce companies face decentralized hiring, varied evaluation methods, and limited coordination between online and offline roles. As a result, hiring cycles are long, quality checks inconsistent, and dispute rates high — making it harder to maintain service standards and store-level efficiency.",
    solution:
      "InterviewGod unifies large-scale retail hiring through AI Resume Screening, Multi-skill and Role-based Assessments, and Psychometric Analysis for customer-facing roles. With AI Report Summaries and Skill-wise Insights, hiring becomes structured, transparent, and comparable across stores and regions — reducing screening time, improving decision alignment, and ensuring consistent talent quality.",
    pdf: "/pdfs/RetailEcommerce.pdf",
    image:students
  },
   {
    id: 5,
    title: "Financial Services",
    description:
      "The financial services industry demands precision, security, and compliance. From banking and payments to fraud analytics and insurance tech, every hiring decision carries high stakes. Yet with complex roles and distributed teams, evaluations often become inconsistent, documentation scattered, and approvals slow — impacting both speed and trust.",
    problems:
      "Financial service firms face uneven candidate evaluations, lack of standardization across panels, and long approval cycles. Manual reviews, compliance dependencies, and fragmented rationales create inefficiencies and raise the risk of mis-hires in sensitive, audit-heavy domains.",
    solution:
      "InterviewGod enables structured, defensible, and faster hiring decisions by aligning every panel to consistent evaluation standards. Recruiters and hiring managers gain clearer visibility into candidate strengths and rationale, leading to reduced screening time, faster onboarding, and higher panel agreement across roles.",
    pdf: "/pdfs/Financialservices.pdf",
  },
],"OperationAndWork":[
   {
    id: 1,
    title: "Manufacturing",
    description:
      "Manufacturing thrives on efficiency, precision, and dependable labor. But identifying candidates with the right technical and safety skills is challenging — especially when hiring must scale fast during production surges or plant expansions.",
    problems:
      "Manufacturing hiring faces mismatched technical skills, long training cycles, and difficulty scaling workforce for production surges. Traditional hiring lacks visibility into on-ground readiness and safety awareness.",
    solution:
      "InterviewGod helps evaluate practical skills, safety knowledge, and process understanding through AI-led scenario assessments. It reduces mismatches, accelerates onboarding, and builds a more reliable, shop-floor-ready workforce.",
    pdf: "/pdfs/Manufacturing.pdf",
    image:engineer
  },
    {
    id: 4,
    title: "Consulting",
    description:
      "Consulting thrives on precision, expertise, and client trust. With multiple mandates and high-volume hiring across roles, firms must maintain both speed and quality. Yet evaluation often depends on subjective judgment, creating inconsistency across recruiters and delays in submissions and client approvals.",
    problems:
      "Consulting firms struggle with inconsistent candidate evaluations, disconnected recruiter workflows, and limited visibility into hiring decisions. Manual processes slow down submissions, reduce recruiter alignment, and increase the risk of client escalations.",
    solution:
      "InterviewGod brings structure and consistency to consulting recruitment by ensuring uniform evaluations, clear rationale for selections, and faster turnaround between candidate screening and client delivery. The result is improved recruiter agreement, reduced offer slippage, and higher confidence across client submissions.",
    pdf: "/pdfs/Consultancy.pdf",
  },
    {
    id: 7,
    title: "Logistics & Supply Chain",
    description:
      "Logistics and supply chain operations demand precision, coordination, and consistency across regions. As businesses scale to multiple cities or warehouse networks, hiring becomes complex — with each local team applying different standards for what defines operational excellence. This leads to mismatched evaluations, unclear feedback, and uneven hiring outcomes.",
    problems:
      "Companies in logistics and supply chain struggle with decentralized evaluations, inconsistent scoring across city or hub leads, and a lack of structured frameworks to compare candidates fairly. Manual reviews slow decision-making and often result in higher mis-hire rates and lower trust in final selections.",
    solution:
      "InterviewGod helps create a unified, comparable evaluation framework that balances technical, operational, and leadership capabilities. By standardizing how candidates are assessed across locations, companies achieve faster hiring cycles, stronger manager alignment, and improved accuracy in selecting dependable, field-ready talent.",
    pdf: "/pdfs/LogisticsSupplychain.pdf",
    image:students
  },
]

}