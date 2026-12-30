(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG;
  if (!cfg) {
    console.error("INVITATION_CONFIG tidak ditemukan.");
    return;
  }

  const byId = (id) => document.getElementById(id);

  function populateContent() {
    document.title = cfg.pageTitle;

    byId("coverLabel").textContent = cfg.labelAtas;
    byId("coverHost1").textContent = cfg.hosts.first;
    byId("coverAmp").textContent = cfg.hosts.connector;
    byId("coverHost2").textContent = cfg.hosts.second;
    byId("coverSub").textContent = cfg.coverSubtitle;

    byId("mainHeading").textContent = cfg.mainHeading;
    byId("bismillahText").textContent = cfg.greeting.bismillah;
    byId("salutationText").textContent = cfg.greeting.salutation;
    byId("openingText").textContent = cfg.greeting.opening;

    byId("eventDay").textContent = cfg.event.dayName;
    byId("eventDayNumber").textContent = cfg.event.dayNumber;
    byId("eventMonthYear").textContent = cfg.event.monthYear;
    byId("eventTime").textContent = cfg.event.timeText;

    byId("locationHeading").textContent = cfg.location.heading;
    const addrEl = byId("locationLines");
    addrEl.textContent = "";
    cfg.location.lines.forEach((line, idx) => {
      if (idx > 0) addrEl.appendChild(document.createElement("br"));
      addrEl.appendChild(document.createTextNode(line));
    });

    const coords = `${cfg.location.latitude},${cfg.location.longitude}`;
    const zoom = cfg.location.mapZoom || 18;
    byId("mapIframe").src = `https://maps.google.com/maps?q=${encodeURIComponent(
      coords
    )}&z=${encodeURIComponent(zoom)}&output=embed`;
    byId("mapsBtn").href =
      cfg.location.googleMapsUrl ||
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coords)}`;

    byId("closingLine1").textContent = cfg.closing.line1;
    byId("closingAudience").textContent = cfg.closing.audience;
    byId("closingLine2").textContent = cfg.closing.line2;
    byId("closingLine3").textContent = cfg.closing.line3;
    byId("closingThanks").textContent = cfg.closing.thanks;
    byId("closingSalutation").textContent = cfg.closing.salutation;
    byId("closingRegards").textContent = cfg.closing.regards;
    byId("closingHost1").textContent = cfg.hosts.first;
    byId("closingAmp").textContent = cfg.hosts.connector;
    byId("closingHost2").textContent = cfg.hosts.second;

    const waPhone = String(cfg.contact.whatsappNumber || "").replace(/\D/g, "");
    const waLink = byId("waLink");
    const waNumber = byId("waNumber");
    if (waNumber) {
      waNumber.textContent = cfg.contact.displayPhone;
    }
    if (waLink) {
      waLink.href = `https://wa.me/${waPhone}`;
    }

    if (cfg.audio && cfg.audio.src) {
      const audio = byId("bg-music");
      const source = audio.querySelector("source");
      if (source) {
        source.src = cfg.audio.src;
        audio.load();
      }
      if (cfg.audio.title) {
        byId("audioCredit").textContent = cfg.audio.title;
      }
    }
  }

  function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal-zoom, .reveal-fade-up");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("active"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }
        });
      },
      { threshold: 0.14 }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  function setupScrollBlink() {
    const bgOverlay = byId("scroll-blink-overlay");
    let scrollTimeout = null;

    window.addEventListener(
      "scroll",
      () => {
        if (!bgOverlay) return;
        const opacity = (Math.random() * 0.35 + 0.25).toFixed(2);
        bgOverlay.style.opacity = opacity;
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          bgOverlay.style.opacity = "0";
        }, 160);
      },
      { passive: true }
    );
  }

  function setupAudioAndCover() {
    const bgMusic = byId("bg-music");
    const musicBtn = byId("music-btn");
    const iconPlay = byId("music-icon-play");
    const iconMute = byId("music-icon-mute");
    const openBtn = byId("open-btn");
    const cover = byId("cover-overlay");
    const mainContent = byId("main-content");

    let isPlaying = false;

    function updateMusicUI(playing) {
      isPlaying = playing;
      musicBtn.setAttribute("aria-pressed", String(playing));
      if (playing) {
        iconPlay.hidden = false;
        iconMute.hidden = true;
        iconPlay.classList.add("spin-slow");
      } else {
        iconPlay.hidden = true;
        iconMute.hidden = false;
        iconPlay.classList.remove("spin-slow");
      }
    }

    function playAudio() {
      if (!bgMusic) return;
      bgMusic.volume = 0.55;
      bgMusic
        .play()
        .then(() => updateMusicUI(true))
        .catch(() => updateMusicUI(false));
    }

    musicBtn.addEventListener("click", () => {
      if (isPlaying) {
        bgMusic.pause();
        updateMusicUI(false);
      } else {
        playAudio();
      }
    });

    openBtn.addEventListener("click", () => {
      cover.classList.add("cover-hidden");
      mainContent.classList.remove("is-hidden");
      document.body.classList.remove("locked");
      window.scrollTo(0, 0);

      musicBtn.classList.remove("is-hidden");
      playAudio();

      setTimeout(initScrollReveal, 250);
    });
  }

  populateContent();
  setupScrollBlink();
  setupAudioAndCover();
})();
