import type { APIRoute } from "astro";
import { review, url } from "../data/site";
export const GET: APIRoute = ({ site }) =>
  new Response(
    review
      ? "User-agent: *\nDisallow: /\n"
      : `User-agent: *\nAllow: /\nDisallow: ${url("media-status/")}\nSitemap: ${new URL(url("sitemap.xml"), site).href}\n`,
    { headers: { "Content-Type": "text/plain" } },
  );
