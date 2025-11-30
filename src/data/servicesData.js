// src/data/servicesData.js
import { FiBookOpen, FiBriefcase, FiGlobe, FiUsers, FiShield, FiMap } from "react-icons/fi";

export const services = [
  {
    id: "study",
    icon: FiBookOpen,
    title: "Study Visa Assistance",
    short: "University admission guidance, document checks, application filing and follow-up.",
    details:
      "We help students choose programs, prepare SOPs, check documents, and file study visa applications. We provide university shortlisting, scholarship advice, pre-departure checklist and embassy support.",
  },
  {
    id: "work",
    icon: FiBriefcase,
    title: "Work Visa Support",
    short: "Employer sponsorship guidance, job documentation, application support.",
    details:
      "Support for work-permit applications: job offer verification, contract review, credential evaluation, and step-by-step filing. We advise on country-specific rules and successful filing strategies.",
  },
  {
    id: "tourist",
    icon: FiGlobe,
    title: "Tourist / Visitor Visa",
    short: "Quick checklists and application support for tourist & short-term visits.",
    details:
      "We prepare your tourist visa application with correct documentation, travel plans, invitation letters (if applicable), and provide tips to avoid common rejections.",
  },
  {
    id: "pr",
    icon: FiShield,
    title: "Permanent Residence (PR)",
    short: "PR eligibility assessment, documentation, and application guidance.",
    details:
      "Comprehensive PR assistance including eligibility assessment, document preparation, submission tracking and post-approval guidance (landings, residency obligations).",
  },
  {
    id: "family",
    icon: FiUsers,
    title: "Family & Spouse Visa",
    short: "Family reunion, spouse sponsorship and dependent visas support.",
    details:
      "We prepare relationship proofs, sponsor documentation and help file family & spouse visas with thorough checks to minimize delays or clarifications.",
  },
  {
    id: "business",
    icon: FiMap,
    title: "Business & Investor Visa",
    short: "Business-entry, investor visa guidance and company paperwork help.",
    details:
      "Assistance for business visas including required registrations, business plans, investment proofs, and liaison with authorities where necessary.",
  },
];
