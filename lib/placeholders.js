// Temporary lorem ipsum until editors write the real content: queries run a
// second time, locally (groq-js, no API request), against the placeholder
// documents in lib/placeholderContent.js, and fillBlanks() uses that result
// wherever Sanity returned nothing. Server-only - imported by lib/sanity*.js.
import { parse, evaluate } from "groq-js";
import { placeholderDataset } from "./placeholderContent";

export async function runLocalQuery(query, params = {}, dataset = placeholderDataset) {
  const result = await evaluate(parse(query, { params }), { dataset, params });
  return result.get();
}

const isBlank = (v) => v == null || v === "" || (Array.isArray(v) && v.length === 0);
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

// Field by field: a blank live value takes the placeholder, objects are filled
// recursively, and a non-empty array (sections, articles, cards...) is kept
// whole - real items are never mixed with lorem ones.
export function fillBlanks(live, placeholder) {
  if (isBlank(live)) return placeholder ?? live;
  if (!isObject(live) || !isObject(placeholder)) return live;
  const keys = new Set([...Object.keys(placeholder), ...Object.keys(live)]);
  return Object.fromEntries([...keys].map((key) => [key, fillBlanks(live[key], placeholder[key])]));
}
