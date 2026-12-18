export interface Award {
  title: string;
  org: string;
  year: string;
  /** Leave out if there is no working page to link to */
  link?: string;
}

export const awards: Award[] = [
  {
    title: "Exemplary System in Government Award",
    org: "URISA",
    year: "2019",
    link: "https://www.urisa.org/news/2019/07/23/press-release/2019-urisa-exemplary-systems-in-government-award-recipients-announced/",
  },
  {
    title: "Build something world changing! Winner",
    org: "Charleston Digital Hub",
    year: "2019",
    link: "https://www.hackathon.com/event/booz-allen-hamilton---hackathon-2019-54296606612",
  },
  {
    title: "US State Dept Fishackathon Local Winner",
    org: "SC Aquarium",
    year: "2016",
  },
  {
    title: "Health & Human Services App Challenge",
    org: "Esri",
    year: "2015",
  },
];

export const certifications: Award[] = [
  {
    title: "Geodata Mgmt Professional",
    org: "Esri",
    year: "since 2022",
    link: "https://esri.com",
  },
  {
    title: "Small UAV Pilot License",
    org: "FAA",
    year: "since 2020",
    link: "https://www.faa.gov/uas/",
  },
  {
    title: "GISP Certification",
    org: "GISC Institute",
    year: "since 2019",
    link: "https://www.gisci.org",
  },
  {
    title: "Associate Developer",
    org: "AWS",
    year: "2016–2018",
    link: "https://aws.amazon.com/certification/certified-developer-associate/",
  },
];
