import { defineField, defineType } from "sanity";

export const certificate = defineType({
  name: "certificate",
  title: "Certificate",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Certificate name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "issuer", title: "Issued by", type: "string" }),
    defineField({ name: "date", title: "Date", type: "date" }),
    defineField({
      name: "file",
      title: "Certificate (picture or PDF)",
      type: "file",
      options: { accept: "image/*,application/pdf" },
    }),
  ],
  preview: { select: { title: "title", subtitle: "issuer" } },
});
