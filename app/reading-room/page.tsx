import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { editorialSections } from "@/lib/editorial";
import { getPublishedArticles } from "@/lib/sanity/queries";
import { sanityConfigured } from "@/lib/sanity/client";

export const metadata: Metadata = {
  title: "The Reading Room | Book Verse",
  description: "Book reviews, recommendations, reading lists and reading diaries from Book Verse.",
};

export default async function ReadingRoomPage() {
  const articles = await getPublishedArticles(18);
  return (
    <main className="editorial-page reading-room-page">
      <header className="genre-topbar"><Link href="/" className="genre-back"><ArrowLeft size={16} /> BOOK VERSE</Link><span>NOTES FROM THE READING DESK</span><Link href="/conservatory">THE CONSERVATORY <ArrowRight size={14} /></Link></header>
      <section className="editorial-page-hero"><p className="genre-eyebrow">A LIBRARY OF THOUGHTS & FEELINGS</p><h1>The Reading <em>Room.</em></h1><p>A place for considered reviews, new discoveries, reading lists and the books we cannot stop recommending.</p><span className="editorial-page-flower">❧</span></section>
      <section className="editorial-directory"><div className="genre-section-heading"><div><p className="genre-eyebrow">PICK A SHELF</p><h2>What are we reading?</h2></div><p>Browse by the kind of bookish conversation you are in the mood for.</p></div>
        <div className="editorial-directory-grid">{editorialSections.map((section) => <article className="directory-card" key={section.slug}><div className="directory-card-top"><span>{section.eyebrow}</span><span>{section.number}</span></div><div className="directory-symbol">{section.symbol}</div><h3>{section.title}</h3><p>{section.description}</p><span className="directory-coming">BROWSE THE LIBRARY BELOW</span></article>)}</div>
      </section>
      <section className="published-articles"><div className="genre-section-heading"><div><p className="genre-eyebrow">FRESH FROM THE PAGES</p><h2>Latest writing.</h2></div><p>New notes and recommendations from the Book Verse reading desk.</p></div>
        {articles.length ? <div className="published-article-grid">{articles.map((article) => <article key={article._id}><p className="genre-eyebrow">{article.articleType.replaceAll("-", " ")} · {article.genre}</p><h3><Link href={`/articles/${article.slug}`}>{article.title}</Link></h3><p>{article.excerpt}</p>{article.bookTitle && <span>{article.bookTitle}{article.bookAuthor ? ` · ${article.bookAuthor}` : ""}</span>}<Link className="article-read-link" href={`/articles/${article.slug}`}>Read article <ArrowRight size={14}/></Link></article>)}</div> : <div className="published-empty"><BookOpen size={24}/><h3>{sanityConfigured ? "The shelves are waiting for their first stories." : "The library is being prepared."}</h3><p>{sanityConfigured ? "Published articles will appear here as soon as you add them in the editorial studio." : "The Sanity project connection is not configured yet. Add your project details to the environment variables to activate publishing."}</p></div>}
      </section>
      <section className="editorial-page-note"><BookOpen size={22} /><p>Book Verse articles are managed separately from the Life in Bloom blog, so this library can grow on its own editorial schedule.</p></section>
      <footer className="genre-footer"><Link href="/">← Back to Book Verse</Link><span>AN OFFSHOOT OF LIFE IN BLOOM</span></footer>
    </main>
  );
}
