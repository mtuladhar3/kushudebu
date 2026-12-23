// All homepage text and links live here. Replace "#" with real routes as pages are built.

export const organization = {
  name: "Kushudebu Public Health Mission Nepal",
  shortName: "KPHMN",
  regNo: "334/063/064",
  affiliationNo: "20689",
};

// Header menu. `children` turns an item into a dropdown.
export const mainMenu = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Aims and Objectives", href: "/about/objectives" },
      { label: "Organization Chart", href: "/about/organization-chart" },
      { label: "Founder Members and Staff", href: "/about/founder-members" },
      { label: "Villages of Beni / Map of Beni", href: "/about/villages" },
      { label: "People of Solukhumbu and Their Life", href: "/about/people" },
      { label: "Friends of Junbesi and Craft Nepal N.Z.", href: "/about/friends" },
    ],
  },
  {
    label: "Our Projects",
    href: "/projects",
    children: [
      { label: "All Projects", href: "/projects" },
      { label: "Ongoing Projects", href: "/projects/ongoing" },
      { label: "Completed Projects", href: "/projects/completed" },
    ],
  },
  { label: "News and Events", href: "/news" },
  {
    label: "Download",
    href: "/download",
    children: [
      { label: "Field Visit Report", href: "/download/field-visit" },
      { label: "Annual Progress Report", href: "/download/annual-progress" },
      { label: "Annual Audit Reports", href: "/download/annual-audit" },
      { label: "Health Post Patient Flow Report", href: "/download/health-post-patient-flow" },
      { label: "Laboratory Patient Flow Report", href: "/download/laboratory-patient-flow" },
      { label: "Monitoring and Evaluation Report", href: "/download/monitoring-evaluation" },
    ],
  },
  {
    label: "Gallery",
    children: [
      { label: "Video Gallery", href: "/gallery/videos" },
      { label: "Photo Gallery", href: "/gallery/photos" },
    ],
  },
  {
    label: "Partners and Supporters",
    href: "/partners",
    children: [
      { label: "All Partners", href: "/partners" },
      { label: "National Partners", href: "/partners/national" },
      { label: "International Partners", href: "/partners/international" },
    ],
  },
  { label: "Feedback", href: "/feedback" },
  { label: "Contact Us", href: "/contact" },
  { label: "Support Us", href: "/support", highlight: true },
];

// Hero slider. `lines` are the two headline rows.
// The hero photos are enlarged from small files: replace them with originals 2000px wide or more.
export const heroSlides = [
  {
    tab: "Our care",
    lines: ["Care for every", "mountain village."],
    text: "A non-profit, non-government organization bringing health care to the disadvantaged, orphaned and remote villages of Solukhumbu.",
    cta: { label: "Support the mission", href: "#contribute" },
    image: "/images/dummy/hero/clinic.jpg",
    focus: "object-[60%_60%]", // which part stays visible when cropped
    alt: "Villagers and children gathered at the clinic",
  },
  {
    tab: "Our people",
    lines: ["Many hands,", "one mission."],
    text: "Local staff and visiting volunteers work side by side at our health camps.",
    cta: { label: "Ways to help", href: "#contribute" },
    image: "/images/dummy/hero/team.jpg",
    focus: "object-[45%_50%]", // which part stays visible when cropped
    alt: "Volunteers and staff at a community health camp",
  },
  {
    tab: "Our home",
    lines: ["Rooted in", "Junbesi."],
    text: "We work from Junbesi in Solukhumbu, reached by a day on the bus and three days on foot.",
    cta: { label: "About us", href: "#about" },
    image: "/images/dummy/hero/village.jpg",
    focus: "object-[85%_50%]", // which part stays visible when cropped
    alt: "The mission buildings and stupa at Junbesi",
  },
];

export const stats = [
  { value: "2006", label: "Year established", icon: "flag" },
  { value: "3,370+", label: "People helped in Beni VDC", icon: "people" },
  { value: "4", label: "Ways to contribute", icon: "heart" },
  { value: "20689", label: "SWC affiliation no.", icon: "seal" },
];

// `art` picks the illustration, `note` is the label over the small photo.
export const contributions = [
  {
    art: "donate",
    title: "Donate to keep care running",
    text: "Financial donations for ongoing necessary expenses.",
    cta: "Donate now",
    photo: "/images/dummy/clinic.jpg",
    note: "Over 3,370 people helped in Beni VDC",
    colors: "bg-[#fbdcc2] text-[#7a3319]",
  },
  {
    art: "supply",
    title: "Supply medicine and materials",
    text: "Donations of medical materials and pharmaceuticals.",
    cta: "Send supplies",
    photo: "/images/dummy/health-camp.jpg",
    note: "At the health camp in 2017",
    colors: "bg-[#cfe5f1] text-[#17415f]",
  },
  {
    art: "sponsor",
    title: "Sponsor and help it grow",
    text: "Financial sponsorship on a monthly or yearly basis.",
    cta: "Become a sponsor",
    photo: "/images/dummy/village.jpg",
    note: "Serving from Junbesi since 2006",
    colors: "bg-[#f3e9a9] text-[#57500f]",
  },
  {
    art: "volunteer",
    title: "Volunteer your time with us",
    text: "Volunteer to assist in our program.",
    cta: "Join as a volunteer",
    photo: "/images/dummy/team.jpg",
    note: "Our team at a health camp",
    colors: "bg-[#cde8d8] text-[#1b4d38]",
  },
];

// `art` picks the illustration; `photo` (optional) adds a small framed photo on top of it.
export const projects = [
  {
    art: "camp",
    icon: "care",
    title: "Health camps",
    text: "Camps that bring medical care to the villages, supported by visiting volunteers.",
    photo: { src: "/images/dummy/health-camp.jpg", note: "Health camp, 2017" },
  },
  {
    art: "dental",
    icon: "tooth",
    title: "Dental camps",
    text: "Dental treatment by visiting dentists together with Australian and Nepalese assistants.",
    photo: { src: "/images/dummy/dental-camp.jpg", note: "Dental camp, 2016" },
  },
  {
    art: "training",
    icon: "training",
    title: "Education and health training",
    text: "The mission’s Education and Health Training Programme.",
  },
  {
    art: "scholar",
    icon: "scholarship",
    title: "Scholarships",
    text: "Scholarship programs run by the mission.",
  },
];

export const focusAreas = [
  { icon: "care", title: "Health care", text: "Better health care and medical facilities, the initial focus of the organization." },
  { icon: "training", title: "Health training", text: "The Education and Health Training Programme." },
  { icon: "scholarship", title: "Scholarships", text: "Scholarship programs run by the mission." },
  { icon: "village", title: "Remote villages", text: "Assistance for disadvantaged, orphaned and socially remote villages." },
];

export const news = [
  {
    category: "Health camp",
    image: "/images/dummy/health-camp.jpg",
    title: "Dental Camp held at Kushudebu Public Health Mission",
    excerpt:
      "Dr John Niven and Dr Trang Truong together with Australian and Nepalese assistants held a successful dental camp.",
  },
  {
    category: "Organisation",
    image: "/images/dummy/team.jpg",
    title: "General Meeting organized successfully",
    excerpt: "The General Meeting of Kushudebu Public Health Mission Nepal was organized successfully.",
  },
  {
    category: "Story",
    image: "/images/dummy/clinic.jpg",
    title: "A Story of Mrs. Da Doma and her child",
    excerpt: "Read the story of Mrs. Da Doma and her child.",
  },
];

export const menuGroups = [
  {
    title: "The Mission",
    links: [
      "Aims and Objectives",
      "Founder Members & Staffs",
      "Organizational and Administrative Chart",
      "Government Authority to Operate",
      "Citizen’s Charter about Health Service",
      "Budget Arrangements",
    ],
  },
  {
    title: "Our Work",
    links: [
      "Programs and Activities",
      "Accomplishments",
      "Education and Health Training Programme",
      "Scholarship Programs",
      "Villages of Beni / Map of Beni",
      "People of Solukhumbu & Their Life",
    ],
  },
  {
    title: "Stories & Reports",
    links: [
      "News & Events",
      "News Archive",
      "Articles",
      "Reports",
      "Progress Report",
      "Downloads",
      "Gallery",
      "Kushudebu in Videos",
    ],
  },
  {
    title: "Get Involved",
    links: [
      "Donation",
      "Volunteering in Nepal",
      "Friends of Junbesi & Craft Nepal N.Z.",
      "Friends of Junbesi : Newsletter",
      "World Expeditions Community",
      "Feedback / Contact Us",
    ],
  },
];

export const galleryItems = [
  { src: "/images/dummy/health-camp.jpg", title: "Health Camp", year: "2017" },
  { src: "/images/dummy/activities.jpg", title: "Different Activities", year: "2016" },
  { src: "/images/dummy/dental-camp.jpg", title: "Dental Camp", year: "2016" },
  { src: "/images/dummy/team.jpg", title: "Our Team", year: "Camp" },
  { src: "/images/dummy/clinic.jpg", title: "At the Clinic", year: "Junbesi" },
  { src: "/images/dummy/village.jpg", title: "The Mission", year: "Junbesi" },
];
