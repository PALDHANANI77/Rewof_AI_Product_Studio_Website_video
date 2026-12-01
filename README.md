# Rewof AI Product Studio Portfolio

A responsive, premium-dark static portfolio for an AI-assisted product video service. It uses plain HTML, CSS, and JavaScript, with no build tools or external dependencies.

## Site structure

```text
.
├── index.html
├── work.html
├── services.html
├── process.html
├── contact.html
└── assets/
    ├── css/
    │   ├── styles.css
    │   └── pages/
    │       ├── home.css
    │       ├── work.css
    │       ├── services.css
    │       ├── process.css
    │       └── contact.css
    └── js/
        ├── main.js
        └── pages/
            ├── home.js
            ├── work.js
            ├── services.js
            ├── process.js
            └── contact.js
```

## Preview locally

Open `index.html` in a browser. The pages use relative links and can also be served from a local static web server or uploaded to a static hosting provider.

## Before publishing

- Update the contact details in `contact.html` and the mailto address in `assets/js/pages/contact.js` before publishing. The form currently targets `rewof.business@gmail.com`; make sure the visible contact text and form destination match the address you intend to use.
- Replace the concept descriptions and visual placeholders on `work.html` with your actual rendered samples before presenting them as finished work.
- Verify current Amazon requirements for the intended marketplace and placement.
- Confirm licenses and permissions for all product images, music, logos, and AI-generated assets.
- The contact form uses `mailto:` and opens the visitor's email application; it does not store form submissions on a server.

## Deployment

Publish the complete folder—including all five HTML pages and the `assets/` directory—using GitHub Pages, Netlify, or another static hosting provider.
