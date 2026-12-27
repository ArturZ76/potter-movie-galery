import { StaticImageData } from "next/image";
import potter1 from "./photos/potter1.jpeg";
import potter2 from "./photos/potter2.jpeg";
import potter3 from "./photos/potter3.jpeg";
import potter4 from "./photos/potter4.jpeg";
import potter5 from "./photos/potter5.jpeg";
import potter6 from "./photos/potter6.jpeg";
import potter7v1 from "./photos/potter7v1.jpeg";
import potter7v2 from "./photos/potter7v2.jpeg";

export type MoviesTypes = {
  id: string;
  name: string;
  src: StaticImageData;
  year: string;
};

export const movies: MoviesTypes[] = [
    {
        id: "1",
        name: "Philosopher's Stone",
        src: potter1,
        year: "2001"
    },
    {
        id: "2",
        name: "Chamber of Secrets",
        src: potter2,
        year: "2002"
    },
    {
        id: "3",
        name: "Prisoner of Azkaban",
        src: potter3,
        year: "2004"
    },
    {
        id: "4",
        name: "Goblet of Fire",
        src: potter4,
        year: "2005"
    },
    {
        id: "5",
        name: "Order of the Phoenix",
        src: potter5,
        year: "2007"
    },
    {
        id: "6",
        name: "Half-Blood Prince",
        src: potter6,
        year: "2009"
    },
    {
        id: "7",
        name: "Deathly Hallows: Part 1",
        src: potter7v1,
        year: "2010"
    },
    {
        id: "8",
        name: "Deathly Hallows: Part 2",
        src: potter7v2,
        year: "2011"
    },
]