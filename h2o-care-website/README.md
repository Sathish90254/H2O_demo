# H2O Care Technologies — Static Demo Website

A responsive multi-page demo website using separate HTML, CSS and JavaScript files. The design uses water blue as the primary colour and recycling green as the secondary colour, with animated water waves, droplets, floating review cards and responsive interactions.

## Open in VS Code

1. Extract the ZIP file.
2. Open the `h2o-care-website` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.

The site also works by opening `index.html` directly, but Live Server is recommended for testing links, forms and browser behaviour.

## Main pages

- `index.html` — Home
- `about.html` — About, values, journey and demo clients
- `services.html` — Searchable and filterable service catalogue with details modal
- `book-service.html` — Three-step booking form
- `products.html` — Category-based products with enquiry modal
- `gallery.html` — Filterable gallery with lightbox
- `feedback.html` — Horizontally moving reviews with hover pause and feedback form
- `faq.html` — Searchable 50+ question FAQ page
- `contact.html` — Contact details, message form and Google Maps embed
- `amc.html`, `career.html`, `blog.html`, `privacy.html`, `terms.html` — Supporting footer pages

## CSS and JavaScript structure

- `assets/css/style.css` — All website styling. There is no inline or internal CSS.
- `assets/js/data.js` — Services, products, gallery entries, reviews, clients, FAQ content and contact details.
- `assets/js/main.js` — Shared header, footer, navigation, water canvas, reveal animation, accordion, modal, toast and shared form behaviour.
- Page-specific scripts:
  - `home.js`
  - `about.js`
  - `services.js`
  - `booking.js`
  - `products.js`
  - `gallery.js`
  - `feedback.js`
  - `faq.js`
  - `contact.js`

There is no inline or internal JavaScript.

## Demo form behaviour

This is a front-end demo. Booking, enquiry, feedback and contact submissions are stored only in the browser's `localStorage`. They are not sent to email, WhatsApp, a database or an admin dashboard.

For production, connect these forms to a backend such as Django, Node.js, PHP, Formspree or a CRM/API.

## Important items to verify before publishing

- Working hours are currently set to **Monday–Saturday, 9:00 AM–7:00 PM; Sunday emergency support by phone**. The supplied JustDial page could not be programmatically read because the site blocks automated access, so confirm the exact hours with the client.
- The company story, 2018 founding year, journey milestones, 8-year statement and 20,000+ service/installation statement are draft content based on the supplied brief. Confirm all claims before launch.
- Demo client names and all review text are placeholders. Replace them with approved client names and verified reviews.
- The Google Map uses the visiting-card address as a search query. Confirm the map pin manually.
- Privacy and Terms pages are draft website content, not legal advice.
- Confirm whether the client wants the business name displayed as `H2O Care Technologies` or the visiting-card spelling `H2O Care Technology's`.

## Contact details used

- Proprietor: R. Shakthi
- Phone: +91 99441 31457
- Email: h2ocaretech18@gmail.com
- Address: No. 26, Nizar Complex, Masthan Street, Manapparai, Trichy – 621306, Tamil Nadu

## Images and artwork

- The original visiting-card images are included under `assets/images/`.
- Product and equipment illustrations are custom SVG demo assets created for this project.
- Selected free-use treatment and maintenance photos were sourced from Pexels:
  - Alexey Demidov — water treatment purifier vessels: https://www.pexels.com/photo/purifiers-at-a-water-treatment-plant-12726229/
  - Giant Asparagus — aerial water treatment infrastructure: https://www.pexels.com/photo/aerial-view-of-water-treatment-facility-infrastructure-35425761/
  - Bulat843 — technician working with a water pump: https://www.pexels.com/photo/focused-technician-working-with-water-pump-35290675/

Review image licensing and attribution requirements again before production deployment.
