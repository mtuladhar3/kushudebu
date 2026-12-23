// SAMPLE NEWS. Titles, dates, figures and body text are placeholders: replace them with real
// stories, then remove `sample: true` to hide the notice on that article.
const post = (slug, category, date, dateLabel, image, title, excerpt) => ({ slug, category, date, dateLabel, image, title, excerpt, sample: true, body: body(excerpt) });

// Every block type the article page can show. `h2` blocks also build the "On this page" list.
function body(intro) {
  return [
    { type: "lead", text: intro },
    { type: "p", text: "This is sample text that shows how a full story will read. Open with what happened, where and when, then say who it helped and why it matters to the families around Junbesi." },
    { type: "p", text: "Keep paragraphs short. A reader on a phone should be able to follow the story at a glance, with headings to jump between its parts." },
    { type: "h2", text: "What happened" },
    { type: "p", text: "Describe the event in order. Mention the preparation, the day itself and what was done afterwards." },
    { type: "ul", items: ["General check-ups for adults and children", "Advice on hygiene, food and clean water", "Medicines given out by the health post", "Follow-up visits for patients who need them"] },
    { type: "quote", text: "Use this space for one strong sentence from the story, in the words of someone who was there.", by: "Name and role of the speaker" },
    { type: "h2", text: "In numbers" },
    { type: "p", text: "A table makes figures easy to compare. The numbers below are examples only." },
    { type: "table", caption: "Example figures by service", head: ["Service", "Day 1", "Day 2", "Total"], rows: [["General check-up", "42", "38", "80"], ["Dental care", "25", "31", "56"], ["Laboratory tests", "14", "11", "25"], ["Health advice", "30", "27", "57"]] },
    { type: "h3", text: "How people reached the camp" },
    { type: "p", text: "Use a smaller heading for a detail that belongs to the section above it." },
    { type: "image", src: "/images/dummy/journey/trail.jpg", caption: "Sample photo: the walking trail to the village." },
    { type: "h2", text: "What comes next" },
    { type: "p", text: "Close with the next steps, so that readers know how to follow the work or help." },
    { type: "ol", items: ["Visit patients who need follow-up care", "Restock medicines and supplies", "Share the report with the committee", "Plan the date of the next camp"] },
    { type: "p", text: "If you would like to help, see the Support Us page or write to the mission." },
  ];
}

export const posts = [
  post("dental-camp-held-at-kushudebu", "Health camp", "2026-12-12", "12 December 2026", "/images/dummy/health-camp.jpg", "Dental Camp held at Kushudebu Public Health Mission", "Dr John Niven and Dr Trang Truong together with Australian and Nepalese assistants held a successful dental camp."),
  post("general-meeting-organized", "Organisation", "2026-11-20", "20 November 2026", "/images/dummy/team.jpg", "General Meeting organized successfully", "The General Meeting of Kushudebu Public Health Mission Nepal was organized successfully."),
  post("story-of-da-doma-and-her-child", "Story", "2026-10-28", "28 October 2026", "/images/dummy/clinic.jpg", "A Story of Mrs. Da Doma and her child", "Read the story of Mrs. Da Doma and her child."),
  post("medical-supplies-reach-the-health-post", "Health camp", "2026-09-15", "15 September 2026", "/images/dummy/cards/supply.jpg", "Medical supplies reach the health post", "A sample story about medicines and equipment arriving in Junbesi."),
  post("training-for-community-health-volunteers", "Training", "2026-08-05", "5 August 2026", "/images/dummy/cards/training.jpg", "Training for community health volunteers", "A sample story about a short training course for volunteers from the nine wards."),
  post("walking-to-the-wards", "Story", "2026-07-02", "2 July 2026", "/images/dummy/village.jpg", "Walking to the wards: a day of home visits", "A sample story about health workers visiting families far from the centre."),
];
