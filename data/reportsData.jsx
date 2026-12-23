// The files are placeholders. To publish a report, put its PDF in public/reports/
// and add { title, period, file: "/reports/name.pdf", size: "1.2 MB" } to the right list, newest first.
const samples = [1, 2, 3].map((n) => ({ title: `Sample report ${n}`, period: "Period to be added", file: "/reports/sample-report.pdf", size: "1 KB" }));

export const reportTypes = [
  { slug: "field-visit", name: "Field Visit Report", text: "What was seen and done during visits to the villages.", reports: samples },
  { slug: "annual-progress", name: "Annual Progress Report", text: "The work of the mission, year by year.", reports: samples },
  { slug: "annual-audit", name: "Annual Audit Reports", text: "Audited accounts of the mission.", reports: samples },
  { slug: "health-post-patient-flow", name: "Health Post Patient Flow Report", text: "Patients seen at the health post.", reports: samples },
  { slug: "laboratory-patient-flow", name: "Laboratory Patient Flow Report", text: "Patients served by the laboratory.", reports: samples },
  { slug: "monitoring-evaluation", name: "Monitoring and Evaluation Report", text: "How programmes are performing and what can improve.", reports: samples },
];
