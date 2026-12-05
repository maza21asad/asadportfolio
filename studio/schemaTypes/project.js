import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Project name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Type",
      type: "string",
      options: { list: ["Games", "Apps", "Web"], layout: "radio" },
      initialValue: "Games",
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({
      name: "tags",
      title: "Tags (for example Unity 2D, Photon Fusion)",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "cover",
      title: "Cover picture (optional)",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Short description of the picture", type: "string" })],
    }),
    defineField({ name: "link", title: "Link to the game, app or site (optional)", type: "url" }),
    defineField({ name: "featured", title: "Show on the Home page", type: "boolean", initialValue: false }),
    defineField({
      name: "order",
      title: "Order (1 shows first)",
      type: "number",
      initialValue: 100,
    }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "category", media: "cover" } },
});
