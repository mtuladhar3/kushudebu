// Relationships are taken from the mission's 2009 newsletter and registration details: confirm
// each one is current before publishing. The logos here are SAMPLES. `logo` is a file in public/images/partners/ (use the
// official file, with the organisation's permission); while empty, initials are shown.
// Leave `website` empty if it is not confirmed.
// To add a partner, add one line to the list. `region` is "National" or "International".
import { organization } from "./siteData";

export const partners = [
  { region: "National", name: "Social Welfare Council", initials: "SWC", type: "Government affiliation", place: "Nepal", logo: "/images/partners/social-welfare-council.svg", website: "https://www.swc.org.np", text: `The mission is affiliated with the Social Welfare Council under number ${organization.affiliationNo}.` },
  { region: "National", name: "Health Centre Management Committee", initials: "MC", type: "Community partner", place: "Junbesi, Solukhumbu", logo: "/images/partners/health-centre-management-committee.svg", website: "", text: "The local committee has worked with volunteers and craftsmen to improve the health centre and staff quarters." },
  { region: "International", name: "World Expeditions", initials: "WE", type: "Community projects", place: "Australia", logo: "/images/partners/world-expeditions.svg", website: "https://worldexpeditions.com", text: "Organised volunteer work groups that renovated the medical centre and staff quarters in 2008 and 2009." },
  { region: "International", name: "Friends of Junbesi", initials: "FJ", type: "Supporter group", place: "Australia and New Zealand", logo: "/images/partners/friends-of-junbesi.svg", website: "", page: "/about/friends", text: "An informal group formed by volunteers to raise funds for the medical centre at Junbesi." },
  { region: "International", name: "Craft Nepal N.Z.", initials: "CN", type: "Micro-aid project", place: "New Zealand", logo: "/images/partners/craft-nepal-n-z.svg", website: "", page: "/about/friends", text: "A non-profit micro-aid project set up in support of the mission and the village health centre." },
  { region: "International", name: "The Travel Doctor", initials: "TD", type: "Funding support", place: "Australia and New Zealand", logo: "/images/partners/the-travel-doctor.svg", website: "", text: "Supported the mission with funding and sponsored employees to join the April 2009 work groups." },
  { region: "International", name: "Flight Centre", initials: "FC", type: "Funding support", place: "Australia", logo: "/images/partners/flight-centre.svg", website: "https://www.flightcentre.com.au", text: "Gave funding support to the mission." },
];
