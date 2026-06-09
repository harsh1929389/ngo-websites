(function () {
  const config = window.NGO_SITE_CONFIG || {};
  const ngo = config.ngo || {};

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value) {
      element.textContent = value;
    }
  };

  const setHref = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value) {
      element.setAttribute("href", value);
    }
  };

  const escapeText = (value) => {
    const span = document.createElement("span");
    span.textContent = value || "";
    return span.innerHTML;
  };

  if (ngo.fullName) {
    document.title = `${ngo.fullName} | Community Care NGO`;
    document.querySelector("[data-brand-link]")?.setAttribute("aria-label", `${ngo.fullName} home`);
  }

  setText("[data-brand-initials]", ngo.initials);
  setText("[data-brand-name]", ngo.name);
  setText("[data-brand-suffix]", ngo.suffix);
  setText("[data-footer-name]", ngo.fullName);
  setText("[data-footer-tagline]", ngo.tagline);

  setText("[data-hero-eyebrow]", config.hero?.eyebrow);
  setText("[data-hero-title]", config.hero?.title);
  setText("[data-hero-copy]", config.hero?.copy);
  setText("[data-mission-title]", config.mission?.title);
  setText("[data-mission-body]", config.mission?.body);
  setText("[data-story-title]", config.story?.title);
  setText("[data-story-body]", config.story?.body);
  setText("[data-donation-title]", config.donation?.title);
  setText("[data-donation-cta]", config.donation?.buttonLabel);
  setHref("[data-donation-cta]", config.donation?.buttonLink);

  const donationList = document.querySelector("[data-donation-amounts]");
  if (donationList && Array.isArray(config.donation?.amounts)) {
    donationList.innerHTML = config.donation.amounts
      .map(
        (item) =>
          `<li><strong>${escapeText(item.amount)}</strong> ${escapeText(item.description)}</li>`
      )
      .join("");
  }

  const paymentGrid = document.querySelector("[data-payment-methods]");
  if (paymentGrid && Array.isArray(config.paymentMethods)) {
    paymentGrid.innerHTML = config.paymentMethods
      .map((method) => {
        const details = Array.isArray(method.details) ? method.details : [method.details];
        const detailMarkup = details
          .filter(Boolean)
          .map((line) => `<p>${escapeText(line)}</p>`)
          .join("");
        const action =
          method.link && method.actionLabel
            ? `<a class="text-link dark" href="${escapeText(method.link)}">${escapeText(method.actionLabel)}</a>`
            : "";

        return `
          <article class="payment-card">
            <h3>${escapeText(method.name)}</h3>
            ${detailMarkup}
            ${action}
          </article>
        `;
      })
      .join("");
  }

  const footerAddress = document.querySelector("[data-footer-address]");
  if (footerAddress) {
    const address = [
      ngo.email,
      ngo.phone,
      ...(Array.isArray(ngo.addressLines) ? ngo.addressLines : []),
    ].filter(Boolean);
    footerAddress.innerHTML = address.map((line) => escapeText(line)).join("<br />");
  }

  const volunteerForm = document.querySelector("[data-volunteer-form]");
  if (volunteerForm && config.volunteerFormAction) {
    volunteerForm.setAttribute("action", config.volunteerFormAction);
  }
})();
