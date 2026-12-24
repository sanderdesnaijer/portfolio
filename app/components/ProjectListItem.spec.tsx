import { render, screen } from "@testing-library/react";
import { ProjectListItem } from "./ProjectListItem";

describe("app/components/ProjectListItem", () => {
  const props = {
    href: "/projects/example",
    title: "Example project",
    date: "2025-01-01",
    imageURL:
      "https://cdn.sanity.io/images/abc/production/example-1200x630.webp",
    imageALT: "Example image",
  };

  it("links the title to the item", () => {
    render(
      <ol>
        <ProjectListItem {...props} />
      </ol>
    );

    expect(screen.getByRole("link", { name: props.title })).toHaveAttribute(
      "href",
      props.href
    );
  });

  // Every candidate URL in a srcset is repeated in the prerendered HTML of
  // each list and tag page, and Vercel bills ISR reads per 8 KB. The thumbnail
  // is at most 350px wide, so it needs the 1x and 2x candidates only.
  it("keeps the thumbnail srcset to the 1x and 2x candidates", () => {
    render(
      <ol>
        <ProjectListItem {...props} />
      </ol>
    );

    const image = screen.getByAltText(props.imageALT);
    const candidates = image.getAttribute("srcset")?.split(", ") ?? [];

    expect(image).not.toHaveAttribute("sizes");
    expect(candidates).toHaveLength(2);
    expect(candidates[0]).toMatch(/ 1x$/);
    expect(candidates[1]).toMatch(/ 2x$/);
  });
});
