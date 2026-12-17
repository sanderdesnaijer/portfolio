"use client";

import type { ImageLoaderProps } from "next/image";

const SANITY_CDN_HOST = "cdn.sanity.io";
const DEFAULT_QUALITY = 75;

/**
 * next/image loader that resizes images on Sanity's image CDN instead of
 * Vercel's Image Optimization (/_next/image). Sanity already transforms
 * images on the fly, so routing them through Vercel only adds billed
 * transformations, cache reads and cache writes.
 *
 * Existing params from urlFor() (crop, fit, rect, ...) are kept. When the
 * source URL fixes both w and h, h is scaled to keep the same aspect ratio.
 */
export default function sanityImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }
  if (url.hostname !== SANITY_CDN_HOST) return src;

  const baseWidth = Number(url.searchParams.get("w"));
  const baseHeight = Number(url.searchParams.get("h"));
  if (baseWidth > 0 && baseHeight > 0) {
    url.searchParams.set(
      "h",
      Math.round((baseHeight * width) / baseWidth).toString()
    );
  }

  url.searchParams.set("w", width.toString());
  url.searchParams.set("q", (quality ?? DEFAULT_QUALITY).toString());
  url.searchParams.set("auto", "format");
  if (!url.searchParams.has("fit")) {
    url.searchParams.set("fit", "max");
  }

  return url.toString();
}
