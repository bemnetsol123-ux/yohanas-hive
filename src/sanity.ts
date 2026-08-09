import { createClient } from "@sanity/client";

export const projectId = "n1pvz30w";
export const dataset = "production";

export const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: true,
});

export const menuQuery = `*[_type == "menuItem"] | order(order asc) {
  _id,
  name,
  local,
  desc,
  price,
  tags,
  special,
  order,
  "category": category-> { "id": slug.current, title, titleAm, order },
  "image": image.asset->url
}`;

export interface CategoryRef {
  id: string;
  title: string;
  titleAm: string;
  order: number;
}

export interface MenuItemData {
  _id: string;
  name: string;
  local: string | null;
  desc: string;
  price: number;
  tags: string[];
  special: boolean;
  order: number;
  category: CategoryRef;
  image: string | null;
}
