import { defineField, defineType } from "sanity";

export default defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "bio", title: "Short biography", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Portrait", type: "image", options: { hotspot: true } }),
  ],
  preview: { select: { title: "name", media: "image" } },
});
