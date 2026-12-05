import { defineField, defineType } from "sanity";

export const photo = defineType({
  name: "photo",
  title: "Photo",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Short description (for screen readers)",
          type: "string",
          validation: (r) => r.required(),
        }),
      ],
    }),
    defineField({ name: "title", title: "Title (optional)", type: "string" }),
    defineField({ name: "caption", title: "Caption (optional)", type: "text", rows: 2 }),
    defineField({ name: "date", title: "Date taken (optional)", type: "date" }),
  ],
  preview: { select: { title: "title", subtitle: "image.alt", media: "image" } },
});
