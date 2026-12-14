import { ADDRESS_LINES } from "@/lib/site-data";

export type Office = {
  id: "gorakhpur" | "noida";
  kind: "head" | "branch";
  badge: string;
  city: string;
  addressLines: string[];
  // Map pin position. Directions links below use the street address text
  // (not these numbers), so they stay correct even if a pin is a little off.
  lat: number;
  lng: number;
  mapsQuery: string;
};

export const OFFICES: Office[] = [
  {
    // Existing Head Office — address comes from the single source of truth
    // in site-data.ts so it can never drift from the rest of the site.
    id: "gorakhpur",
    kind: "head",
    badge: "HEAD OFFICE",
    city: "Gorakhpur",
    addressLines: ADDRESS_LINES,
    lat: 26.79482645,
    lng: 83.36825295,
    mapsQuery: ADDRESS_LINES.join(", "),
  },
  {
    // New Branch Office. PIN code is intentionally NOT shown until it has
    // been verified (the brief lists 201313 as "verify before publishing").
    id: "noida",
    kind: "branch",
    badge: "BRANCH OFFICE",
    city: "Noida",
    addressLines: [
      "Skyblue PG, Sector 44, Chhalera",
      "Noida, Uttar Pradesh, India",
    ],
    // Exact pin dropped on Google Maps for the Skyblue PG location. Directions
    // and "Open in Google Maps" use these coordinates so they land on the
    // precise spot.
    lat: 28.555244,
    lng: 77.338311,
    mapsQuery: "28.555244,77.338311",
  },
];

export const directionsUrl = (o: Office) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.mapsQuery)}`;