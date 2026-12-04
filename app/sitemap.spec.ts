import * as sitemap from "./sitemap";
import * as feed from "./feed.xml/route";

/**
 * The Sanity webhook calls revalidatePath("/sitemap.xml") and
 * revalidatePath("/feed.xml"). On Vercel that only works for ISR routes: a
 * metadata route or route handler without a revalidate value is published as
 * a static file and keeps its build-time copy until the next deploy. That is
 * how the sitemap silently stopped picking up newly published posts.
 */
describe.each([
  ["sitemap.xml", sitemap],
  ["feed.xml", feed],
])("%s", (_name, route) => {
  it("is an ISR route, so the webhook can refresh it", () => {
    expect(typeof route.revalidate).toBe("number");
    expect(route.revalidate).toBeGreaterThan(0);
  });
});
