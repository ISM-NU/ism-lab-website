// Outreach page content. Photos are public/outreach/<src>-640.webp and
// <src>-1280.webp, written by scripts/outreach_photos.py; `wide` marks a
// landscape photo, which spans two grid columns.
export interface Photo { src: string; alt: string; wide?: boolean }
export interface Activity {
  id: string;
  title: string;
  when: string;
  text: string[];
  link?: { label: string; href: string };
  photos: Photo[];
}

// Page header backdrop; kept out of the photo grids so no photo shows twice.
export const backdrop = { src: "school-dome" }; // participants lying under a projected nebula

export const totals = [
  { value: "2022", label: "first seminar" },
  { value: "500+", label: "participants" },
  { value: "4–75", label: "years of age" },
];

export const activities: Activity[] = [
  {
    id: "seminars",
    title: "Open seminars",
    when: "Since 2022",
    text: ["Talks on astronomy on the Nazarbayev University campus, open to the public."],
    photos: [
      { src: "seminar-hall", alt: "A speaker presents to a full lecture hall of students", wide: true },
    ],
  },
  {
    id: "observations",
    title: "Public observations",
    when: "Since 2022",
    text: ["Observing evenings on campus. We set up telescopes outdoors and visitors take turns at the eyepiece."],
    photos: [
      { src: "obs-eyepiece", alt: "A visitor looks through a telescope while others wait their turn" },
      { src: "obs-campus", alt: "Telescopes on tripods at dusk with campus buildings behind" },
      { src: "obs-dome", alt: "Visitors gather next to a small yellow observatory dome at dusk" },
      { src: "obs-zenith", alt: "A visitor kneels to look up through a telescope pointed high in the sky" },
    ],
  },
  {
    id: "summer-school",
    title: "Summer school",
    when: "8–30 June 2026",
    text: [
      "NPAA Summer School 2026 in Nuclear Physics, Astrophysics and Advanced Technologies, run by Nazarbayev University with support from the International Science and Technology Center (ISTC). More than 700 students applied for 30 places.",
      "In the astrophysics track, five participants worked on a research project with Dana Alina. Sessions in a planetarium dome showed the night sky, the Milky Way and the Solar System.",
    ],
    link: { label: "NU announcement", href: "https://nu.edu.kz/news-en/700-applications-30-spots-nu-launches-summer-school-in-nuclear-physics/" },
    photos: [
      { src: "school-group", alt: "Summer school participants seated together on the carpet of a planetarium dome", wide: true },
      { src: "school-talk", alt: "A speaker stands under a dome projection of the starry sky" },
      { src: "school-milkyway", alt: "Participants lie on the floor watching the Milky Way projected on the dome" },
      { src: "school-sky", alt: "A speaker points out orbits drawn across the projected sky" },
      { src: "school-moon", alt: "A participant watches the lunar surface projected on the dome" },
      { src: "school-station", alt: "A spacecraft projected overhead in the planetarium dome" },
      { src: "school-speaker", alt: "A speaker under the projected star field, with an orbit drawn across it" },
    ],
  },
];
