// Text for the /about/... pages.
// TO CONFIRM: everything except the aims and objectives was drafted from facts already on the site.
// The roles and team names need the organisation's approval.
import { organization } from "./siteData";

export const historyStories = [
  {
    tag: "Beginnings",
    title: "How the Mission Started",
    image: "/images/dummy/village.jpg",
    alt: "A hill village below the mountains",
    paragraphs: [
      `${organization.name} was established in 2006 as a non-profit, non-government organization. It set out to assist the disadvantaged, orphaned and remote villages of Solukhumbu.`,
      "Better health care and medical facilities were the first focus. For families living days from a road, an illness that is simple to treat elsewhere can become serious before help is reached.",
      `The mission is registered with the government (Reg. No. ${organization.regNo}) and affiliated with the Social Welfare Council (No. ${organization.affiliationNo}).`,
    ],
  },
  {
    tag: "Where We Work",
    title: "Junbesi and Beni VDC",
    image: "/images/dummy/hero/village.jpg",
    alt: "Snow covered Himalayan peaks",
    paragraphs: [
      "The mission works from Junbesi in Solukhumbu and assists the villages of Beni VDC, where more than 3,370 people have been helped.",
      "Reaching Junbesi takes one day by bus and three days on foot, or a flight to Phaplu followed by a three hour walk. Distance shapes the way the work is planned, from carrying supplies to arranging visits by health experts.",
      "Because travel is so difficult, the mission aims to bring care and health education to the villages themselves, not to wait for people to come to it.",
    ],
  },
  {
    tag: "Our Work Today",
    title: "Care, Training and Scholarships",
    image: "/images/dummy/cards/camp.jpg",
    alt: "People waiting at a village health camp",
    paragraphs: [
      "Health camps bring medical care to the villages with the support of visiting volunteers. Dental camps offer treatment by visiting dentists together with Australian and Nepalese assistants.",
      "Alongside direct care, the mission runs the Education and Health Training Programme and scholarship programs, so that knowledge and skills stay in the community.",
      "The work is supported by people who give money, send medical materials and pharmaceuticals, sponsor on a monthly or yearly basis, or volunteer their time.",
    ],
  },
];

export const milestones = [
  { year: "2006", title: "Mission established", text: "Work begins with a focus on better health care and medical facilities." },
  { year: "2016", title: "Dental camp", text: "A dental camp is held, one of the activities recorded in the mission’s gallery." },
  { year: "2017", title: "Health camp", text: "A health camp brings medical care to the community." },
  { year: "Today", title: "3,370+ people helped", text: "Camps, training and scholarships continue in the villages of Beni VDC." },
];

export const objectives = [
  {
    title: "Health Care and Services",
    items: [
      "To improve the health of the orphaned, disadvantaged and remote villagers",
      "To assist the rural health post in providing better health care",
      "To provide free health services and distribute medicine",
      "To provide health services from proficient health experts",
      "To do scientific health examination through modern health equipment and tools",
      "To operate the door-to-door health program",
      "To conduct various health campaigns",
      "To make health services accessible, through qualified health experts, to ordinary citizens in rural and remote areas who are deprived even of general health services",
      "To coordinate in health campaigns conducted by experienced and proficient health practitioners",
      "To find out different types of diseases and assist in eradicating them",
    ],
  },
  {
    title: "Education, Training and Awareness",
    items: [
      "To conduct various programs to promote a better understanding and acceptance of good health practices",
      "To educate through seminars, workshops and conferences so that there will be a reduction in premature death and preventable deaths",
      "To take initiative for reforming and developing health related courses scientifically",
      "To produce proficient health workers and practitioners",
      "To spread awareness of fundamental health education to the different classes and communities of society",
      "To encourage teaching health related education in teaching institutions from the primary level",
      "To encourage activities producing health service providers",
      "To promote awareness and public consciousness relating to health",
    ],
  },
  {
    title: "Research and Investigation",
    items: [
      "To identify major issues in regard to health and hygiene and work to overcome these issues",
      "To play a supportive role for inquiry, investigation and research works relating to health",
      "To do research and investigation for modernization of the traditional method of treatment",
      "To try to do research works and investigation for enhancement of environmental tourism",
    ],
  },
  {
    title: "Environment, Community and Partnership",
    items: [
      "To co-ordinate and co-operate with local, national and international agencies",
      "To conduct programs relating to environment cleaning",
      "To conduct public awareness programs directly connected with environmental health",
      "To assist the promotion of tourism",
      "To participate in the process of social responsibilities",
    ],
  },
];

// Add `photo: "/images/team/name.jpg"` to show a portrait.
export const team = [
  { name: "Name to be added", role: "Chairperson", duty: "Leads the mission, chairs meetings and represents it to partners and government." },
  { name: "Name to be added", role: "Secretary", duty: "Keeps records, handles correspondence and organises the General Meeting." },
  { name: "Name to be added", role: "Treasurer", duty: "Looks after donations, budgets and financial reporting." },
  { name: "Name to be added", role: "Programme Coordinator", duty: "Plans health camps, training and volunteer visits with the villages." },
];

export const teamStories = [
  {
    tag: "Working Together",
    title: "A Team Rooted in the Community",
    image: "/images/dummy/team.jpg",
    alt: "Volunteers packing supplies",
    paragraphs: [
      "The mission’s work depends on people who know the villages: their paths, seasons, languages and families.",
      "Members, staff and local supporters plan activities, welcome visiting experts and follow up with families after a camp has ended. Members come together at the General Meeting.",
    ],
  },
  {
    tag: "Visiting Volunteers",
    title: "Skills From Near and Far",
    image: "/images/dummy/cards/dental.jpg",
    alt: "A dentist examining a child",
    paragraphs: [
      "Visiting volunteers bring skills that are hard to find in a remote district. At one dental camp, Dr John Niven and Dr Trang Truong worked together with Australian and Nepalese assistants.",
      "Volunteers can assist in health programs, training and other activities. Plan early: reaching Junbesi takes a bus journey and several days on foot, or a flight to Phaplu and a three hour walk.",
    ],
  },
];

// From the mission's Organizational and Administrative Chart.
export const orgChart = {
  office: "Paknajol, Kathmandu",
  assembly: "General Assembly",
  advisory: "Advisory Committee",
  leaders: ["President", "Vice President"],
  executive: ["General Secretary", "Treasurer", "Member", "Member", "Member"],
  officers: ["Legal Advisor", "Administration / Account Officer", "Local Health Working Committee", "Solukhumbu District Coordinator"],
  healthPost: "Health Post In-charge",
  services: ["O.P.D. Service", "Pharmacy", "Pathology Lab", "Radiology", "Secure Motherhood Program"],
  assistant: "Office Assistant",
};

export const founders = [1, 2, 3, 4].map((n) => ({ name: "Name to be added", role: `Founder Member ${n}` }));

export const villagesStory = {
  id: "villages",
  tag: "Where We Serve",
  title: "Life Across the Hillsides",
  image: "/images/dummy/village.jpg",
  alt: "A hill village below the mountains",
  paragraphs: [
    "The mission assists the villages of Beni VDC in Solukhumbu, working from Junbesi. Homes are spread across steep hillsides and valleys, linked mainly by footpaths.",
    "A visit to a health post or clinic can mean hours of walking, which is why camps and door-to-door health work matter here.",
    "Junbesi is one day by bus and three days on foot from Kathmandu, or a flight to Phaplu and a three hour walk.",
  ],
};

export const peopleStories = [
  {
    id: "people",
    tag: "People and Culture",
    title: "Communities and Traditions",
    image: "/images/dummy/hero/team.jpg",
    alt: "Children walking on a hillside",
    paragraphs: [
      "Solukhumbu is a mountain district that includes Mount Everest. Its people include Sherpa, Rai, Tamang and other communities, each with its own language and customs.",
      "Buddhist and Hindu traditions shape the year. Monasteries, stupas, mani walls and prayer flags are a familiar part of the landscape, and festivals bring families together.",
    ],
  },
  {
    tag: "Daily Life",
    title: "Living in the Mountains",
    image: "/images/dummy/activities.jpg",
    alt: "Students walking along a village path",
    paragraphs: [
      "Many families farm small terraced fields, growing crops such as potatoes, maize, barley and buckwheat, and keeping animals. Trekking and tourism provide work for others.",
      "Life follows the seasons. Cold winters, monsoon rain and long walking distances affect schooling, trade and access to health care.",
    ],
  },
];

// The nine wards of Beni, as listed by the mission. The list is undated.
export const wards = [
  { no: 1, name: "Thumling", villages: "Chargaree and Thumling", population: 257, houses: 38 },
  { no: 2, name: "Salabesi", villages: "Dolangee and Salabesi", population: 192, houses: 41 },
  { no: 3, name: "Taktope", villages: "Tumbuk and Taktope", population: 237, houses: 43 },
  { no: 4, name: "Junbesi", villages: "Namuje and Junbesi", population: 273, houses: 41, notes: ["Sir Edmund Hillary School: 280 students", "Selo Monastery: 150 monks"] },
  {
    no: 5,
    name: "Mopung",
    villages: "Phugmoche, Pangkarma, Tajingma, Sumjima and Edingma",
    population: 420,
    houses: 66,
    notes: ["Thubten Choling Monastery and Tibetan refugee camp: more than 700 monks and nuns", "Buddhist school: 150 students"],
  },
  { no: 6, name: "Khamjey", villages: "Nazing and Khamjey", population: 135, houses: 27 },
  { no: 7, name: "Salung", villages: "Gonva, Tongnasa and Salung", population: 168, houses: 28 },
  { no: 8, name: "Upper Phera", population: 193, houses: 34 },
  { no: 9, name: "Lower Phera", population: 215, houses: 37 },
];

export const journey = [
  { route: "Overland", figure: "1", unit: "day by bus", title: "Leaving Kathmandu", text: "The overland way starts with a full day on the bus into the hills.", image: "/images/dummy/journey/bus.jpg", alt: "A passenger bus parked beside a mountain road" },
  { route: "Overland", figure: "3", unit: "days on foot", title: "Walking to Junbesi", text: "Where the bus stops, three days of walking lead through the hills to Junbesi.", image: "/images/dummy/journey/trail.jpg", alt: "A walker climbing stone steps" },
  { route: "By air", figure: "1", unit: "flight", title: "Flying to Phaplu", text: "The quicker way is to fly from Kathmandu to Phaplu.", image: "/images/dummy/journey/flight.jpg", alt: "Small aircraft on a mountain airstrip" },
  { route: "By air", figure: "3", unit: "hour walk", title: "The Last Stretch", text: "From Phaplu, a walk of about three hours reaches Junbesi.", image: "/images/dummy/journey/walk.jpg", alt: "A stony path between village houses" },
];

// Stand-in photos: replace with the mission's own and caption them accurately.
export const peoplePhotos = [
  { src: "/images/dummy/people/communities.jpg", caption: "Children on a hillside path" },
  { src: "/images/dummy/people/faith.jpg", caption: "Prayer flags above the valleys", tall: true },
  { src: "/images/dummy/wards/1.jpg", caption: "A village among the hills" },
  { src: "/images/dummy/people/trekking.jpg", caption: "Climbing the stone steps", tall: true },
  { src: "/images/dummy/people/farming.jpg", caption: "Terraced fields below the peaks", tall: true },
  { src: "/images/dummy/journey/walk.jpg", caption: "Stone houses beside the trail" },
  { src: "/images/dummy/wards/9.jpg", caption: "Homes among the forest", tall: true },
  { src: "/images/dummy/wards/7.jpg", caption: "Green slopes and farmland" },
  { src: "/images/dummy/journey/bus.jpg", caption: "The bus into the hills" },
  { src: "/images/dummy/hero/village.jpg", caption: "Snow peaks of the Himalaya", tall: true },
  { src: "/images/dummy/activities.jpg", caption: "On the way to school" },
  { src: "/images/dummy/wards/4.jpg", caption: "Stone houses on a hillside", tall: true },
];
