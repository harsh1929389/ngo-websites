# AshaBridge Foundation NGO Website

Open `index.html` in a browser to view the site.

## Full Access / Customize

- Edit `site-config.js` first. It controls the NGO name, hero text, mission text, donation amounts, contact details, volunteer email, and payment methods.
- Add your payment links in `site-config.js` under `paymentMethods`.
- Use secure payment links from trusted providers for cards, such as Razorpay, Stripe, PayPal, or your bank/payment gateway.
- Do not collect card numbers, CVV, OTPs, or passwords directly on this static website.
- Replace `assets/ngo-hero.png` with your own photo if you have one.
- Change colors in `styles.css` under the `:root` section.

## Files

- `index.html`: page content and sections
- `site-config.js`: easiest file to edit your NGO details and payment methods
- `app.js`: applies your config to the page
- `styles.css`: responsive layout and visual design
- `assets/ngo-hero.png`: generated hero image for the homepage
