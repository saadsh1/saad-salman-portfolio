# Muhammad Saad Salman — Portfolio (Next.js)

Next.js 15 (App Router) + React 19 + TypeScript, GSAP for motion, lucide-react for icons.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/
  layout.tsx        fonts (Google Fonts), metadata, viewport
  page.tsx          page composition
  globals.css       all styles (ported 1:1 from the original HTML, incl. responsive fixes)
components/
  Hero, Navbar, Ticker, Expertise, Experience, Quote, Faq, Contact, Footer, BackToTop
  behaviors/        ScrollEffects (gsap reveals, FAQ accordion, progress bar),
                    HeadingReveal, CareerStack  (no markup, effects only)
public/images/      the 13 images extracted from the original base64 HTML (.webp)
```

## Editing content

- Career entries / LinkedIn links: `components/Experience.tsx` (`CAREERS`, `LINKEDIN`)
- FAQ: `components/Faq.tsx` (`FAQS`)
- Expertise items: `components/Expertise.tsx` (`ITEMS`)
- Email / LinkedIn in contact: `components/Contact.tsx`
