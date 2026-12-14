import { defineField, defineType } from "sanity";

export default defineType({
  name: "bookArticle",
  title: "Book Verse Article",
  type: "document",
  groups: [
    { name: "editorial", title: "Editorial details", default: true },
    { name: "book", title: "Book details" },
    { name: "content", title: "Article content" },
  ],
  fields: [
    defineField({ name: "title", title: "Article title", type: "string", group: "editorial", validation: (rule) => rule.required().max(100) }),
    defineField({ name: "slug", title: "URL slug", type: "slug", group: "editorial", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "articleType", title: "Content type", type: "string", group: "editorial", options: { list: [{ title: "Book review", value: "review" }, { title: "Recommendation", value: "recommendation" }, { title: "Book dump / list", value: "book-dump" }, { title: "Reading diary", value: "reading-diary" }, { title: "Personal essay", value: "essay" }] }, validation: (rule) => rule.required() }),
    defineField({ name: "genre", title: "Genre world", type: "string", group: "editorial", options: { list: [{ title: "Romance", value: "romance" }, { title: "Mystery", value: "mystery" }, { title: "Psyche / Psychological Thriller", value: "psyche" }, { title: "Fear / Horror", value: "fear" }, { title: "Cross-genre / The Conservatory", value: "conservatory" }] }, validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Short introduction", type: "text", rows: 3, group: "editorial", validation: (rule) => rule.required().max(240) }),
    defineField({ name: "coverImage", title: "Cover / feature image", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }], group: "editorial" }),
    defineField({ name: "publishedAt", title: "Publication date", type: "datetime", group: "editorial" }),
    defineField({ name: "featured", title: "Feature on homepage", type: "boolean", initialValue: false, group: "editorial" }),
    defineField({ name: "tags", title: "Tags and tropes", type: "array", of: [{ type: "string" }], group: "editorial" }),
    defineField({ name: "bookTitle", title: "Book title", type: "string", group: "book" }),
    defineField({ name: "bookAuthor", title: "Book author", type: "string", group: "book" }),
    defineField({ name: "bookCover", title: "Book cover image", type: "image", options: { hotspot: true }, group: "book" }),
    defineField({ name: "rating", title: "Rating (out of 5)", type: "number", group: "book", validation: (rule) => rule.min(0).max(5) }),
    defineField({ name: "spoilerFree", title: "Spoiler-free review", type: "boolean", initialValue: true, group: "book" }),
    defineField({ name: "body", title: "Article body", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }, { name: "caption", title: "Caption", type: "string" }] }], group: "content" }),
  ],
  preview: { select: { title: "title", subtitle: "articleType", media: "coverImage" } },
});
