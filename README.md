# EarthHerbal — refreshed website

A responsive, lightweight static website rebuilt from the supplied `med.zip` project. It keeps the original EarthHerbal identity, sage/olive and warm sand colour palette, supplied photography, doctor profile, medicine catalogue, disease topics, Hijama section and contact information.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser, or run a local server from this folder:
   - Python: `python -m http.server 8000`
   - Visit `http://localhost:8000`.

No build step or package installation is required.

## Included interactions

- Responsive mobile navigation.
- Live medicine search and clear-search control.
- Medicine enquiry modal. Submitting opens the visitor's email application with a prefilled enquiry to `earthherbal96@gmail.com`.
- Testimonial form with local-browser storage (not a shared/public database).
- Accessible dialog close controls, keyboard Escape handling, focus labels and reduced-motion support.

## Important before client launch

- **Research article source:** the supplied `med.zip` contains the website HTML/CSS/JS and image assets only; it does not contain research article PDFs, article text, journal metadata or publication links. The Research section therefore links to the ResearchGate profile already present in the original project and does not invent paper titles or findings. Add verified article PDFs/URLs and metadata to create a full article library.
- The Karma Ayurveda page was used as a feature/structure reference (research introduction, publication cards with journal/date metadata, and a clear consultation/contact pathway). Its branding, clinic/course sections and article content were not copied. This website intentionally has no “Our Course” or “Our Clinic” sections.
- Confirm all doctor credentials, medicine names, prices, indications, contact details and image usage rights with the client before publishing. Medical claims in the original catalogue have been retained as supplied and should receive professional review; website copy includes a general medical disclaimer.
- Medicine enquiries use `mailto:` and require the visitor to have an email app configured. For production order capture, connect a secure backend/form service and configure spam protection, privacy notice and consent.
- Testimonials are stored only in the visitor's browser via `localStorage`; this is a demo-friendly client-side fallback, not a central review system. Connect an authenticated moderation workflow and database before public use.
- Deploy over HTTPS and add the client's final privacy policy, terms, analytics consent and SEO/social preview metadata.
