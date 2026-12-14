"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, BookOpen, Feather, Flower2, Menu, Search, Sparkles, X } from "lucide-react";

const worlds = [
  {
    id: "romance",
    number: "01",
    name: "Romance",
    title: "The Romance Garden",
    line: "For the hopeless romantics and the beautifully heartbroken.",
    detail: "Slow burns, second chances, stolen glances and the kind of love that stays with you.",
    flower: "✿",
    className: "romance",
    count: "LOVE, IN ALL ITS FORMS",
  },
  {
    id: "mystery",
    number: "02",
    name: "Mystery",
    title: "The Secret Garden",
    line: "Every answer opens another door.",
    detail: "Whodunits, hidden histories, clever twists and stories that keep you guessing.",
    flower: "❋",
    className: "mystery",
    count: "FOLLOW THE CLUES",
  },
  {
    id: "psyche",
    number: "03",
    name: "Psyche",
    title: "The Psyche Garden",
    line: "Trust no one. Not even the narrator.",
    detail: "Unreliable minds, blurred realities, quiet dread and twists that rearrange everything.",
    flower: "✳",
    className: "psyche",
    count: "INSIDE THE MIND",
  },
  {
    id: "fear",
    number: "04",
    name: "Fear",
    title: "The Garden After Dark",
    line: "Some stories are better left unopened.",
    detail: "Gothic tales, supernatural shadows and the delicious unease of the unknown.",
    flower: "✺",
    className: "fear",
    count: "ENTER IF YOU DARE",
  },
];

const features = [
  { type: "THE READING ROOM", title: "Reviews, without the spoilers.", copy: "Honest thoughts, favourite moments and the books that made me feel something.", tag: "BOOK REVIEWS", mark: "01" },
  { type: "YOUR NEXT OBSESSION", title: "A recommendation for every mood.", copy: "Find your next page-turner by genre, trope, mood or the feeling you're chasing.", tag: "BOOKISH FINDS", mark: "02" },
  { type: "BETWEEN THE PAGES", title: "A little more than what I'm reading.", copy: "Reading diaries, book dumps, unpopular opinions and stories from a life among books.", tag: "THE CONSERVATORY", mark: "03" },
];

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [activeWorld, setActiveWorld] = useState("romance");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const selected = worlds.find((world) => world.id === activeWorld) ?? worlds[0];

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Book Verse home">
          <span className="wordmark-flower">✿</span>
          <span>BOOK <i>VERSE</i></span>
        </a>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          <a href="#worlds" onClick={() => setMenuOpen(false)}>The worlds</a>
          <a href="#reading-room" onClick={() => setMenuOpen(false)}>Reading room</a>
          <a href="#conservatory" onClick={() => setMenuOpen(false)}>The conservatory</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search size={18} /></button>
          <button className="menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <a className="header-cta" href="#worlds">Explore the verse <ArrowRight size={15} /></a>
        </div>
      </header>

      {searchOpen && <div className="search-panel"><Search size={18} /><input autoFocus placeholder="Find a book, trope, review or mood…" /><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button><span>Search is coming with the library catalogue.</span></div>}

      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> A LITTLE WORLD FOR THE LOVE OF BOOKS <span /></p>
          <h1>Somewhere<br />between <em>the</em><br /><span>pages.</span></h1>
          <p className="hero-intro">A literary world where every genre has a garden, every book has a story, and there's always another world waiting to be discovered.</p>
          <button className="enter-button" onClick={() => { setEntered(true); document.getElementById("worlds")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span className="enter-icon"><BookOpen size={20} /></span>
            <span><b>Step inside</b><small>YOUR NEXT CHAPTER STARTS HERE</small></span>
            <ArrowRight size={18} />
          </button>
          <div className="hero-footnote"><span className="tiny-star">✳</span> READ WIDELY. FEEL EVERYTHING. <span className="hero-line" /></div>
        </div>
        <div className="hero-art" aria-label="Illustration of an ornate floral library doorway">
          <div className="sun-disc" />
          <div className="arch-shadow" />
          <div className="library-arch">
            <div className="arch-inner">
              <div className="library-glow" />
              <div className="door-panels"><div /><div /></div>
              <div className="door-knob" />
              <div className="door-plaque">THE FLORAL LIBRARY</div>
            </div>
          </div>
          <div className="vine vine-left">✿<i>❧</i>✿<i>❧</i>✿</div>
          <div className="vine vine-right">✿<i>❧</i>✿<i>❧</i>✿</div>
          <span className="floating-petal petal-one">✿</span><span className="floating-petal petal-two">✧</span><span className="floating-petal petal-three">❀</span>
          <div className="art-caption"><span>FIG. 01</span><span>THE BEGINNING OF EVERYWHERE</span></div>
        </div>
        <div className="hero-bottom"><span>VOL. I — THE BEGINNING</span><span>SCROLL TO WANDER <ArrowDown size={13} /></span><span>EST. IN A LOVE OF STORIES</span></div>
      </section>

      <section className="threshold-section" id="worlds">
        <div className="section-heading">
          <p className="eyebrow dark"><span /> BEYOND THE LIBRARY DOOR <span /></p>
          <h2>Four gardens.<br /><em>Infinite</em> stories.</h2>
          <p className="section-intro">Choose a path and let your current reading mood lead the way. Each garden holds a different kind of feeling.</p>
        </div>
        <div className="meadow-layout">
          <div className="meadow-art">
            <div className="meadow-sun" />
            <div className="meadow-hill hill-back" /><div className="meadow-hill hill-front" />
            <div className="meadow-path" />
            {worlds.map((world, index) => (
              <button key={world.id} className={`flower-stop stop-${index + 1} ${activeWorld === world.id ? "selected" : ""} ${world.className}`} onClick={() => setActiveWorld(world.id)} aria-label={`Explore ${world.name}`}>
                <span className="flower-symbol">{world.flower}</span><span className="flower-label">{world.name}</span>
              </button>
            ))}
            <span className="meadow-note note-one">take the scenic route</span>
            <span className="meadow-note note-two">there is magic in the margins</span>
          </div>
          <div className={`world-card ${selected.className}`}>
            <div className="world-card-top"><span>THE GENRE MULTIVERSE</span><span>{selected.number} / 04</span></div>
            <div className="world-flower-large">{selected.flower}</div>
            <p className="world-kicker">{selected.count}</p>
            <h3>{selected.title}</h3>
            <p className="world-line">{selected.line}</p>
            <p className="world-detail">{selected.detail}</p>
            <a href={`/worlds/${selected.id}`} className="text-link">Wander into {selected.name.toLowerCase()} <ArrowRight size={16} /></a>
            <div className="world-card-bottom"><span>SELECT A FLOWER TO EXPLORE</span><span>✳</span></div>
          </div>
        </div>
        <div className="worlds-mobile-list">{worlds.map((world) => <button key={world.id} onClick={() => setActiveWorld(world.id)} className={activeWorld === world.id ? "active" : ""}><span>{world.flower}</span>{world.name}<ArrowRight size={15} /></button>)}</div>
      </section>

      <section className="editorial-section" id="reading-room">
        <div className="editorial-heading">
          <div><p className="eyebrow dark"><span /> NOTES FROM THE READING DESK <span /></p><h2>More than just<br /><em>the last page.</em></h2></div>
          <p>For the books we love, the ones we can't stop talking about, and everything that happens in between.</p>
        </div>
        <div className="editorial-grid">
          {features.map((feature) => <article className="editorial-card" key={feature.mark}><div className="editorial-card-top"><span>{feature.type}</span><span>{feature.mark}</span></div><div className="editorial-illustration"><span>{feature.mark === "01" ? "❧" : feature.mark === "02" ? "✿" : "✧"}</span><i>{feature.mark === "01" ? "THE REVIEW" : feature.mark === "02" ? "THE BOOK LIST" : "THE READING DIARY"}</i></div><p className="card-tag">{feature.tag}</p><h3>{feature.title}</h3><p className="card-copy">{feature.copy}</p><a href="#conservatory">Explore <ArrowRight size={15} /></a></article>)}
        </div>
      </section>

      <section className="conservatory-section" id="conservatory">
        <div className="conservatory-copy"><p className="eyebrow"><span /> A SPACE TO PAUSE <span /></p><h2>Meet me in<br /><em>the conservatory.</em></h2><p>A shared space for reading diaries, bookish ramblings, unexpected favourites, and conversations that don't fit neatly into one genre.</p><a className="light-link" href="#about">A little about this place <ArrowRight size={16} /></a></div>
        <div className="conservatory-art"><div className="glasshouse"><div className="glasshouse-roof" /><div className="glasshouse-frame"><div className="glass-panel" /><div className="glass-panel" /><div className="glass-panel" /></div><div className="glasshouse-base" /></div><span className="conservatory-flower f-one">✿</span><span className="conservatory-flower f-two">❀</span><span className="conservatory-flower f-three">✳</span><span className="conservatory-caption">GROWING STORIES, ONE PAGE AT A TIME</span></div>
      </section>

      <section className="closing-section" id="about"><span className="closing-flower">✿</span><p className="eyebrow dark">A NOTE BEFORE YOU GO</p><h2>There is always<br />room for <em>one more book.</em></h2><p>Make yourself at home. Stay for a chapter or lose an entire afternoon.</p><a href="#top" className="closing-link">BACK TO THE BEGINNING <ArrowDown size={14} /></a></section>

      <footer className="site-footer"><a className="wordmark footer-mark" href="#top"><span className="wordmark-flower">✿</span><span>BOOK <i>VERSE</i></span></a><span>A WORLD BETWEEN THE PAGES.</span><span>AN OFFSHOOT OF <a href="https://lifeinbloom.com">LIFE IN BLOOM</a></span><span>© 2026 BOOK VERSE</span></footer>
      <AnimatePresence>{entered && <motion.div className="entry-toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} onAnimationComplete={() => window.setTimeout(() => setEntered(false), 1800)}><Sparkles size={15} /> The gardens are open. Choose your flower.</motion.div>}</AnimatePresence>
    </main>
  );
}
