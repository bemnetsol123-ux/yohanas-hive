import { defineField, defineType } from "sanity";

const TAG_LIST = [
  { title: "Signature", value: "signature" },
  { title: "Spicy", value: "spicy" },
  { title: "Vegetarian", value: "veg" },
];

export const menuItemType = defineType({
  name: "menuItem",
  title: "Menu item",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name (English)",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "local",
      title: "Name (Amharic)",
      description: "Optional local-language name shown alongside the English one.",
      type: "string",
    }),
    defineField({
      name: "desc",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "price",
      title: "Price (ETB)",
      type: "number",
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string", options: { list: TAG_LIST } }],
    }),
    defineField({
      name: "special",
      title: "Today's special",
      description: "Shown in the floating 'Specials' panel on the site.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort order",
      description: "Lower numbers appear first within the category.",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "category->title", media: "image" },
  },
  orderings: [
    { title: "Menu order", name: "menuOrder", by: [{ field: "order", direction: "asc" }] },
  ],
});
