# CartSave — Abandoned Cart Discount Widget

A self-contained, embeddable widget that helps recover hesitant shoppers by offering a timed discount in exchange for their contact info — a common pattern used across real e-commerce sites.

![CartSave demo](images/demo-screenshot.png)

## The Problem

E-commerce sites lose sales when users browse, hesitate, and leave without checking out. A well-timed, non-intrusive prompt offering a small discount can recover some of those lost conversions.

## What It Does

- Waits until the user has spent some time on the page before showing an offer — not an instant, jarring popup
- Captures the shopper's name and email through a simple form
- Simulates a realistic "processing" experience with staged status updates, similar to what a real API call would feel like
- Confirms the discount code once "processing" completes, and only then allows the modal to be dismissed
- Includes an honest "No thanks" option that respects the user's choice, with no dark patterns

## Tech Stack

Vanilla HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies. Everything runs directly in the browser.

## Running It Locally

Clone the repo and open `index.html` directly in a browser — no build step required.

```bash
git clone https://github.com/MohamedabdulkadirA/CartSave.git
cd CartSave
open index.html
```

## Accessibility

- Modal is marked up with `role="dialog"`, `aria-modal`, and `aria-labelledby` so screen readers correctly announce it as an interruption
- Close button includes a descriptive `aria-label`, since its visible label ("X") isn't meaningful on its own
- Semantic HTML, proper `lang` attribute, and page `<title>` included

## Possible Improvements

- Add a countdown timer showing when the discount expires, using `setInterval`
- Add a semi-transparent backdrop overlay behind the modal
- Add keyboard support (Escape to close, focus trapping while open)

---

Built as a self-directed practice project to apply HTML/CSS/JS fundamentals in an original, real-world context.
