import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Feather, MessagesSquare, NotebookPen } from "lucide-react";

export const metadata: Metadata = {
  title: "The Conservatory | Book Verse",
  description: "Personal reading diaries, bookish opinions, conversations and stories from between the pages.",
};

const spaces = [
  { icon: NotebookPen, title: "Reading diaries", text: "What is on the nightstand, what has been abandoned, and what is living rent-free in the mind after the final page." },
  { icon: Feather, title: "Personal notes", text: "Bookish essays, reading-life reflections, favourite passages and the stories that connect books to everyday life." },
  { icon: MessagesSquare, title: "Open conversations", text: "Questions, unpopular opinions and thoughtful discussions for readers who enjoy sharing what a story made them think." },
];

export default function ConservatoryPage() {
  return (
    <main className="editorial-page conservatory-page">
      <header className="genre-topbar"><Link href="/" className="genre-back"><ArrowLeft size={16} /> BOOK VERSE</Link><span>A SPACE TO PAUSE</span><Link href="/reading-room">THE READING ROOM <ArrowRight size={14} /></Link></header>
      <section className="conservatory-page-hero"><div className="conservatory-page-art" aria-hidden="true"><span>✿</span><i>❧</i><b>✧</b></div><p className="genre-eyebrow">GROWING STORIES, ONE PAGE AT A TIME</p><h1>Meet me in<br /><em>the Conservatory.</em></h1><p>A softer corner of Book Verse for everything that happens between the covers: the reading life, the tangents, the feelings and the conversations.</p></section>
      <section className="conservatory-spaces"><div className="genre-section-heading"><div><p className="genre-eyebrow">PULL UP A CHAIR</p><h2>Make yourself at home.</h2></div><p>Not every bookish thought needs to fit on a review page. This is room for the rest.</p></div><div className="conservatory-space-grid">{spaces.map(({icon: Icon, title, text}, index) => <article key={title}><span className="space-number">0{index + 1}</span><Icon size={25} strokeWidth={1.3} /><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="conservatory-invitation"><p className="genre-eyebrow">THE CONVERSATION WILL GROW HERE</p><h2>Some stories are better<br />when they are shared.</h2><p>Community discussions and reader comments are planned for a later build stage. For now, this page establishes their home without pretending the conversation tools are live.</p><Link href="/reading-room" className="genre-button">Explore the reading room <ArrowRight size={15} /></Link></section>
      <footer className="genre-footer"><Link href="/">← Back to the library</Link><span>BOOK VERSE · THE CONSERVATORY</span></footer>
    </main>
  );
}
