import test from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import HomePage from "../../app/(public)/page";

test("renders the OD Pakistan storefront and interactive menu entry point", () => {
  const markup = renderToStaticMarkup(<HomePage />);
  assert.match(markup, /A little sweet/);
  assert.match(markup, /Freshly baked donuts/);
  assert.match(markup, /Explore the menu/);
  assert.match(markup, /OD Pakistan/);
});
