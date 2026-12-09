import type { APIRoute } from "astro";

const italian = import.meta.glob("../../manual-source/docs/*.md");
const english = import.meta.glob("../../manual-source/docs-en/*.md");
const files = (entries: Record<string, unknown>) =>
  Object.keys(entries).map((path) => path.split("/").at(-1)!.replace(/\.md$/, ".html")).sort();

export const GET: APIRoute = ({ site }) => {
  const chapters = files(italian);
  if (chapters.join("\n") !== files(english).join("\n")) {
    throw new Error("The MOODS guide must have equivalent Italian and English pages.");
  }

  const paths = ["/", "/it/", ...chapters.flatMap((page) => [
    "/manual/" + page,
    "/manual/en/" + page,
  ])];
  const entries = paths.map((path) => "  <url><loc>" + new URL(path, site).href + "</loc></url>");
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n"), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
