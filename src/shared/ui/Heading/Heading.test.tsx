import { renderToStaticMarkup } from "react-dom/server";

import { expect, it } from "vitest";

import { Heading } from "./Heading";

it("defaults to h1", () => {
  expect(renderToStaticMarkup(<Heading>Game</Heading>)).toMatch(/^<h1\b/);
});

it.each(["h1", "h2", "h3", "h4", "h5"] as const)(
  "renders %s with custom classes and accessible attributes",
  (tag) => {
    const html = renderToStaticMarkup(
      <Heading as={tag} className="result" aria-live="polite">
        Draw
      </Heading>,
    );

    expect(html).toMatch(new RegExp(`^<${tag}\\b`));
    expect(html).toContain("result");
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain(`>Draw</${tag}>`);
  },
);
