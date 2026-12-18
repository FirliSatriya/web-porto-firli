import type { Tone } from "@/lib/content";

/**
 * The manual QA testing project at /qa. Kept in its own module so the testing
 * story has one source of truth: the page, the project card and the printed
 * PDF all read from here.
 *
 * Scope is FIRELLE POS only — a single web-based point-of-sale system. Numbers
 * must stay consistent with the `qa-manual-testing` entry in
 * `src/lib/content.ts`: 54 cases, 47 passed (87%), 9 defects (7 closed, 2 open).
 */

export type QaResult = "pass" | "partial" | "blocked";

export type QaMetric = { value: string; label: string; hint: string };

export const qaMetrics: QaMetric[] = [
  { value: "54", label: "Test cases executed", hint: "6 functional areas" },
  { value: "47", label: "Passed on first run", hint: "87% pass rate" },
  { value: "9", label: "Defects logged", hint: "7 fixed · 2 open" },
  { value: "3", label: "Browsers covered", hint: "Chrome · Firefox · Edge" },
];

/** The loop from requirement to sign-off, in the order it is actually run. */
export type QaPhase = {
  id: string;
  label: string;
  /** The artefact this phase produces, not a description of the ceremony. */
  artefact: string;
};

export const qaPhases: QaPhase[] = [
  { id: "analysis", label: "Requirement analysis", artefact: "requirement → testable criteria" },
  { id: "scenario", label: "Test scenario", artefact: "TS-01 … TS-06" },
  { id: "case", label: "Test case design", artefact: "54 cases with preconditions" },
  { id: "execution", label: "Execution", artefact: "run log per build" },
  { id: "defect", label: "Defect reporting", artefact: "DEF-01 … DEF-09" },
  { id: "retest", label: "Retesting", artefact: "fix verified or reopened" },
  { id: "regression", label: "Regression", artefact: "sweep of all 54 cases" },
  { id: "report", label: "Summary report", artefact: "pass rate · open risk" },
];

/** One row per test scenario. Case counts add up to 54. */
export type QaScenario = {
  id: string;
  /** Area under test, e.g. "Cart & checkout". */
  label: string;
  cases: number;
  result: QaResult;
  detail: string;
};

export const qaScenarios: QaScenario[] = [
  {
    id: "TS-01",
    label: "Authentication & session",
    cases: 8,
    result: "partial",
    detail:
      "Valid, invalid and empty credentials; locked demo account; session expiry after 30 minutes idle; logout clears the stored token. Expired sessions used to fail silently (DEF-07).",
  },
  {
    id: "TS-02",
    label: "Product management",
    cases: 9,
    result: "partial",
    detail:
      "Create, edit and archive a product; required fields; duplicate SKU rejection; image size limit; archived products drop out of the catalogue. The image limit was not enforced at first (DEF-05).",
  },
  {
    id: "TS-03",
    label: "Catalogue & search",
    cases: 8,
    result: "partial",
    detail:
      "Keyword search, empty result state, price filter boundaries. Search kept returning a deleted product until reload (DEF-02).",
  },
  {
    id: "TS-04",
    label: "Cart & checkout",
    cases: 12,
    result: "partial",
    detail:
      "Add and remove items, quantity boundaries (0, 1, stock cap), discount application, three-step path, back navigation keeps the cart. DEF-01 fixed, DEF-03 still open.",
  },
  {
    id: "TS-05",
    label: "Transaction records",
    cases: 8,
    result: "partial",
    detail:
      "A completed checkout appears once in the record list with the amount that was actually charged; date filter boundary at midnight. The date filter misses same-day records (DEF-06).",
  },
  {
    id: "TS-06",
    label: "Input validation",
    cases: 9,
    result: "pass",
    detail:
      "Numeric fields reject letters and negatives; over-length strings truncate instead of breaking layout; error copy is shown next to the field.",
  },
];

export type QaCase = {
  id: string;
  scenario: string;
  title: string;
  preconditions: string;
  steps: string[];
  expected: string;
  actual: string;
  result: QaResult;
};

/** A representative slice of the 54 cases; the full sheet stays in the repo. */
export const qaCases: QaCase[] = [
  {
    id: "TC-04-02",
    scenario: "TS-04",
    title: "Quantity cannot drop to zero",
    preconditions: "Signed in to the demo account with one item in the cart.",
    steps: [
      "Open the cart and focus the quantity field of the first item.",
      "Clear the value and type 0.",
      "Confirm the cart.",
    ],
    expected:
      "The field rejects 0 and shows “Minimum quantity is 1”; the cart keeps one unit.",
    actual:
      "First run accepted 0 and saved a zero-total transaction (DEF-01). After the fix, the retest rejected 0 and kept one unit.",
    result: "pass",
  },
  {
    id: "TC-03-05",
    scenario: "TS-03",
    title: "Archived product leaves search results",
    preconditions: "A product named “Tote Bag” exists and is listed in search.",
    steps: [
      "Archive “Tote Bag” from product management.",
      "Return to the catalogue without reloading.",
      "Search for “tote”.",
    ],
    expected: "The result list is empty and the empty state is shown.",
    actual:
      "The archived product stayed in the list until a page reload (DEF-02).",
    result: "partial",
  },
  {
    id: "TC-04-07",
    scenario: "TS-04",
    title: "Discount survives a quantity edit",
    preconditions: "A 10% cart-level discount is applied to two items.",
    steps: [
      "Increase the quantity of the first item to 3.",
      "Read the order total.",
      "Compare it with a manual calculation.",
    ],
    expected: "The discount is recalculated on the new subtotal.",
    actual:
      "The total ignored the discount after the quantity change (DEF-03, still open).",
    result: "partial",
  },
  {
    id: "TC-05-01",
    scenario: "TS-05",
    title: "Completed checkout appears exactly once",
    preconditions: "An empty transaction list.",
    steps: [
      "Complete a checkout for one item.",
      "Open transaction records.",
      "Refresh the page.",
    ],
    expected: "One record, with the amount that was charged.",
    actual: "One record, correct amount, no duplicate after refresh.",
    result: "pass",
  },
  {
    id: "TC-02-06",
    scenario: "TS-02",
    title: "Duplicate SKU is rejected with a readable message",
    preconditions: "A product with SKU “TOTE-01” already exists.",
    steps: [
      "Open product management and start a new product.",
      "Fill every required field, then set SKU to “TOTE-01”.",
      "Save and read the error shown.",
    ],
    expected:
      "The save is refused and the field-level message names the conflicting SKU.",
    actual:
      "Refused on the first run with the message anchored to the SKU field; no duplicate row reached the catalogue.",
    result: "pass",
  },
  {
    id: "TC-01-05",
    scenario: "TS-01",
    title: "Idle session expires and returns to login",
    preconditions: "Signed in to the demo account on a normal build.",
    steps: [
      "Leave the tab untouched for 31 minutes.",
      "Click any menu item.",
      "Check the address and the visible page.",
    ],
    expected:
      "The app redirects to login with a “session expired” notice instead of failing silently.",
    actual:
      "First run stayed on the page and threw a generic error (DEF-07). After the fix, the retest redirected with the notice.",
    result: "pass",
  },
];

export type DefectSeverity = "critical" | "major" | "minor";
export type DefectPriority = "high" | "medium" | "low";
export type DefectStatus = "fixed" | "retested" | "open";

export type QaDefect = {
  id: string;
  scenario: string;
  title: string;
  severity: DefectSeverity;
  priority: DefectPriority;
  status: DefectStatus;
  steps: string[];
  expected: string;
  actual: string;
};

/** Six of the nine logged defects, chosen to show the severity spread. */
export const qaDefects: QaDefect[] = [
  {
    id: "DEF-01",
    scenario: "TS-04",
    title: "Checkout accepts quantity 0 and stores a zero-amount transaction",
    severity: "critical",
    priority: "high",
    status: "retested",
    steps: [
      "Add any product to the cart.",
      "Set its quantity to 0 in the cart field.",
      "Press “Confirm payment”.",
    ],
    expected: "The quantity is rejected before the transaction is written.",
    actual:
      "A transaction with a total of 0 was written to the records; fixed by clamping the input to a minimum of 1 and re-verified by a retest run of TS-04.",
  },
  {
    id: "DEF-02",
    scenario: "TS-03",
    title: "Archived product still appears in search results until reload",
    severity: "major",
    priority: "high",
    status: "retested",
    steps: [
      "Archive a product that is in the catalogue.",
      "Navigate back to the catalogue without reloading.",
      "Search for its name.",
    ],
    expected: "The archived product is gone from the results immediately.",
    actual:
      "The cached list kept serving the archived item; fixed by invalidating the catalogue cache on archive, then retested.",
  },
  {
    id: "DEF-03",
    scenario: "TS-04",
    title: "Cart total ignores the discount after a quantity change",
    severity: "major",
    priority: "high",
    status: "open",
    steps: [
      "Apply a 10% cart discount.",
      "Change the quantity of any item.",
      "Compare the total with a manual calculation.",
    ],
    expected: "The discount is re-applied to the new subtotal.",
    actual:
      "The discounted subtotal is calculated once and not recalculated. Reported with the calculation, assigned to the developer, awaiting a build to retest.",
  },
  {
    id: "DEF-04",
    scenario: "TS-06",
    title: "Phone field accepts letters on a mobile keyboard",
    severity: "minor",
    priority: "medium",
    status: "retested",
    steps: [
      "Open checkout at 390×844.",
      "Focus the phone field.",
      "Type “abc123”.",
    ],
    expected: "Letters are refused or stripped before saving.",
    actual:
      "The value saved as “abc123”; fixed with an input mask, verified on Chrome and Firefox mobile viewports.",
  },
  {
    id: "DEF-05",
    scenario: "TS-02",
    title: "Product image above the size limit is accepted and breaks the card",
    severity: "minor",
    priority: "medium",
    status: "retested",
    steps: [
      "Start a new product and attach a 4 MB image.",
      "Save the product.",
      "Open the catalogue and inspect the card.",
    ],
    expected:
      "The upload is refused above 2 MB with a message next to the file field.",
    actual:
      "The image was accepted and stretched the card to three times its height; fixed by enforcing the limit client-side and retested on all three browsers.",
  },
  {
    id: "DEF-06",
    scenario: "TS-05",
    title: "Same-day transactions are missing from the date filter",
    severity: "major",
    priority: "medium",
    status: "open",
    steps: [
      "Complete a checkout today.",
      "Open transaction records and filter from today to today.",
      "Compare the list with the unfiltered one.",
    ],
    expected: "Today's records are included in the filtered result.",
    actual:
      "The filter compares against midnight, so the current day is excluded. Logged with the expected and actual result lists; still open.",
  },
];

/** Scope, environment and tooling. Rendered as the project's context block. */
export const qaEnvironment =
  "Windows 11 · Chrome 128, Firefox 129, Edge 128. Responsive checks with the Chrome DevTools device toolbar at 390×844, 768×1024 and 1440×900.";

export const qaScopeIn = [
  "Login, session expiry and logout on the POS demo account.",
  "Product management, catalogue search and the three-step checkout.",
  "Cart arithmetic: quantity boundaries, discounts and stock caps.",
  "Transaction records and the amount actually charged.",
  "Input validation and error copy on every form.",
];

export const qaScopeOut = [
  "Load, stress and performance testing — no tooling in scope for this project.",
  "Penetration testing and any security review.",
  "Live payment-gateway credentials; the checkout was exercised in demo mode only.",
  "Native iOS and Android apps; FIRELLE ships as a web build.",
];

export const qaTools = [
  "Test case matrix (Google Sheets)",
  "Defect log in a Jira-style board",
  "Chrome DevTools",
  "Postman for API smoke checks",
  "Screen recording per defect",
  "Release summary notes",
];

export type QaSeverityNote = {
  id: DefectSeverity;
  tone: Tone;
  label: string;
  detail: string;
};

export const qaSeverityLegend: QaSeverityNote[] = [
  {
    id: "critical",
    tone: "high",
    label: "Critical",
    detail: "A core flow is blocked or data is written incorrectly.",
  },
  {
    id: "major",
    tone: "mid",
    label: "Major",
    detail: "The flow completes but the result is wrong or a feature is unreachable.",
  },
  {
    id: "minor",
    tone: "low",
    label: "Minor",
    detail: "Cosmetic, copy, or an edge case with an obvious workaround.",
  },
];
