// XMGlanzPro – Interaktionen: Slider, Leistungsfilter, Dialoge, Vorher/Nachher, WhatsApp-Formular.
(function () {
  "use strict";

  const WHATSAPP_NUMBER = "4917624460072";
  const TRANSPORT = "Transporte bis 3,5 Tonnen";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const anyDialogOpen = () => $$("dialog").some((d) => d.open);
  const scrollBehavior = () => (reducedMotion.matches ? "auto" : "smooth");

  // ---------- Leistungsdetails (Dialog) ----------
  const SERVICE_DETAILS = {
    buildings: {
      title: "Gebäudereinigung, die zu Ihrem Alltag passt.",
      text: "Von Büros über Geschäftsräume bis zu Einrichtungen: Wir stimmen Reinigungsumfang und Turnus auf Ihr Objekt ab.",
      items: [
        "Unterhalts- und Büroreinigung",
        "Reinigung von Sanitär- und Gemeinschaftsbereichen",
        "Gewerbliche Gebäude und Gemeinschaftsbereiche",
        "Einmalige oder regelmäßige Einsätze nach Absprache",
      ],
      service: "Gebäude- und Büroreinigung",
    },
    education: {
      title: "Kindergärten und Schulen. Sauber durch den Alltag.",
      text: "In Gruppen- und Klassenräumen kommen jeden Tag viele Menschen zusammen. Wir stimmen Reinigungsumfang, Turnus und Einsatzzeiten mit Ihrer Einrichtung ab.",
      items: [
        "Kindergärten, Kitas und Schulen",
        "Gruppen- und Klassenräume, Flure und Eingangsbereiche",
        "Sanitär- und Gemeinschaftsbereiche",
        "Reinigung passend zu Öffnungs- und Unterrichtszeiten",
      ],
      service: "Kindergarten- und Schulreinigung",
    },
    garages: {
      title: "Tiefgaragen und Garagen gründlich reinigen.",
      text: "Fläche, Verschmutzung und Zugänglichkeit bestimmen die passende Vorgehensweise. Wir klären mit Ihnen, welche Bereiche gereinigt werden sollen.",
      items: [
        "Private und gewerbliche Garagen",
        "Tiefgaragen und gemeinsam genutzte Parkflächen",
        "Umfang und Termin individuell abstimmen",
        "Auch in Verbindung mit einer Garagenentrümpelung anfragen",
      ],
      service: "Tiefgaragen- und Garagenreinigung",
    },
    clearing: {
      title: "Professionelle Entrümpelung. Klar geplant, gründlich geräumt.",
      text: "Ob Wohnung oder Garage: Wir stimmen mit Ihnen ab, welche Gegenstände entfernt werden und was erhalten bleiben soll. Bei Bedarf klären wir den Umfang bei einem Vor-Ort-Termin.",
      items: [
        "Wohnungs- und Garagenentrümpelung",
        "Besichtigung, Umfang und Termin vorab abstimmen",
        "Räumung, Abtransport und Entsorgung im Angebot klären",
        "Anschließende Reinigung für die Übergabe anfragen",
      ],
      service: "Entrümpelung",
    },
    transport: {
      title: "Transporte bis 3,5 Tonnen. Gut geplant ans Ziel.",
      text: "Ob Umzug oder Kurierfahrt: Wir besprechen mit Ihnen, was wohin transportiert werden soll. Die Fahrten erfolgen mit Fahrzeugen bis 3,5 Tonnen zulässigem Gesamtgewicht.",
      items: [
        "Umzüge für Privatkunden und Unternehmen",
        "Kurierfahrten und individuelle Transportaufgaben",
        "Abholort, Ziel und Transportgut vorab abstimmen",
        "Termin, Umfang und Aufwand im Angebot klären",
      ],
      service: TRANSPORT,
    },
  };

  // ---------- Formular: Felder je nach Leistung anpassen ----------
  const serviceSelect = document.getElementById("service-select");

  function updateFormForService() {
    const isTransport = serviceSelect.value === TRANSPORT;
    document.getElementById("location-label").textContent = isTransport
      ? "Wo soll der Transport starten?"
      : "Wo findet Ihr Auftrag statt?";
    $('[name="location"]').placeholder = isTransport ? "PLZ und Ort der Abholung" : "PLZ und Ort";
    $('[name="message"]').placeholder = isTransport
      ? "Was soll transportiert werden? Wohin soll es gehen und wann? Zum Beispiel: Umzug von Saerbeck nach Münster am 15. November."
      : "Zum Beispiel: Garage (25 m²) in Saerbeck entrümpeln und reinigen.";
  }

  function requestService(service) {
    serviceSelect.value = service;
    updateFormForService();
    document.getElementById("kontakt").scrollIntoView({ behavior: scrollBehavior() });
  }

  serviceSelect.addEventListener("change", updateFormForService);

  let dialogService = "";
  $$("[data-explore]").forEach((button) =>
    button.addEventListener("click", () => {
      const detail = SERVICE_DETAILS[button.dataset.explore];
      dialogService = detail.service;
      document.getElementById("service-dialog-title").textContent = detail.title;
      document.getElementById("service-dialog-text").textContent = detail.text;
      document.getElementById("service-dialog-list").replaceChildren(
        ...detail.items.map((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          return li;
        })
      );
      document.getElementById("service-dialog").showModal();
    })
  );

  document.getElementById("service-dialog-request").addEventListener("click", () => {
    document.getElementById("service-dialog").close();
    requestService(dialogService);
  });

  $$("[data-service]").forEach((el) =>
    el.addEventListener("click", () => requestService(el.dataset.service))
  );

  // ---------- Vorher/Nachher-Karten ----------
  const resultState = new Map();

  function showResultPhoto(button, animate) {
    const card = button.closest(".result-card");
    const img = card.querySelector(".gallery-image img");
    card.querySelectorAll("[data-photo]").forEach((b) => {
      const active = b === button;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    const swap = () => {
      img.src = button.dataset.photo;
      img.alt = button.dataset.alt;
      img.classList.remove("is-fading");
    };
    if (!animate || reducedMotion.matches) {
      swap();
      return;
    }
    new Image().src = button.dataset.photo; // vorladen
    img.classList.add("is-fading");
    setTimeout(swap, 350);
  }

  $$(".result-card").forEach((card) => {
    const state = { hovered: false, manualUntil: 0 };
    resultState.set(card, state);
    card.addEventListener("mouseenter", () => (state.hovered = true));
    card.addEventListener("mouseleave", () => (state.hovered = false));
  });

  $$("[data-photo]").forEach((button) =>
    button.addEventListener("click", () => {
      const state = resultState.get(button.closest(".result-card"));
      if (state) state.manualUntil = Date.now() + 6000;
      showResultPhoto(button, false);
    })
  );

  const resultsSection = document.getElementById("ergebnisse");
  if (resultsSection) {
    let resultsVisible = false;
    new IntersectionObserver((entries) => {
      resultsVisible = entries.some((e) => e.isIntersecting);
    }).observe(resultsSection);

    setInterval(() => {
      if (!resultsVisible || document.hidden || reducedMotion.matches || anyDialogOpen()) return;
      resultState.forEach((state, card) => {
        if (state.hovered || card.contains(document.activeElement) || Date.now() < state.manualUntil) return;
        const buttons = [...card.querySelectorAll("[data-photo]")];
        const current = buttons.findIndex((b) => b.classList.contains("active"));
        showResultPhoto(buttons[(current + 1) % buttons.length], true);
      });
    }, 2000);
  }

  $$(".gallery-image").forEach((button) =>
    button.addEventListener("click", () => {
      const source = button.querySelector("img");
      const target = document.getElementById("enlarged-photo");
      target.src = source.src;
      target.alt = source.alt;
      document.getElementById("photo-dialog").showModal();
    })
  );

  // ---------- Dialoge ----------
  $$("[data-dialog]").forEach((button) =>
    button.addEventListener("click", () => document.getElementById(button.dataset.dialog).showModal())
  );

  $$("dialog").forEach((dialog) => {
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    // Klick auf den Hintergrund (außerhalb der Box) schließt den Dialog.
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      const outside =
        event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
      if (outside) dialog.close();
    });
  });

  // ---------- Anfrageformular → WhatsApp ----------
  document.getElementById("inquiry-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const locationLabel = data.get("service") === TRANSPORT ? "Abholort" : "Auftragsort";
    const message =
      "Hallo XMGlanzPro, ich möchte ein Angebot anfragen.\n\n" +
      `Name: ${data.get("name").trim()}\n` +
      `Kundengruppe: ${data.get("client")}\n` +
      `Leistung: ${data.get("service")}\n` +
      `${locationLabel}: ${data.get("location").trim()}\n\n` +
      `Mein Anliegen:\n${data.get("message").trim()}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    const feedback = document.getElementById("form-feedback");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "WhatsApp erneut öffnen";
    feedback.replaceChildren(
      document.createTextNode("Ihre Nachricht ist vorbereitet. Sie senden sie selbst in WhatsApp. "),
      link
    );
    feedback.hidden = false;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // ---------- Karussell (Hero-Bilder & Leistungen) ----------
  const carousels = [];

  class Carousel {
    constructor(options) {
      Object.assign(this, options);
      this.index = 0;
      this.timer = null;
      this.settleTimer = null;
      this.rewindTimer = null;
      this.userPaused = reducedMotion.matches;
      this.hovered = false;
      this.interacting = false;
      this.manualUntil = 0;
      this.inView = false;
      this.drag = null;
      this.suppressClick = false;
      this.frame = 0;
      this.programmaticScrolling = false;
      this.renderedSlide = null;
      this.bindEvents();
      carousels.push(this);
      this.reset();
    }

    bindEvents() {
      const { track, region } = this;

      this.pauseButton.addEventListener("click", () => {
        clearTimeout(this.rewindTimer);
        track.classList.remove("is-rewinding");
        this.userPaused = !this.userPaused;
        this.manualUntil = 0;
        this.refresh();
      });
      this.previous.addEventListener("click", () => this.move(-1, true));
      this.next.addEventListener("click", () => this.move(1, true));

      track.addEventListener(
        "scroll",
        () => {
          if (!this.frame) {
            this.frame = requestAnimationFrame(() => {
              this.paint();
              this.frame = 0;
            });
          }
          clearTimeout(this.settleTimer);
          this.settleTimer = setTimeout(() => {
            this.interacting = false;
            this.paint();
            if (!this.programmaticScrolling) this.refresh();
            this.programmaticScrolling = false;
          }, 140);
        },
        { passive: true }
      );

      track.addEventListener("keydown", (e) => {
        if (e.target !== track) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          this.move(e.key === "ArrowRight" ? 1 : -1, true);
        }
        if (e.key === "Home" || e.key === "End") {
          e.preventDefault();
          this.goTo(e.key === "Home" ? 0 : this.slides().length - 1, true);
        }
      });

      region.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") {
          this.hovered = true;
          this.refresh();
        }
      });
      region.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "mouse") {
          this.hovered = false;
          this.refresh();
        }
      });
      region.addEventListener("keydown", () => this.refresh());
      region.addEventListener("focusin", () => this.refresh());
      region.addEventListener("focusout", () => setTimeout(() => this.refresh(), 0));

      // Maus-Drag zum Wischen am Desktop (Touch nutzt natives Scrollen).
      track.addEventListener("pointerdown", (e) => {
        this.pauseForInteraction();
        this.interacting = true;
        if (e.pointerType === "mouse" && e.button === 0 && !e.target.closest("button,a")) {
          this.drag = { x: e.clientX, scroll: track.scrollLeft, id: e.pointerId, moved: false };
        }
      });
      track.addEventListener("pointermove", (e) => {
        if (!this.drag || e.pointerId !== this.drag.id) return;
        const dx = e.clientX - this.drag.x;
        if (!this.drag.moved && Math.abs(dx) > 8) {
          this.drag.moved = true;
          track.setPointerCapture(e.pointerId);
          track.classList.add("is-dragging");
        }
        if (this.drag.moved) {
          e.preventDefault();
          track.scrollLeft = this.drag.scroll - dx;
        }
      });
      for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
        track.addEventListener(type, (e) => this.finishDrag(e));
      }
      track.addEventListener(
        "click",
        (e) => {
          if (this.suppressClick) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );

      new IntersectionObserver(
        (entries) => {
          this.inView = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.15;
          this.refresh();
        },
        { threshold: [0, 0.15, 0.5] }
      ).observe(region);
      new ResizeObserver(() => this.paint()).observe(track);
    }

    position(slide) {
      return slide.getBoundingClientRect().left - this.track.getBoundingClientRect().left + this.track.scrollLeft;
    }

    maxScroll() {
      return Math.max(0, this.track.scrollWidth - this.track.clientWidth);
    }

    nearest() {
      const slides = this.slides();
      if (!slides.length) return 0;
      const max = this.maxScroll();
      if (max > 2 && this.track.scrollLeft >= max - 3) return slides.length - 1;
      const left = this.track.scrollLeft;
      return slides.reduce(
        (best, slide, i) =>
          Math.abs(this.position(slide) - left) < Math.abs(this.position(slides[best]) - left) ? i : best,
        0
      );
    }

    paint() {
      const slides = this.slides();
      this.index = this.nearest();
      this.region.hidden = slides.length === 0;
      this.controls.hidden = slides.length < 2;

      const max = this.maxScroll();
      this.previous.disabled = this.track.scrollLeft < 3;
      this.next.disabled = this.track.scrollLeft >= max - 3;

      [...this.dots.children].forEach((dot, i) => {
        const pressed = String(i === this.index);
        if (dot.getAttribute("aria-pressed") !== pressed) dot.setAttribute("aria-pressed", pressed);
      });

      if (this.counter) {
        const pad = (n) => String(n).padStart(2, "0");
        const text = `${pad(this.index + 1)} / ${pad(slides.length)}`;
        if (this.counter.textContent !== text) this.counter.textContent = text;
      }

      if (this.renderedSlide !== slides[this.index]) {
        this.renderedSlide = slides[this.index];
        if (this.onChange) this.onChange(slides[this.index], this.index);
      }
    }

    reset() {
      clearTimeout(this.timer);
      clearTimeout(this.rewindTimer);
      this.track.classList.remove("is-rewinding");
      this.dots.replaceChildren(
        ...this.slides().map((slide, i) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = this.dotClass;
          dot.setAttribute("aria-controls", this.track.id);
          dot.setAttribute("aria-label", this.slideLabel(slide, i));
          dot.addEventListener("click", () => this.goTo(i, true));
          return dot;
        })
      );
      this.track.scrollTo({ left: 0, behavior: "auto" });
      this.paint();
      this.refresh();
    }

    canPlay() {
      return (
        !this.userPaused &&
        this.inView &&
        !document.hidden &&
        !anyDialogOpen() &&
        this.slides().length > 1 &&
        !this.interacting &&
        Date.now() >= this.manualUntil &&
        !this.hovered &&
        !this.region.contains(document.activeElement)
      );
    }

    refresh() {
      clearTimeout(this.timer);
      this.paint();
      this.pauseButton.textContent = this.userPaused ? "▶" : "Ⅱ";
      this.pauseButton.setAttribute("aria-pressed", String(this.userPaused));
      this.pauseButton.setAttribute(
        "aria-label",
        `Automatischen ${this.name} ${this.userPaused ? "starten" : "anhalten"}`
      );
      const playing = this.canPlay();
      this.region.dataset.autoplay = playing ? "running" : "paused";
      if (this.counter) this.counter.setAttribute("aria-live", playing ? "off" : "polite");
      if (playing) {
        this.timer = setTimeout(() => this.advance(), this.interval);
      } else if (!this.userPaused && this.manualUntil > Date.now()) {
        this.timer = setTimeout(() => this.refresh(), this.manualUntil - Date.now() + 25);
      }
    }

    pauseForInteraction() {
      this.programmaticScrolling = false;
      this.manualUntil = Date.now() + 6000;
      clearTimeout(this.timer);
      clearTimeout(this.rewindTimer);
      this.track.classList.remove("is-rewinding");
      this.region.dataset.autoplay = "paused";
    }

    goTo(i, byUser = false) {
      const slides = this.slides();
      if (!slides[i]) return;
      if (byUser) this.pauseForInteraction();
      else this.programmaticScrolling = true;
      this.track.scrollTo({ left: this.position(slides[i]), behavior: scrollBehavior() });
      if (byUser) this.refresh();
    }

    move(direction, byUser) {
      const slides = this.slides();
      const left = this.track.scrollLeft;
      if (direction > 0) {
        const i = slides.findIndex((s) => this.position(s) > left + 4);
        if (i >= 0) this.goTo(i, byUser);
      } else {
        const before = slides.map((s, i) => ({ left: this.position(s), i })).filter((s) => s.left < left - 4).pop();
        if (before) this.goTo(before.i, byUser);
      }
    }

    advance() {
      if (!this.canPlay()) {
        this.refresh();
        return;
      }
      this.programmaticScrolling = true;
      if (this.index === this.slides().length - 1) {
        if (reducedMotion.matches) {
          this.goTo(0);
        } else {
          // Kurzes Ausblenden statt langem Zurückscrollen zum ersten Bild.
          this.track.classList.add("is-rewinding");
          this.rewindTimer = setTimeout(() => {
            this.track.scrollTo({ left: 0, behavior: "auto" });
            this.paint();
            requestAnimationFrame(() => this.track.classList.remove("is-rewinding"));
          }, 160);
        }
      } else {
        this.goTo(this.index + 1);
      }
      this.timer = setTimeout(() => this.advance(), this.interval);
    }

    finishDrag(e) {
      this.interacting = false;
      if (this.drag && e.pointerId === this.drag.id) {
        const moved = this.drag.moved;
        this.drag = null;
        this.track.classList.remove("is-dragging");
        if (this.track.hasPointerCapture(e.pointerId)) this.track.releasePointerCapture(e.pointerId);
        if (moved) {
          this.suppressClick = true;
          this.goTo(this.nearest(), true);
          setTimeout(() => (this.suppressClick = false), 0);
        }
      }
      this.refresh();
    }
  }

  new Carousel({
    track: document.getElementById("hero-track"),
    region: $(".hero-slideshow"),
    controls: $(".hero-slider-controls"),
    slides: () => $$(".hero-slide"),
    dots: $(".hero-slider-dots"),
    dotClass: "hero-slider-dot",
    previous: document.getElementById("hero-prev"),
    next: document.getElementById("hero-next"),
    pauseButton: document.getElementById("hero-autoplay"),
    interval: 4500,
    name: "Bildwechsel",
    slideLabel: (slide, i) => `Startseitenbild ${i + 1}: ${slide.dataset.title}`,
    onChange: (slide, index) => {
      if (slide) document.getElementById("hero-slide-title").textContent = slide.dataset.title;
      $$(".hero-slide").forEach((s, i) => s.setAttribute("aria-hidden", String(i !== index)));
    },
  });

  const serviceCarousel = new Carousel({
    track: document.getElementById("service-track"),
    region: $(".service-carousel"),
    controls: $(".carousel-controls"),
    slides: () => $$(".feature-service").filter((s) => !s.hidden),
    dots: $(".carousel-dots"),
    dotClass: "carousel-dot",
    previous: document.getElementById("carousel-prev"),
    next: document.getElementById("carousel-next"),
    pauseButton: document.getElementById("service-autoplay"),
    counter: document.getElementById("carousel-position"),
    interval: 2800,
    name: "Leistungswechsel",
    slideLabel: (slide, i) => `Bildkarte ${i + 1}: ${slide.querySelector("button").textContent.replace("+", "").trim()}`,
  });

  // ---------- Leistungsfilter ----------
  const filters = $$("[data-filter]");
  filters.forEach((filter) =>
    filter.addEventListener("click", () => {
      filters.forEach((f) => {
        const active = f === filter;
        f.classList.toggle("active", active);
        f.setAttribute("aria-pressed", String(active));
      });
      $$("[data-category]").forEach((el) => {
        el.hidden = filter.dataset.filter !== "all" && el.dataset.category !== filter.dataset.filter;
      });
      $(".supplementary-services").hidden = !$$(".supplementary-card").some((c) => !c.hidden);
      serviceCarousel.reset();
    })
  );

  // ---------- Globale Ereignisse ----------
  const refreshAll = () => carousels.forEach((c) => c.refresh());
  document.addEventListener("visibilitychange", refreshAll);
  window.addEventListener("resize", refreshAll);
  reducedMotion.addEventListener("change", () => {
    carousels.forEach((c) => {
      if (reducedMotion.matches) c.userPaused = true;
    });
    refreshAll();
  });
  const dialogObserver = new MutationObserver(refreshAll);
  $$("dialog").forEach((d) => dialogObserver.observe(d, { attributes: true, attributeFilter: ["open"] }));
})();
