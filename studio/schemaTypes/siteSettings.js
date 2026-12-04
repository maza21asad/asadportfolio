import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "stravaUrl", title: "Strava profile link", type: "url" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
