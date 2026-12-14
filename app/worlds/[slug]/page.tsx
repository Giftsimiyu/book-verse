import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Flower2 } from "lucide-react";
import { getGenre, genres } from "@/lib/genres";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return genres.map((genre) => ({ slug: genre.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const genre = getGenre(slug);
  if (!genre) return { title: "Garden not found | Book Verse" };
  return { title: `${genre.name} | Book Verse`, description: genre.description };
}

export default async function GenrePage({ params }: Props) {
  const { slug } = await params;
  const genre = getGenre(slug);
  if (!genre) notFound();

  return (
    <main className={`genre-page genre-${genre.palette}`}>
      <header className="genre-topbar">
        <Link href="/" className="genre-back"><ArrowLeft size={16} /> BOOK VERSE</Link>
        <span>THE GENRE MULTIVERSE</span>
        <Link href="/reading-room">THE READING ROOM <ArrowRight size={14} /></Link>
      </header>
      <section className="genre-hero">
        <div className="genre-orbit" aria-hidden="true"><span>{genre.flower}</span><i>✧</i><b>✿</b></div>
        <p className="genre-eyebrow">{genre.mood} <span>— {genre.name.toUpperCase()}</span></p>
        <h1>{genre.title}</h1>
        <p className="genre-subtitle">{genre.subtitle}</p>
        <p className="genre-description">{genre.description}</p>
        <div className="genre-stamp"><Flower2 size={17} /><span>A WORLD OF ITS OWN</span></div>
      </section>
      <section className="genre-shelves">
        <div className="genre-section-heading"><div><p className="genre-eyebrow">FOLLOW YOUR CURIOSITY</p><h2>Explore the shelves.</h2></div><p>Choose a thread to follow. These are the themes and tropes that shape this corner of the verse.</p></div>
        <div className="genre-tag-list">{genre.shelves.map((shelf, index) => <span key={shelf}><i>0{index + 1}</i>{shelf}<ArrowRight size={14} /></span>)}</div>
      </section>
      <section className="genre-feature">
        <div className="genre-feature-mark">{genre.flower}</div>
        <div><p className="genre-eyebrow">A NOTE FROM THIS GARDEN</p><h2>{genre.note}</h2><p>New reviews, reading lists and recommendations will appear here as the library grows.</p></div>
      </section>
      <section className="genre-empty">
        <BookOpen size={24} />
        <p className="genre-eyebrow">THE SHELVES ARE BEING FILLED</p>
        <h2>Good stories take time.</h2>
        <p>This garden is ready for its first collection. Book Verse articles will be added here once the editorial library is connected.</p>
        <Link href="/reading-room" className="genre-button">Visit the reading room <ArrowRight size={15} /></Link>
      </section>
      <footer className="genre-footer"><Link href="/">← Return to the library</Link><span>BOOK VERSE · READ WIDELY. FEEL EVERYTHING.</span></footer>
    </main>
  );
}
