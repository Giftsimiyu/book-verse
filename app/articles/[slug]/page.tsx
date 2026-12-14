import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PortableText } from "@portabletext/react";
import { getArticleBySlug } from "@/lib/sanity/queries";
import { sanityImageUrl } from "@/lib/sanity/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  return article
    ? { title: `${article.title} | Book Verse`, description: article.excerpt }
    : { title: "Article | Book Verse" };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <main className="article-page">
      <header className="genre-topbar"><Link href="/" className="genre-back"><ArrowLeft size={16} /> BOOK VERSE</Link><span>{article.genre.toUpperCase()}</span><Link href="/reading-room">THE READING ROOM</Link></header>
      <article className="article-content">
        <p className="genre-eyebrow">{article.articleType.replaceAll("-", " ").toUpperCase()} · {article.genre.toUpperCase()}</p>
        <h1>{article.title}</h1>
        <p className="article-excerpt">{article.excerpt}</p>
        {article.coverImage && <img className="article-cover" src={sanityImageUrl(article.coverImage)} alt={article.title} />}
        {article.bookTitle && <p className="article-bookline">{article.bookTitle}{article.bookAuthor ? ` · ${article.bookAuthor}` : ""}{typeof article.rating === "number" ? ` · ${article.rating}/5` : ""}</p>}
        {article.body?.length ? <div className="article-prose"><PortableText value={article.body as never[]} components={{ types: { image: ({ value }) => <figure><img src={sanityImageUrl(value)} alt={value.alt || ""} />{value.caption && <figcaption>{value.caption}</figcaption>}</figure> } }} /></div> : <div className="article-prose"><p>This article is published, but its body has not been added yet.</p></div>}
        <Link href="/reading-room" className="genre-button">Back to the Reading Room</Link>
      </article>
    </main>
  );
}
