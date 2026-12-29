# Digitalbank

A responsive landing page for a digital bank. My solution to the [Frontend Mentor](https://www.frontendmentor.io) challenge.

**[Live site](https://marwan-mostafa.github.io/digitalbank-landing-page-master/)**

![Digitalbank desktop design](design/desktop-design.jpg)

## Features

- Follows the supplied phone and desktop designs, and works from 320px to wide screens
- Phone menu, and a "Request Invite" form
- Usable with a keyboard, with visible focus and reduced-motion support
- Plain HTML, Tailwind CSS and about 50 lines of JavaScript

The form is a demo: it checks the fields but does not send anything.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | The page |
| `styles/input.css` | Colours, type sizes and shared styles. **Edit this one** |
| `styles/main.css` | Built by Tailwind. Do not edit |
| `scripts/main.js` | Menu and invite form |
| `images/` | Photos, illustrations and `icons.svg` |
| `design/`, `style-guide.md` | The original design files |

## Run it

Serve the folder with any static server (for example the VS Code Live Server extension).

To change the styles or add new Tailwind classes, install Node.js and rebuild the CSS:

```bash
npm install
npm run dev     # rebuild on every change
npm run build   # rebuild once
```
