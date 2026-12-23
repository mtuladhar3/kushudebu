// Text used only on the home page. Shared content (menu, news, gallery…) comes from siteData.jsx.
import { organization } from "./siteData";

export const heroPills = ["Established in 2006", "3,370+ people helped", "4 ways to contribute"];

export const aboutStats = [
  { value: "2006", label: "Established" },
  { value: "3,370+", label: "People helped" },
  { value: organization.affiliationNo, label: "SWC affiliation no." },
];

export const aboutChecks = ["Non-profit", "Non-government", "Government registered", "SWC affiliated"];

export const programs = [
  { art: "camp", href: "/projects", title: "Health Camps", text: "Camps that bring medical care to the villages, supported by visiting volunteers." },
  { art: "dental", href: "/projects/dental-camps", title: "Dental Camps", text: "Treatment by visiting dentists with Australian and Nepalese assistants." },
  { art: "training", href: "/projects/health-training-and-scholarships", title: "Training & Scholarships", text: "The Education and Health Training Programme, and scholarships run by the mission." },
];

export const steps = [
  { icon: "heart", title: "Choose How to Help", text: "Give money, send medical supplies, become a sponsor or volunteer your time." },
  { icon: "people", title: "Contact the Mission", text: "Tell us what you would like to offer and we will talk through the details." },
  { icon: "village", title: "Support the Villages", text: "Your help goes towards health care for the remote villages of Solukhumbu." },
];

export const marqueeWords = ["Donate", "Supply", "Sponsor", "Volunteer"];

export const faqs = [
  {
    question: "Where does the mission work?",
    answer: "We work from Junbesi in Solukhumbu, Nepal, and assist the villages of Beni VDC.",
  },
  {
    question: "What does the mission do?",
    answer:
      "Better health care and medical facilities were our first focus. We also run health and dental camps, the Education and Health Training Programme and scholarship programs.",
  },
  {
    question: "How can I contribute?",
    answer:
      "There are four ways: donate money, send medical materials and pharmaceuticals, sponsor on a monthly or yearly basis, or volunteer in our program.",
  },
  {
    question: "Is it a registered organization?",
    answer: `Yes. Our government registration number is ${organization.regNo} and our Social Welfare Council affiliation number is ${organization.affiliationNo}.`,
  },
  {
    question: "How do I reach Junbesi?",
    answer: "It is one day by bus and three days on foot, or a flight to Phaplu and a three hour walk.",
  },
];
