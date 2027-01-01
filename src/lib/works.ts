import type { CollectionEntry } from "astro:content";

type Work = CollectionEntry<"works">;
type WorkLink = { label: string; href: string };

const isRepo = (url: string) => url.startsWith("https://github.com/");

export function workLink({ data }: Work) {
  return data.writeup
    ? { href: data.writeup, external: false }
    : { href: data.href, external: true };
}

export function projectLinks({ data }: Work): WorkLink[] {
  const live = isRepo(data.href) ? undefined : data.href;
  const source = data.repo ?? (isRepo(data.href) ? data.href : undefined);
  return [
    live && { label: "live", href: live },
    source && { label: "source", href: source },
  ].filter((link): link is WorkLink => Boolean(link));
}
