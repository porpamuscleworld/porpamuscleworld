/* Live visual previews for the file based Decap collections. */
(function () {
  CMS.registerPreviewStyle("/css/styles.css");
  CMS.registerPreviewStyle("/admin/preview.css");

  var h = window.h;
  var createClass = window.createClass;
  var preview = function (render) {
    return createClass({
      render: function () {
        var entry = this.props.entry;
        var data = entry && entry.get("data") ? entry.get("data").toJS() : {};
        return h("main", { className: "container section-padding cms-preview" }, render(data, this.props.getAsset));
      },
    });
  };
  var text = function (value) { return value || ""; };
  var imageUrl = function (path, getAsset) {
    if (!path) return "";
    var url = path;
    if (getAsset) {
      try { url = getAsset(path).toString(); } catch (error) { url = path; }
    }
    if (/^(?:[a-z]+:|\/\/|\/)/i.test(url)) return url;
    return "/" + url.replace(/^\.\//, "");
  };
  var heading = function (title, subtitle) {
    return h("div", { className: "section-title-wrap" }, [
      h("h2", { className: "section-title", key: "title" }, text(title)),
      subtitle ? h("p", { className: "section-subtitle", key: "subtitle" }, subtitle) : null,
    ]);
  };
  var cards = function (items, renderItem, className) {
    return h("div", { className: className }, (items || []).map(function (item, index) {
      return renderItem(item, index);
    }));
  };

  CMS.registerPreviewTemplate("site", preview(function (site, getAsset) {
    var hero = site.hero || {};
    var about = site.about || {};
    return h("div", { className: "cms-site-preview" }, [
      site.status_banner ? h("div", { className: "announcement-bar", key: "notice" }, h("div", { className: "announcement-content" }, site.status_banner)) : null,
      h("header", { className: "site-header", key: "header" }, h("div", { className: "container header-container" }, [
        h("a", { className: "logo-brand", key: "brand" }, [
          h("img", { src: "/assets/images/logo.png", className: "brand-logo-img", alt: text(site.gymNameEnglish) }),
          h("span", { className: "logo-main" }, text(site.brandShortEnglish)),
          h("span", { className: "logo-nepali" }, text(site.brandShortNepali)),
          h("span", { className: "logo-sub" }, text(site.brandDescriptor)),
        ]),
        h("nav", { className: "nav-menu", key: "nav" }, (site.navigation || []).map(function (label, i) {
          return h("span", { className: "nav-link", key: i }, label);
        })),
        h("span", { className: "btn btn-primary", key: "cta" }, text(hero.joinNowLabel)),
      ])),
      h("section", { className: "hero-section", key: "hero" }, h("div", { className: "container hero-grid" }, [
        h("div", { className: "hero-content", key: "content" }, [
          h("h1", { className: "hero-title", key: "title" }, [text(hero.title) + " ", h("span", { key: "accent" }, text(hero.titleAccent))]),
          h("p", { className: "hero-quote", key: "quote" }, text(hero.quote)),
          h("div", { className: "hero-cta-group", key: "buttons" }, [
            h("span", { className: "btn btn-primary", key: "join" }, text(hero.joinNowLabel)),
            h("span", { className: "btn btn-outline", key: "view" }, text(hero.viewMembershipsLabel)),
          ]),
          h("div", { className: "hero-features-list", key: "features" }, (hero.features || []).map(function (item, i) {
            return h("div", { className: "feature-item", key: i }, "✓ " + item);
          })),
        ]),
        h("div", { className: "hero-media-wrapper", key: "image" }, [
          h("div", { className: "hero-image-frame", key: "frame" }, h("img", { src: imageUrl((site.heroImage || {}).src || "/assets/images/logo.png", getAsset), alt: text((site.heroImage || {}).alt) })),
          h("div", { className: "hero-floating-card", key: "card" }, [h("h4", { key: "title" }, text(hero.floatingTitle)), h("p", { key: "description" }, text(hero.floatingDescription))]),
        ]),
      ])),
      h("section", { className: "about-section section-padding", key: "about" }, h("div", { className: "container about-grid" }, [
        h("div", { className: "about-content-box", key: "copy" }, [
          h("h2", { className: "section-title", key: "title" }, text(about.title)),
          h("p", { className: "about-copy", key: "body" }, text(about.copy)),
          cards(about.highlights, function (item, i) { return h("article", { className: "highlight-card", key: i }, [h("h4", { key: "title" }, text(item.title)), h("p", { key: "body" }, text(item.description))]); }, "about-highlights"),
        ]),
        h("div", { className: "about-visual-grid", key: "photos" }, (site.aboutImages || []).map(function (item, i) {
          return h("div", { className: "about-img-box " + text(item.class), key: i }, h("img", { src: imageUrl(item.src, getAsset), alt: text(item.alt) }));
        })),
      ])),
      h("section", { className: "gallery-section section-padding", key: "gallery" }, h("div", { className: "container" }, [
        heading((site.gallery || {}).title, (site.gallery || {}).subtitle),
        cards((site.gallery || {}).items, function (item, i) { return h("article", { className: "gallery-item", key: i }, [h("img", { src: imageUrl(item.image, getAsset), alt: text(item.alt), key: "img" }), h("div", { className: "gallery-overlay", key: "overlay" }, [h("h4", { key: "title" }, text(item.title)), h("p", { key: "body" }, text(item.description))])]); }, "gallery-grid"),
      ])),
      h("section", { className: "contact-section", key: "contact" }, h("div", { className: "container contact-grid" }, [
        h("div", { className: "contact-info-col", key: "details" }, [h("h2", { className: "contact-title", key: "title" }, [text((site.contact || {}).title), " ", h("span", { key: "accent" }, text((site.contact || {}).titleAccent))]), h("p", { className: "contact-intro", key: "intro" }, text((site.contact || {}).intro)), h("p", { key: "address" }, text(site.address)), h("p", { key: "phone" }, (site.phones || []).join(" / ")), h("p", { key: "hours" }, text(site.openingHours)), h("span", { className: "btn btn-primary", key: "whatsapp" }, text((site.contact || {}).whatsappButtonLabel))]),
        h("div", { className: "contact-map-col", key: "map" }, h("div", { className: "map-container" }, h("iframe", { src: text(site.mapEmbedUrl), title: "Map preview" }))),
      ])),
    ]);
  }));

  CMS.registerPreviewTemplate("pricing", preview(function (data) {
    return h("section", { className: "pricing-section" }, [heading(data.sectionTitle, data.sectionSubtitle), h("div", { className: "pricing-controls", key: "durations" }, (data.durations || []).map(function (d, i) { return h("span", { className: "duration-tab" + (i === 0 ? " active" : ""), key: i }, d.label + (d.badge ? " · " + d.badge : "")); })), cards(data.packages, function (item, i) { return h("article", { className: "pricing-card" + (item.featured ? " featured" : ""), key: i }, [item.badge ? h("div", { className: "featured-badge", key: "badge" }, item.badge) : null, h("div", { className: "plan-header", key: "head" }, [h("h3", { className: "plan-title", key: "title" }, item.title), h("div", { className: "plan-price-wrap", key: "price" }, [h("span", { className: "currency", key: "currency" }, data.currency), h("span", { className: "amount", key: "amount" }, ((data.prices || {})["1m"] || {})[item.id] || "—"), h("span", { className: "period", key: "period" }, (((data.prices || {})["1m"] || {}).period || ""))])]), h("ul", { className: "plan-features", key: "features" }, (item.features || []).map(function (f, j) { return h("li", { className: f.included === false ? "disabled" : "", key: j }, (f.included === false ? "× " : "✓ ") + text(f.text)); })), h("span", { className: "btn " + (item.featured ? "btn-primary" : "btn-outline"), key: "button" }, item.buttonLabel)]); }, "pricing-grid")]);
  }));

  CMS.registerPreviewTemplate("facilities", preview(function (data) {
    return h("section", { className: "facilities-section" }, [heading(data.title, data.subtitle), cards(data.items, function (item, i) { return h("article", { className: "facility-card", key: i }, [h("div", { className: "facility-icon-wrap", key: "icon" }, "✦"), h("h3", { key: "title" }, item.title), h("p", { key: "body" }, item.description)]); }, "facilities-grid")]);
  }));

  CMS.registerPreviewTemplate("trainers", preview(function (data, getAsset) {
    return h("section", { className: "trainers-section" }, [heading(data.title), cards(data.trainers, function (item, i) { return h("article", { className: "trainer-card", key: i }, [h("div", { className: "trainer-img-wrap", key: "image" }, h("img", { src: imageUrl(item.photo, getAsset), alt: text(item.name) })), h("div", { className: "trainer-info", key: "info" }, [h("h3", { className: "trainer-name", key: "name" }, item.name), h("p", { className: "trainer-specialty", key: "specialty" }, item.specialty), h("p", { className: "trainer-desc", key: "bio" }, item.bio)])]); }, "trainers-grid")]);
  }));

  CMS.registerPreviewTemplate("testimonials", preview(function (data) {
    return h("section", { className: "testimonials-section" }, [heading(data.title), cards(data.testimonials, function (item, i) { return h("article", { className: "testimonial-card", key: i }, [h("div", { className: "testimonial-quote-mark", key: "quote" }, "“"), h("p", { className: "testimonial-text", key: "text" }, item.quote), h("div", { className: "testimonial-author", key: "author" }, [h("div", { className: "author-avatar", key: "avatar" }, (item.name || "?").charAt(0)), h("div", { className: "author-info", key: "info" }, [h("h5", { key: "name" }, item.name), h("p", { key: "detail" }, item.detail)])])]); }, "testimonials-grid")]);
  }));
})();
