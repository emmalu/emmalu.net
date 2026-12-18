export interface Experience {
  title: string;
  org: string;
  link: string;
  /** Leave out both years for a degree */
  start?: number;
  /** Leave out for a current job */
  end?: number;
}

export const experience: Experience[] = [
  {
    title: "Application Developer",
    org: "Development Seed",
    link: "https://developmentseed.org",
    start: 2023,
  },
  {
    title: "Application Developer",
    org: "Blue Raster",
    link: "https://blueraster.com",
    start: 2021,
    end: 2023,
  },
  {
    title: "GIS Developer",
    org: "City of Charleston",
    link: "https://gis.charleston-sc.gov",
    start: 2018,
    end: 2021,
  },
  {
    title: "GIS Instructor-Adjunct",
    org: "College of Charleston",
    link: "https://cofc.edu",
    start: 2016,
    end: 2020,
  },
  {
    title: "GIS Developer",
    org: "ROK Technologies",
    link: "https://roktech.net",
    start: 2014,
    end: 2018,
  },
  {
    title: "Science Teacher & Coach",
    org: "The Gunston School",
    link: "https://www.gunston.org",
    start: 2011,
    end: 2013,
  },
  {
    title: "M.S. Environmental Studies",
    org: "College of Charleston",
    link: "http://mes.cofc.edu",
  },
  {
    title: "B.S. Biology",
    org: "Kennesaw State University",
    link: "https://www.kennesaw.edu",
  },
];
