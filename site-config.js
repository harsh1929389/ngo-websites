/*
  FULL ACCESS EDIT FILE
  Change the text and payment links below, then refresh index.html in your browser.

  Payment safety:
  - Use UPI IDs, bank transfer details, or secure payment gateway links.
  - Do not collect card numbers, CVV, passwords, OTPs, or private donor data on this static page.
*/

window.NGO_SITE_CONFIG = {
  ngo: {
    name: "AshaBridge",
    suffix: "Foundation",
    initials: "AB",
    fullName: "AshaBridge Foundation",
    tagline: "Community-led education, health, and dignity programs.",
    email: "hello@ashabridge.org",
    donationEmail: "donate@ashabridge.org",
    phone: "+1 555 018 2440",
    addressLines: ["120 Hope Street", "Springfield"],
  },

  hero: {
    eyebrow: "Education, health, and dignity for every community",
    title: "Building stronger futures with people, not for them.",
    copy:
      "AshaBridge Foundation partners with local leaders to keep children learning, families healthy, and neighborhoods ready to solve their own toughest challenges.",
  },

  mission: {
    title: "Community care that lasts beyond a single campaign.",
    body:
      "We work alongside teachers, health workers, parents, and youth groups to design practical programs that communities can keep running long after the first grant or event.",
  },

  story: {
    title: "A classroom under the banyan tree became a weekly habit.",
    body:
      "When families asked for a safe place to study after school, volunteers opened a courtyard learning circle. Six months later, the circle is run by local youth mentors and parents.",
  },

  donation: {
    title: "Your support moves quickly.",
    buttonLabel: "Start a donation",
    buttonLink: "mailto:donate@ashabridge.org?subject=Donation%20Inquiry",
    amounts: [
      { amount: "$15", description: "supplies learning materials for one child." },
      { amount: "$45", description: "funds a health screening day for five families." },
      { amount: "$120", description: "trains ten community volunteers." },
    ],
  },

  paymentMethods: [
    {
      name: "UPI",
      details: ["UPI ID: yourname@upi", "Account name: AshaBridge Foundation"],
      actionLabel: "Pay with UPI",
      link: "upi://pay?pa=yourname@upi&pn=AshaBridge%20Foundation&cu=INR",
    },
    {
      name: "Bank transfer",
      details: [
        "Account name: AshaBridge Foundation",
        "Bank: Your Bank Name",
        "Account number: ",
        "IFSC/SWIFT: YOURCODE123",
      ],
      actionLabel: "",
      link: "",
    },
    {
      name: "PayPal",
      details: ["Add your PayPal donation or PayPal.me link."],
      actionLabel: "Donate with PayPal",
      link: "https://paypal.me/yourngo",
    },
    {
      name: "Card / Razorpay / Stripe",
      details: ["Paste a secure checkout link from your payment provider."],
      actionLabel: "Donate by card",
      link: "https://your-payment-link.example",
    },
  ],

  volunteerFormAction: "mailto:hello@ashabridge.org",
};
