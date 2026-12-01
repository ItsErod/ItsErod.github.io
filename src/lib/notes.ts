import { getCollection, type CollectionEntry } from "astro:content";

export async function getNotes(): Promise<CollectionEntry<"notes">[]> {
  const notes = await getCollection("notes");
  return notes.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}
