// DRAFT. History is taken from the mission's 2009 newsletter; everything else needs checking.
// Photos are stock images, including the before/after pairs. Replace them with real ones taken
// from the same spot. `status` is "Ongoing" or "Completed".
const img = (name) => `/images/dummy/${name}.jpg`;

export const projectList = [
  {
    slug: "medical-centre-services",
    status: "Ongoing",
    title: "Junbesi Medical Centre",
    summary: "Day-to-day health care for the villages of Beni from the centre at Junbesi.",
    image: img("clinic"),
    facts: { Started: "2005", Location: "Junbesi, Solukhumbu", Focus: "Health care" },
    description: [
      "The medical centre was set up with donations and local funds. It gives people around Junbesi a medical service close to home.",
      "Before the centre opened, villagers, including pregnant women and accident victims, had to walk or be carried for hours to the nearest town of Salleri.",
    ],
    objectives: ["Provide primary health care to the surrounding villages", "Keep essential medicines and supplies in stock", "Offer consultations and overnight accommodation for patients", "Keep trained staff at the centre"],
    achievements: ["A medical service for a large and isolated community", "Dr. Ashwani Kumar Sinha began a two year contract in August 2009", "More space for consultations after the staff moved next door"],
    updates: [
      { date: "August 2009", title: "A new doctor", text: "The centre gained its first fully qualified doctor since October 2008." },
      { date: "April 2009", title: "Staff quarters renovated", text: "Work on the house next door freed space in the clinic." },
    ],
    pairs: [
      { title: "Consultation room", before: img("cards/supply"), after: img("clinic") },
      { title: "Centre entrance", before: img("village"), after: img("hero/clinic") },
    ],
  },
  {
    slug: "dental-camps",
    status: "Ongoing",
    title: "Dental Camps",
    summary: "Dental treatment by visiting dentists with Australian and Nepalese assistants.",
    image: img("dental-camp"),
    facts: { Started: "To be confirmed", Location: "Junbesi and nearby villages", Focus: "Dental care" },
    description: [
      "Visiting dentists work at the mission together with Australian and Nepalese assistants.",
      "Camps bring treatment and advice to families who would otherwise have to travel for days to see a dentist.",
    ],
    objectives: ["Treat tooth and gum problems close to home", "Teach children how to look after their teeth", "Train local helpers during each camp"],
    achievements: ["A successful dental camp with Dr John Niven and Dr Trang Truong", "Australian and Nepalese assistants working side by side"],
    updates: [{ date: "Sample update", title: "Latest camp", text: "Replace this with the date of the camp, who took part and how many people were seen." }],
    pairs: [
      { title: "Treatment area", before: img("cards/dental"), after: img("dental-camp") },
      { title: "Camp day", before: img("team"), after: img("health-camp") },
    ],
  },
  {
    slug: "health-training-and-scholarships",
    status: "Ongoing",
    title: "Education and Health Training",
    summary: "Scholarships that train local students to return and work at the health centre.",
    image: img("cards/training"),
    facts: { Started: "By 2009", Location: "Kathmandu and Junbesi", Focus: "Training" },
    description: [
      "Many young people leave the district for work and education, while it is hard to employ trained staff somewhere so isolated. This programme addresses both problems.",
      "Students train in Kathmandu and are then bonded to work at the Junbesi Health Centre for several years.",
    ],
    objectives: ["Train local students in laboratory work, radiology and nursing", "Bring trained staff back to the district", "Encourage the community to take part in its own health care"],
    achievements: ["Three students chosen from 86 applicants", "Three year courses in Lab Technology, Radiology and Nursing", "Each sponsorship set at US$3,900 over three years"],
    updates: [{ date: "July 2009", title: "First students chosen", text: "Three local students were selected for courses in Kathmandu." }],
    pairs: [{ title: "Learning space", before: img("cards/volunteer"), after: img("cards/training") }],
  },
  {
    slug: "medical-centre-renovation",
    status: "Completed",
    title: "Medical Centre Renovation",
    summary: "Volunteer groups renovated the centre at Junbesi and added toilets.",
    image: img("village"),
    facts: { Completed: "October 2008", Location: "Junbesi", Focus: "Buildings" },
    description: [
      "Two groups organised by World Expeditions Australia worked on the Medical Centre in October 2008 and then trekked in the Mt. Everest region.",
      "One group, with people from Australia, New Zealand and England, went on to form Friends of Junbesi to help with donations.",
    ],
    objectives: ["Renovate the medical centre", "Add toilets for patients and staff"],
    achievements: ["Renovation carried out by volunteer work groups", "Friends of Junbesi formed to support the centre"],
    updates: [{ date: "October 2008", title: "Work groups on site", text: "Volunteers worked alongside local people at the centre." }],
    pairs: [
      { title: "Main building", before: img("journey/trail"), after: img("village") },
      { title: "Inside the centre", before: img("cards/supply"), after: img("clinic") },
    ],
  },
  {
    slug: "new-staff-quarters",
    status: "Completed",
    title: "New Staff Quarters",
    summary: "A semi-derelict house beside the centre became housing for staff.",
    image: img("journey/walk"),
    facts: { Completed: "April 2009", Location: "Next to the Health Centre", Focus: "Buildings" },
    description: [
      "Early in 2009 the semi-derelict house next to the Health Centre was bought with the generous help of an Australian donor.",
      "Most building materials were carried by porters from the road-head at Jiri, three days’ walk from Junbesi, and much of the work was done voluntarily.",
    ],
    objectives: ["Give staff better housing", "Free space in the clinic for consultations and patients"],
    achievements: ["New roof and windows", "Painting, tiling and ground levelling", "A new water tank"],
    updates: [
      { date: "April 2009", title: "Painting and renovation", text: "Two work groups renovated and painted the new house." },
      { date: "Early 2009", title: "House bought", text: "The mission bought the house next to the centre." },
    ],
    pairs: [
      { title: "The house", before: img("journey/walk"), after: img("village") },
      { title: "Surroundings", before: img("journey/trail"), after: img("wards/1") },
    ],
  },
];
