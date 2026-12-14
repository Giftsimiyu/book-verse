import { sanityClient } from "./client";

export type BookArticle = {
  _id: string;
  title: string;
  slug: string;
  articleType: string;
  genre: string;
  excerpt: string;
  coverImage?: unknown;
  publishedAt?: string;
  featured?: boolean;
  bookTitle?: string;
  bookAuthor?: string;
  rating?: number;
  spoilerFree?: boolean;
  tags?: string[];
  body?: unknown[];
};

const articleFields = `_id, title, "slug": slug.current, articleType, genre, excerpt, coverImage, publishedAt, featured, bookTitle, bookAuthor, rating, spoilerFree, tags, body`;

export async function getPublishedArticles(limit = 12): Promise<BookArticle[]> {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "bookArticle" && defined(slug.current) && (!defined(publishedAt) || publishedAt <= now())] | order(publishedAt desc)[0...$limit]{${articleFields}}`,
    { limit },
    { next: { revalidate: 60 } },
  );
}

export async function getArticleBySlug(slug: string): Promise<BookArticle | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch(
    `*[_type == "bookArticle" && slug.current == $slug && (!defined(publishedAt) || publishedAt <= now())][0]{${articleFields}}`,
    { slug },
    { next: { revalidate: 60 } },
  );
}
