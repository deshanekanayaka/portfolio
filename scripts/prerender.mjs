import fs from 'fs'
import path from 'path'

// Simple prerender: inject minimal real content into built HTML for better SEO/snippets.
// It preserves the built bundle and only fills #root with static markup so crawlers see content fast.
// Note: This is not a full SSR. The client app will hydrate/replace on load.

const distDir = path.resolve(process.cwd(), 'dist')
const templatePath = path.join(distDir, 'index.html')

if (!fs.existsSync(templatePath)) {
  console.error('[prerender] dist/index.html not found. Did you run `vite build`?')
  process.exit(1)
}

/**
 * Load base HTML and return helpers to produce route-specific HTML snapshots.
 */
const baseHtml = fs.readFileSync(templatePath, 'utf8')

function inject({ title, bodyHtml }) {
  // Update <title>
  let html = baseHtml.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
  // Inject body content into #root
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`) 
  return html
}

function write(routePath, html) {
  const outDir = path.join(distDir, routePath)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8')
}

// Pull project titles from source for accuracy (fallback: hardcode if file read fails)
function getProjectTitles() {
  try {
    const src = fs.readFileSync(path.resolve('src/components/ProjectsSection.tsx'), 'utf8')
    const titles = Array.from(src.matchAll(/title:\s*'([^']+)'/g)).map(m => m[1])
    return titles
  } catch (e) {
    return []
  }
}

const projectTitles = getProjectTitles()

// Routes to prerender
const routes = [
  {
    path: '.',
    title: 'Tharidu Deshan Ekanayaka | Software Engineer, London',
    body: `
      <a href="#main" class="skip-link">Skip to content</a>
      <div class="page">
        <aside class="rail">
          <div class="portrait"><img src="/photo.webp" alt="Tharidu Ekanayaka" width="640" height="641" /></div>
          <h1>Tharidu Ekanayaka</h1>
          <div class="role">Software Engineer</div>
          <div class="place">London, United Kingdom</div>
          <p class="bio">Full-stack, leaning backend. I build internal tools, Python data pipelines and AI systems, and I care about how the front end of them feels.</p>
        </aside>
        <main id="main" class="content">
          <section>
            <div class="section-head"><h2>Selected projects</h2></div>
            <ul style="padding-left:18px;margin:0;color:var(--muted);line-height:1.8">
              ${projectTitles.slice(0, 6).map(t => `<li>${t}</li>`).join('')}
            </ul>
          </section>
        </main>
      </div>
    `,
  },
]

for (const r of routes) {
  const html = inject({ title: r.title, bodyHtml: r.body })
  write(r.path, html)
  if (r.path === '.') {
    // also overwrite root index.html so the homepage serves content from the root file
    fs.writeFileSync(templatePath, html, 'utf8')
  }
}

console.log('[prerender] Wrote static HTML for /')
