import './style.css'

const GH_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`

export function renderHeader(activeKey) {
  const el = document.getElementById('siteHeader')
  if (!el) return

  const links = [
    { href: './index.html#programme', label: 'Programme', key: 'programme' },
    { href: './index.html#collection', label: 'Collection', key: 'collection' },
    { href: './archive.html', label: 'Archive', key: 'archive' },
    { href: './visit.html', label: 'Visit', key: 'visit' }
  ].map(l => `<a href="${l.href}" ${l.key === activeKey ? 'aria-current="page"' : ''}>${l.label}</a>`).join('')

  el.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="./index.html" aria-label="Hellige home">
        <span class="brand-mark" aria-hidden="true"></span>
        Hellige
      </a>
      <nav class="primary-nav" id="primaryNav" aria-label="Primary">
        ${links}
        <a class="nav-cta" href="./visit.html">Tickets</a>
      </nav>
      <button class="menu-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false" aria-controls="primaryNav">
        <span></span><span></span><span></span>
      </button>
    </div>
  `

  const btn = document.getElementById('menuBtn')
  const menu = document.getElementById('primaryNav')

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open')
    btn.setAttribute('aria-expanded', open)
    document.body.style.overflow = open ? 'hidden' : ''
  })

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    document.body.style.overflow = ''
  }))

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open')
      btn.setAttribute('aria-expanded', 'false')
      document.body.style.overflow = ''
      btn.focus()
    }
  })
}

export function renderFooter() {
  const el = document.getElementById('siteFooter')
  if (!el) return

  el.innerHTML = `
    <div class="footer-grid">
      <div>
        <p class="footer-brand">Hellige</p>
        <p class="footer-desc">A museum of modern and contemporary art in a converted grain silo on the western dock of Malmö.</p>
      </div>
      <div class="footer-col">
        <h4>Visit</h4>
        <ul>
          <li><a href="./visit.html">Hours and tickets</a></li>
          <li><a href="./visit.html#access">Accessibility</a></li>
          <li><a href="./visit.html#directions">Directions</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Museum</h4>
        <ul>
          <li><a href="./archive.html">Exhibition archive</a></li>
          <li><a href="./index.html#programme">Programme</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Address</h4>
        <address class="footer-address">
          Siloskjulet 14<br />
          211 21 Malmö<br />
          Sweden<br />
          <a href="mailto:info@hellige.se">info@hellige.se</a>
        </address>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2026 Hellige Museum · Malmö</span>
      <a class="gh-link" href="https://github.com/temidayoxyz/hellige" target="_blank" rel="noopener noreferrer" aria-label="Hellige on GitHub">
        ${GH_ICON} temidayoxyz/hellige
      </a>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.rv')
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in'))
    return
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in')
        obs.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' })
  els.forEach(el => obs.observe(el))
}

export function initNewsletter() {
  const form = document.getElementById('newsletterForm')
  if (!form) return
  form.addEventListener('submit', e => {
    e.preventDefault()
    const input = form.querySelector('input')
    const note = document.getElementById('formNote')
    input.value = ''
    note.textContent = 'Welcome to the Bulletin. First issue: September.'
  })
}
