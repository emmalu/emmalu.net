export interface Project {
  name: string;
  org: string;
  year: number;
  desc: string;
  link: string;
  /** File name in public/images/portfolio/ */
  image: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    name: "CCRC Map",
    org: "Charleston City Rowing Club",
    year: 2025,
    desc: "Study the Ashley River and preview rowing conditions",
    link: "https://ccrc-nav.onrender.com",
    image: "ccrc-nav.webp",
    tools: ["MapLibre", "React", "NOAA COOPS API"],
  },
  {
    name: "PARK-Or",
    org: "emmalu.net",
    year: 2021,
    desc: "Find a Charleston park by activity, or choose one at random!",
    link: "https://park-or.onrender.com",
    image: "park-or.webp",
    tools: ["MapLibre", "Svelte", "Charleston GIS Data"],
  },
  {
    name: "Bird Explorer",
    org: "National Audubon Society",
    year: 2022,
    desc: "Learn about Western Hemispheric bird migrations",
    link: "https://explorer.audubon.org",
    image: "explorer.webp",
    tools: ["ArcGIS", "JavaScript", "React"],
  },
  {
    name: "Histo-Reads",
    org: "Kumquats",
    year: 2021,
    desc: "See my book club's reads over time",
    link: "https://kumquats.vercel.app",
    image: "kumquats.webp",
    tools: ["Svelte"],
  },
  {
    name: "How High?",
    org: "City of Charleston",
    year: 2020,
    desc: "Learn about tidal elevations",
    link: "https://gis.charleston-sc.gov/tideeye/how-high-is-that-seawall",
    image: "seawall.webp",
    tools: ["ArcGIS Storymap"],
  },
  {
    name: "TIDEeye",
    org: "City of Charleston",
    year: 2019,
    desc: "Track local weather, tides & road conditions",
    link: "https://gis.charleston-sc.gov/tideeye",
    image: "TIDEeye.webp",
    tools: ["ArcGIS", "JavaScript", "PHP", "Python"],
  },
  {
    name: "Shape Routes",
    org: "Run into Shape",
    year: 2017,
    desc: "Explore creative running routes in Charleston",
    link: "https://dgojmsph1a2m8.cloudfront.net/",
    image: "runintoshape.webp",
    tools: ["JavaScript", "Mapbox API"],
  },
  {
    name: "Interactive Map",
    org: "Forest Preserve District in IL",
    year: 2016,
    desc: "Find a park to visit - search by activities",
    link: "https://map.reconnectwithnature.org/publicwebmap/",
    image: "fpdwc.webp",
    tools: ["Esri JS API 3.X", "REST", "Bootstrap"],
  },
];
