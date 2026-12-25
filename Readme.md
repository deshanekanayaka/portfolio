# tharidu.dev

Personal portfolio site, built with React, TypeScript and Vite.

Live at **[tharidu.dev](https://tharidu.dev)**

---

## Stack

- Framework: React 18 and Vite
- Language: TypeScript
- Styling: one stylesheet, `src/index.css`, driven by CSS custom properties
- Icons: Lucide React for interface icons, simple-icons for technology marks
- Deployment: Vercel

---

## Design

The page is one measured column, 1280px at most, drawn with hairline rules and
mono labels. Dark is the primary theme and light is the alternate. The accent
is `#8FB8FF` in dark and `#2B5BCC` in light, which is the only colour on the
page. Secondary text stays above 7:1 against the ground, and every control
border reaches 3:1.

The type scale follows chanhdai.com: 30px headings on a 36px line, company
names 20/24, role titles 16/24, body copy 15/24, meta rows and profile facts
14/20 in mono, and technology chips 12/16 in mono.

The profile band carries a live GitHub contribution graph as its backdrop. The
data comes from the public contributions API at run time, and the band renders
without it if the request fails.

---

## Machine readers

- `public/llms.txt` summarises the site in the llmstxt.org format.
- `index.html` carries Person structured data in JSON-LD.
- `public/robots.txt` points at both.

Update `llms.txt` whenever the work or project sections change.

---

## Licence

MIT. Feel free to use as inspiration, but please do not copy the personal content.
