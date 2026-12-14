import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { editorialSections } from "@/lib/editorial";

export const metadata: Metadata = {
  title: "The Reading Room | Book Verse",
  description: "Book reviews, recommendations, reading lists and reading diaries from Book Verse.",
};

export default function ReadingRoomPage() {
  return (
    <main className="editorial-page reading-room-page">
      <header className="genre-topbar"><Link href="/" className="genre-back"><ArrowLeft size={16} /> BOOK VERSE</Link><span>NOTES FROM THE READING DESK</span><Link href="/conservatory">THE CONSERVATORY <ArrowRight size={14} /></Link></header>
      <section className="editorial-page-hero"><p className="genre-eyebrow">A LIBRARY OF THOUGHTS & FEELINGS</p><h1>The Reading <em>Room.</em></h1><p>A place for considered reviews, new discoveries, reading lists and the books we cannot stop recommending.</p><span className="editorial-page-flower">❧</span></section>
      <section className="editorial-directory"><div className="genre-section-heading"><div><p className="genre-eyebrow">PICK A SHELF</p><h2>What are we reading?</h2></div><p>Browse by the kind of bookish conversation you are in the mood for.</p></div>
        <div className="editorial-directory-grid">{editorialSections.map((section) => <article className="directory-card" key={section.slug}><div className="directory-card-top"><span>{section.eyebrow}</span><span>{section.number}</span></div><div className="directory-symbol">{section.symbol}</div><h3>{section.title}</h3><p>{section.description}</p><span className="directory-coming">COLLECTION COMING SOON</span></article>)}</div>
      </section>
      <section className="editorial-page-note"><BookOpen size={22} /><p>The Reading Room is the editorial home for book-focused content. The collections are structured and ready; published articles will appear once the content system is connected.</p></section>
      <footer className="genre-footer"><Link href="/">← Back to Book Verse</Link><span>AN OFFSHOOT OF LIFE IN BLOOM</span></footer>
    </main>
  );
}
