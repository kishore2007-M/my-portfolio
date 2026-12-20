# Kishore — Developer Portfolio

A futuristic, responsive, dark-themed personal portfolio website built with **HTML**, **CSS**, and **JavaScript**.

## Files

- `index.html` — All 7 sections: Home, About Me, Education, Skills, Projects, Certifications, and Contact (plus Project Details and Certificate Preview modals).
- `styles.css` — Deep navy/black futuristic glassmorphism theme with electric blue, violet, and cyan gradient accents, grid backdrop, rotating profile ring, responsive layouts, and `:root` color variables.
- `script.js` — Scroll progress bar, mobile navigation drawer, active section highlighting, scroll-reveal animations, typing animation, grouped skills filter, project details modal, certificate PDF availability check & preview modal, and back-to-top button.

## Configured Links

- **GitHub:** `https://github.com/kishore2007-M` (Hero + Contact card, opens in a new tab)
- **LinkedIn:** `https://www.linkedin.com/in/kishore-m-161701377/` (Hero + Contact CTA + Contact card, opens in a new tab)

## Missing Real Assets / Optional Details

1. **ScholarHat C++ Certificate PDF** — Save your PDF at `assets/certificates/scholarhat-cpp.pdf`. Once placed there (and served via a local server like VS Code Live Server or deployed), it will automatically appear in the certificate preview card and **View Certificate** modal with an **Open PDF in New Tab** button.
2. **Email Address** — The email contact card (`#contact-email-card`) is currently hidden. When ready, set `href="mailto:YOUR_EMAIL"`, set the visible text inside `#contact-email-value`, and remove `hidden`.
3. **Project Repository URLs** — Set `sourceUrl` inside `PROJECT_DETAILS` in `script.js` only when real project repository URLs exist. The **Source Code** button stays hidden otherwise.
4. **Profile Photo** — Configured at `images/profile-photo.JPG` and displayed in both the Home hero section and the About Me section.
