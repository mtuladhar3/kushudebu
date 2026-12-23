import { peoplePhotos } from "./aboutData";

// Stand-in photos: replace with the mission's own.
const category = (list, name) => list.map((photo) => ({ ...photo, category: name }));

export const galleryPhotos = [
  ...category(peoplePhotos, "Villages and People"),
  ...category(
    [
      { src: "/images/dummy/cards/camp.jpg", caption: "A village health camp" },
      { src: "/images/dummy/cards/dental.jpg", caption: "Dental check-up", tall: true },
      { src: "/images/dummy/health-camp.jpg", caption: "Checking blood pressure" },
      { src: "/images/dummy/cards/training.jpg", caption: "Learning together" },
      { src: "/images/dummy/cards/volunteer.jpg", caption: "Volunteers", tall: true },
      { src: "/images/dummy/team.jpg", caption: "Packing supplies" },
    ],
    "Health and Volunteers"
  ),
];

// Replace these sample videos with the mission's own. `url` takes any normal YouTube link.
export const videos = [
  { title: "Sample video 1", text: "Add the mission’s YouTube link here.", url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", image: "/images/dummy/hero/village.jpg" },
  { title: "Sample video 2", text: "Add the mission’s YouTube link here.", url: "https://www.youtube.com/watch?v=eRsGyueVLvQ", image: "/images/dummy/cards/camp.jpg" },
  { title: "Sample video 3", text: "Add the mission’s YouTube link here.", url: "https://www.youtube.com/watch?v=R6MlUcmOul8", image: "/images/dummy/village.jpg" },
  { title: "Sample video 4", text: "Add the mission’s YouTube link here.", url: "https://youtu.be/aqz-KE-bpKQ", image: "/images/dummy/people/faith.jpg" },
];
