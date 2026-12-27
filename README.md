# nhif self service static rebuild

an html + tailwind rebuild of the public pages of
[`selfservice.nhif.or.tz`](https://selfservice.nhif.or.tz/home). every page is a
self-contained `.html` file styled with compiled tailwind css. it uses the assets,
copy, navigation, footer, and animations from the live site. nothing needs to be
built or installed to view it.

## pages

| file | live route | notes |
| --- | --- | --- |
| `index.html` | `/home` | hero, particle canvas, doctor image rotation, curve cards, mobile cards |
| `facilities.html` | `/home/facilities` | accredited facilities table (10 rows, 1108 pages) |
| `services.html` | `/home/services` | services table (10 rows, 577 pages) |
| `products.html` | `/home/products` | 4 tabs (vifurushi, faraja afya, toto afya, calculator) with working sub-tabs and every captured panel |
| `feedback.html` | `/home/feedback` | three intake options with working form panels |
| `register.html` | `/register` | registration progress stepper, fixed header shell |
| `login.html` | `/loader` | identity login page (redirected from `/loader` on the live site) |
| `terms.html` | `/terms-and-conditions` | full terms document |
| `informations.html` | `/informations` | service directory cards, clickable |
| `mobile-app.html` | `/mobile-app-download` | android app landing page, apk served from the github release |

## viewing

open `index.html` directly in a browser, or serve the folder locally:

```bash
npx serve .
```

the social links in the footer point to `#`, and the header logo points back to
`index.html`.

## styling

all styles come from tailwind. the compiled sheet is committed, so nothing needs
to be installed to open the pages.

- `src/input.css`: tailwind source, with the base layer and custom components
  such as `.background-pattern`, `.pulse-ring`, `.membership-badge`, `.nhif-card`,
  `.nhif-table`, `.nhif-btn`, `.mobile-dropdown-menu`, and keyframes.
- `tailwind.config.js`: theme extensions (`xs` breakpoint, `exo2` font family,
  shadows, route animation).
- `assets/css/styles.css`: compiled output for every page (generated).
- `assets/css/products-ant.css`: ng-zorro tabs and calculator styles extracted
  from the live site for `products.html`.
- `assets/loginasset/`: css, jquery and images for the identity login page.

rebuild the css after editing html or `src/input.css`:

```bash
npm install
npm run build     # one-off minified build
npm run watch     # rebuild on change
```

## details reproduced

- exo 2 font (google fonts) and the 14px base size used by the live site
- svg grid `.background-pattern`, thin scrollbar, route fade-in
- hero particle canvas: 38 linked nodes on `<canvas>`, same motion maths
- "find your membership no." button with two pulsing rings and the bouncing
  `new` badge
- hero doctor image cross-fade between `woman_doctor.png` and `doctor.png` every
  10 seconds
- card hover lift / scale, nav link scale-on-hover, active nav underline
- mobile hamburger dropdown matching the ant-dropdown geometry
- footer social icons with hover zoom
- tables, pagination and tab pills styled to ant-design metrics

## folders

| path | purpose |
| --- | --- |
| `assets/images/` | site imagery, icons, logo, favicon |
| `assets/css/` | compiled tailwind css plus products page styles |
| `assets/loginasset/` | login page assets (css, js, images) |
| `src/input.css` | tailwind source |
| `reference/` | captured live html/text used to compare against the live site |

the official `NHIF-Tanzania.apk` (40 mb) is attached to github release `v4.0.0`
instead of being committed to the repo; `mobile-app.html` downloads it from
there.

## static rebuild limits

the original site is an angular app backed by apis. forms that require a server
(login, password reset, otp, user manual download, membership number lookup) are
visual replicas: login shows its loading animation, and the manual / membership
buttons explain that the data comes from the nhif api.
