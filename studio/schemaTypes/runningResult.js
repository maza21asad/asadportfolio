import { defineField, defineType } from "sanity";

export const runningResult = defineType({
  name: "runningResult",
  title: "Running result",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Event name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "date", title: "Date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "distance", title: "Distance (for example 42 km)", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({
      name: "certificate",
      title: "Certificate (picture or PDF)",
      type: "file",
      options: { accept: "image/*,application/pdf" },
    }),
    defineField({ name: "resultLink", title: "Result link", type: "url" }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date" } },
});
