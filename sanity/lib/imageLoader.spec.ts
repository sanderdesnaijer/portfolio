import sanityImageLoader from "./imageLoader";

const asset =
  "https://cdn.sanity.io/images/abc123/production/hash-1200x800.jpg";

const params = (url: string) => Object.fromEntries(new URL(url).searchParams);

describe("sanityImageLoader", () => {
  it("serves Sanity images straight from the Sanity CDN, not /_next/image", () => {
    const result = sanityImageLoader({ src: asset, width: 640 });
    expect(result.startsWith("https://cdn.sanity.io/images/")).toBe(true);
    expect(result).not.toContain("/_next/image");
    expect(params(result)).toEqual({
      w: "640",
      q: "75",
      auto: "format",
      fit: "max",
    });
  });

  it("uses the requested quality", () => {
    const result = sanityImageLoader({ src: asset, width: 640, quality: 60 });
    expect(params(result).q).toBe("60");
  });

  it("scales h with w to keep the urlFor() aspect ratio", () => {
    const src = `${asset}?w=860&h=440&fit=crop&crop=top`;
    const result = params(sanityImageLoader({ src, width: 430 }));
    expect(result).toMatchObject({
      w: "430",
      h: "220",
      fit: "crop",
      crop: "top",
    });
  });

  it("leaves non-Sanity and data URIs untouched", () => {
    const dataUri = "data:image/svg+xml;base64,PHN2Zy8+";
    expect(sanityImageLoader({ src: dataUri, width: 24 })).toBe(dataUri);
    expect(sanityImageLoader({ src: "/icons/x.png", width: 24 })).toBe(
      "/icons/x.png"
    );
  });
});
