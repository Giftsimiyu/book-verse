export type Genre = {
  slug: string; name: string; title: string; subtitle: string; description: string;
  flower: string; mood: string; palette: string; shelves: string[]; note: string;
};

export const genres: Genre[] = [
  { slug: "romance", name: "Romance", title: "The Romance Garden", subtitle: "For the hopeless romantics and the beautifully heartbroken.", description: "Stories of longing, tenderness, chemistry and the many ways love can change a life. From slow burns and second chances to complicated feelings and happily-ever-afters.", flower: "✿", mood: "LOVE, IN ALL ITS FORMS", palette: "romance", shelves: ["Slow burns", "Second chances", "Friends to lovers", "Historical romance"], note: "Come for the butterflies. Stay for the feelings that linger long after the final page." },
  { slug: "mystery", name: "Mystery", title: "The Secret Garden", subtitle: "Every answer opens another door.", description: "A place for hidden histories, locked-room puzzles, tangled motives and carefully planted clues. Follow the details, question every character and see where the trail leads.", flower: "❋", mood: "FOLLOW THE CLUES", palette: "mystery", shelves: ["Whodunits", "Locked-room mysteries", "Detective fiction", "Domestic suspense"], note: "Look closer. The smallest detail may be the one that changes everything." },
  { slug: "psyche", name: "Psyche", title: "The Psyche Garden", subtitle: "Trust no one. Not even the narrator.", description: "Psychological thrillers that unsettle, misdirect and get under your skin. Explore unreliable perspectives, fractured memories, dangerous obsessions and twists that make you rethink everything.", flower: "✳", mood: "INSIDE THE MIND", palette: "psyche", shelves: ["Unreliable narrators", "Domestic thrillers", "Mind games", "Dark secrets"], note: "Some of the most unsettling places are not haunted houses, but human minds." },
  { slug: "fear", name: "Fear", title: "The Garden After Dark", subtitle: "Some stories are better left unopened.", description: "For gothic atmospheres, supernatural shadows, unsettling folklore and the delicious dread of not knowing what is waiting in the dark.", flower: "✺", mood: "ENTER IF YOU DARE", palette: "fear", shelves: ["Gothic horror", "Haunted places", "Folk horror", "Psychological horror"], note: "Leave the light on. You may want it when you reach the last chapter." },
];

export function getGenre(slug: string) {
  return genres.find((genre) => genre.slug === slug);
}
