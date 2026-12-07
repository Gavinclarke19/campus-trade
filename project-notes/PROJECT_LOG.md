# CampusTrade: Project Log and Reflection

## Original idea

CampusTrade began as a BSAD 281 AI to Startup term-project concept: a student marketplace for StFX University in Antigonish, Nova Scotia. The idea is to make it easier for students to find affordable, nearby second-hand goods and to pass useful things on when they no longer need them. Textbooks, dorm items, electronics, clothing, and campus-life supplies seemed like natural examples for a campus-focused prototype. The site presents this as a concept; no student research or evidence of actual demand is recorded in the available project history.

## Development record and prompts

The repository initially contained a short README describing a student marketplace for StFX. The available conversation history records one website-build request, followed by implementation in the repository, and this separate documentation request. It does not show multiple earlier development sessions, interviews, user tests, or a completed product launch.

The main build prompt asked for a complete responsive CampusTrade website using plain HTML, CSS, and JavaScript for GitHub Pages. It specified a navy, white, and light-blue design; a homepage and marketplace with 12 realistic Canadian-dollar sample listings; search and category filters; a listing form; saved favourites; simulated student verification and seller contact; localStorage persistence; and an interactive buyer/seller network-effects simulator. It also explicitly prohibited a backend, external APIs, or paid services and asked that sample data and simulations be clearly labeled. That prompt shaped the scope: the result is a static front-end demonstration rather than a production service.

The files created or updated for the website are `index.html`, `style.css`, `script.js`, and `README.md`. The HTML organizes the homepage, listing area, network-effects explanation, how-it-works section, footer, and dialog forms. The CSS supplies the visual system and responsive layouts. The JavaScript renders the sample listings and handles filtering, favourites, local demo listings, simulated verification, simulated messages, and the calculator. The README explains how to open the static site and warns that the activity is demonstrative.

## Design and implemented features

The design uses a professional navy and blue palette, white cards, light backgrounds, and a mobile navigation menu. The homepage frames the idea as a local StFX community market. The marketplace starts with 12 sample items in categories such as textbooks, electronics, furniture, clothing, and campus life. Visitors can search listing text, filter by category, sort by recency or price, and save favourites. The create-listing form adds an item to the current browser’s localStorage. The code also escapes user-entered text before rendering it as HTML.

The student-verification dialog can display a “demo badge,” but does not check identity or student status. The contact-seller dialog adds a message bubble only on the current screen; it does not transmit or persist a message. The sample inventory is illustrative, and a new visitor’s listing and favourite data are local to that browser. The network-effects tool changes its scores based on the opposite side’s slider: more sellers increase the illustrative buyer-value score, and more buyers increase the illustrative seller-value score. This is a teaching model, not an estimate based on real CampusTrade activity.

## Tools and development environment

The repository workspace was `/workspaces/campus-trade`, and this project was developed with AI assistance through Copilot SDK in VS Code. This reflects the available development environment; the conversation does not independently record which Codespaces controls or Copilot interface features were used by the student. The project is plain static web code and has no package manifest, build step, or installed application dependency. The student confirms previewing the site with Python's HTTP server on port 8000, committing and pushing the website files to GitHub, and enabling GitHub Pages from the `main` branch and root folder.

## Problems, testing, and publishing status

No application-runtime error or browser interaction test is recorded in the available website-build conversation. Two attempted shell validation calls in that session returned an “execution interrupted” result before producing test output, so they cannot be counted as successful tests or as evidence that the site was broken.

During preparation of these notes, the available local checks completed: `node --check script.js` accepted the JavaScript syntax; a Python HTML parser read `index.html` and found 42 unique IDs; the referenced `style.css` and `script.js` files existed; and `git diff --check` reported no whitespace errors in tracked changes. The student also confirms opening and testing the published website. The specific browser tests, devices, and interactions were not recorded, so this log does not claim that every feature or responsive layout was tested.

The student confirms that GitHub Pages was enabled using the `main` branch and repository root folder, and that the published site was opened and tested. No published URL or details about the test cases were provided for this log.

## Current limitations and commercial requirements

This prototype has no real user accounts, authentication, server, shared database, live inventory, image uploads, payment processing, delivery, identity verification, or moderation team. LocalStorage can be cleared, is device- and browser-specific, and is not suitable as a shared production database. Demo contact messages are not delivered. The site does not validate item ownership, inspect goods, resolve disagreements, or guarantee safe transactions. The sample names and descriptions are fictional examples for demonstration and should not be represented as real listings or student testimonials.

A commercial version would need a secure backend and database, account and recovery flows, authorization, privacy-conscious student verification, monitoring, backups, and a moderation and support operation. If money were handled, it would need a payment provider, transaction and refund policies, fraud controls, and advice on relevant legal obligations. It would also need accessibility and security reviews, user interviews, and a realistic plan for seeding both buyers and sellers. Those steps are future work, not features of the current code.

## Reflection

Using AI to turn a startup idea into a working-looking interface made it easier to move from a broad concept to a tangible prototype. A specific prompt helped translate the business idea into pages and interactions, and plain web technologies kept the project easy to host and inspect. The process also showed that generating interface code is only one part of building a marketplace. A polished listing grid does not establish that students need it, that enough sellers will post, or that exchanges can be handled safely.

The business and technology choices affect each other. Local search and saved listings can reduce friction, but a real marketplace depends on participants, trust, and operations. Verification can appear reassuring while providing no real assurance if it is only a simulated badge. Likewise, a two-sided network-effects calculator can explain a business concept, but its output should not be treated as evidence. I learned to label assumptions and simulated behaviour instead of letting a convincing design imply that a real service exists.

The next useful step would be to ask students about how they currently buy and sell items, which categories matter most, and what would make them trust a campus-focused service. A small, permission-based pilot could test whether listings receive replies and whether exchanges actually happen before investing in accounts, payments, or cloud infrastructure. AI can speed up prototyping and documentation, but business validation, safety decisions, technical review, and confirmation of what has really been tested still require people.

## Items to confirm before submission

- Which browser interactions or device sizes were included in the confirmed website test, if those details are needed for the submission.
- Whether user interviews or pilot activity occurred outside the development history reviewed for this log.
- Whether the instructor expects named cloud vendors, citations, or a particular revenue-model assumption in the business case.
- Whether the fictional sample listings should remain, or be replaced with explicitly collected and permissioned examples.
