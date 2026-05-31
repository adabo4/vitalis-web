import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "55hp3piu",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});

export const newsQuery = `
  *[_type == "news" && published == true]
  | order(date desc) {
    _id,
    title,
    date,
    text,
    image
  }
`;

export const leafletQuery = `
  *[_type == "leaflet"][0]{
    images
  }
`;
export const discountsQuery = `
  *[_type == "discounts"][0]{
    title,
    images
  }
`;
