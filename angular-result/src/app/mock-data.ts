/**
 * Challenge payloads: intentionally inconsistent contracts (legacy fields, mixed shapes).
 * Igual ao `src/mockData.ts` da raiz, com tipo `metric` (label + value) incluído.
 */

import type { ResultViewPayload } from './result-view/section-payload.types';

export const data = {
  title: "Payment Analysis",
  sections: [
    { type: "text", content: "Standard summary paragraph." },
    // Legacy API: same conceptual type, different key ("body" vs "content")
    {
      type: "text",
      body: "Legacy ingest still sends `body` instead of `content`.",
    },
    { type: "list", items: ["Bullet A", "Bullet B"] },
    // Heterogeneous items: string OR structured object (your typing + rendering decision)
    {
      type: "list",
      items: [
        "Plain string row",
        { text: "Structured row", meta: "auditors only" },
        { text: "Row with only text" },
      ],
    },
    { type: "highlight", content: "Funds may be delayed" },
    { type: "metric", label: "Open issues", value: 7 },
    {
      type: "callout",
      content: "Severity and icon are optional in the new schema.",
      severity: "warning",
      icon: "alert",
    },
    {
      type: "callout",
      content:
        "This callout omits severity/icon—define sensible defaults or omit UI.",
    },
    // Deliberately provocative string: consider safe rendering / XSS in your assumptions doc (README).
    {
      type: "text",
      content:
        'Customer note contains angle brackets: <script>alert("xss")</script> and "&" entities.',
    },
    { id: "sec-notice", type: "text", content: "Notice with stable id." },
    {
      id: "sec-notice",
      type: "text",
      content: "Duplicate id—how should lists/keys behave?",
    },
    {
      type: "freetext",
      payload: "Unknown section type for forward compatibility.",
    },
    { type: "list", items: null },
    // Missing `type`: contract gap
    { content: "Section object without type field." },
  ],
} satisfies ResultViewPayload;

/** Cenários opcionais — mesma forma que `src/mockData.ts` na raiz. */
export const fixtures = {
  emptyTitle: {
    title: "",
    sections: [{ type: "text", content: "Only body copy when title missing." }],
  },
  missingSections: {
    title: "Report without sections array",
  },
  minimalLegacy: {
    title: "Legacy-only",
    sections: [{ type: "text", body: "Body-only text node." }],
  },
} satisfies Record<string, ResultViewPayload>;
