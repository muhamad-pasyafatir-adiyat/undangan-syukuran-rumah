(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG;
  if (!cfg) {
    console.error("INVITATION_CONFIG tidak ditemukan. Pastikan config.js dimuat sebelum script.js.");
    return;
  }

  const STORAGE_KEY = "syukuran_rumah_wishes_v2";
  let toastTimer = null;

  const qs = (sel) => document.querySelector(sel);
  const qsa = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(message) {
    const toast = qs("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-shown");
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast("Gagal menyalin. Silakan salin secara manual.");
      }
      document.body.removeChild(textarea);
    }
  }

  function getGuestNameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("to") || params.get("nama") || params.get("guest") || "";
    const cleaned = raw.trim().slice(0, 80);
    return cleaned || cfg.defaultGuestName;
  }

  function setTextFields() {
    document.title = cfg.meta.pageTitle;

    const fieldMap = {
      labelAtas: cfg.meta.labelAtas,
      headline: cfg.meta.headline,
      hostDisplay: cfg.meta.hostDisplay,
      hostFullNames: cfg.meta.hostFullNames,
      hostClosing: cfg.meta.hostClosing,
      bismillah: cfg.greeting.bismillah || "",
      salutation: cfg.greeting.salutation,
      opening: cfg.greeting.opening,
      quoteArabic: cfg.greeting.quoteArabic || "",
      quote: cfg.greeting.quote,
      quoteSource: cfg.greeting.quoteSource,
      closing: cfg.greeting.closing,
      closingSalutation: cfg.greeting.closingSalutation,
    };

    qsa("[data-field]").forEach((el) => {
      const key = el.dataset.field;
      if (fieldMap[key] !== undefined) {
        el.textContent = fieldMap[key];
      }
    });

    // Foto hero opsional
    if (cfg.meta.heroImage) {
      const heroMedia = qs("#heroMedia");
      const heroImg = qs("#heroImage");
      heroImg.src = cfg.meta.heroImage;
      heroImg.alt = cfg.meta.hostDisplay;
      heroMedia.hidden = false;
    }

    // Sembunyikan blok Arab bila dikosongkan
    const bismillahEl = qs('[data-field="bismillah"]');
    if (bismillahEl) bismillahEl.hidden = !cfg.greeting.bismillah;
    const quoteArabicEl = qs('[data-field="quoteArabic"]');
    if (quoteArabicEl) quoteArabicEl.hidden = !cfg.greeting.quoteArabic;

    // Banner draft mode
    const draftBanner = qs("#draftBanner");
    if (cfg.isDraftMode && draftBanner) {
      const draftText = qs("#draftBannerText");
      if (draftText && cfg.draftBannerText) draftText.textContent = cfg.draftBannerText;
      draftBanner.hidden = false;
      document.body.classList.add("has-draft-banner");
      qs("#draftDismiss").addEventListener("click", () => {
        draftBanner.hidden = true;
        document.body.classList.remove("has-draft-banner");
      });
    }

    // Nama tamu di sampul & auto-fill RSVP jika datang dari link personal
    const guestName = getGuestNameFromUrl();
    qs("#guestName").textContent = guestName;
    if (guestName !== cfg.defaultGuestName) {
      qs("#rsvpName").value = guestName;
    }

    // Jadwal
    const fullDateText = `${cfg.event.dayName}, ${cfg.event.dateText}`;
    qs("#coverDate").textContent = fullDateText;
    qs("#heroDateLine").textContent = `${fullDateText} • ${cfg.event.timeText}`;
    qs("#eventDay").textContent = cfg.event.dayName;
    qs("#eventDate").textContent = cfg.event.dateText;
    qs("#eventTime").textContent = cfg.event.timeText;
    qs("#eventDressCode").textContent = `Dress code: ${cfg.event.dressCode}`;
    qs("#rsvpDeadlineText").textContent = cfg.contact.rsvpDeadline;

    // Kontak penutup
    qs("#contactPerson").textContent = cfg.contact.contactPerson;
    const phone = sanitizePhone(cfg.contact.whatsappNumber);
    const phoneWrap = qs("#contactPhoneWrap");
    const waLink = qs("#contactWaLink");
    if (phone) {
      waLink.textContent = cfg.contact.displayPhone;
      waLink.href = `https://wa.me/${phone}`;
      phoneWrap.hidden = false;
    } else {
      phoneWrap.hidden = true;
    }
  }

  function sanitizePhone(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function setupCover() {
    const cover = qs("#cover");
    const openBtn = qs("#openInviteBtn");

    openBtn.addEventListener("click", () => {
      cover.classList.add("is-opened");
      document.body.classList.remove("cover-locked");
      window.scrollTo({ top: 0, behavior: "smooth" });
      triggerReveals();
    });
  }

  function triggerReveals() {
    const targets = qsa(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setupCountdown() {
    const startMs = new Date(cfg.event.startISO).getTime();
    const endMs = new Date(cfg.event.endISO).getTime();
    const statusEl = qs("#countdownStatus");
    const countdownEl = qs("#countdown");

    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function update() {
      const now = Date.now();
      if (Number.isNaN(startMs)) {
        countdownEl.hidden = true;
        return;
      }

      if (now >= startMs && now <= endMs) {
        qs("#cdDays").textContent = "00";
        qs("#cdHours").textContent = "00";
        qs("#cdMinutes").textContent = "00";
        qs("#cdSeconds").textContent = "00";
        statusEl.textContent = "Acara sedang berlangsung hari ini.";
        statusEl.hidden = false;
        return;
      }

      if (now > endMs) {
        countdownEl.hidden = true;
        statusEl.textContent = "Acara telah selesai. Terima kasih atas kehadiran dan doanya.";
        statusEl.hidden = false;
        return;
      }

      const diff = startMs - now;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      qs("#cdDays").textContent = pad(days);
      qs("#cdHours").textContent = pad(hours);
      qs("#cdMinutes").textContent = pad(minutes);
      qs("#cdSeconds").textContent = pad(seconds);
    }

    update();
    setInterval(update, 1000);
  }

  function formatUtcForCalendar(isoString) {
    const date = new Date(isoString);
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  function escapeIcs(text) {
    return String(text || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function setupCalendarButtons() {
    const startUtc = formatUtcForCalendar(cfg.event.startISO);
    const endUtc = formatUtcForCalendar(cfg.event.endISO);
    const details = `${cfg.greeting.opening}\nPatokan: ${cfg.location.landmark}`;
    const location = `${cfg.location.placeName}, ${cfg.location.address}`;

    const gcalParams = new URLSearchParams({
      action: "TEMPLATE",
      text: cfg.event.title,
      dates: `${startUtc}/${endUtc}`,
      details,
      location,
    });

    qs("#googleCalBtn").href = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;

    qs("#downloadIcsBtn").addEventListener("click", () => {
      const icsLines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Undangan Syukuran Rumah//ID",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        `UID:${Date.now()}@syukuran-rumah`,
        `DTSTAMP:${formatUtcForCalendar(new Date().toISOString())}`,
        `DTSTART:${startUtc}`,
        `DTEND:${endUtc}`,
        `SUMMARY:${escapeIcs(cfg.event.title)}`,
        `DESCRIPTION:${escapeIcs(details)}`,
        `LOCATION:${escapeIcs(location)}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "syukuran-rumah.ics";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast("File kalender (.ics) diunduh.");
    });
  }

  function renderRundown() {
    const list = qs("#rundownList");
    list.innerHTML = "";
    cfg.rundown.forEach((item) => {
      const li = document.createElement("li");

      const time = document.createElement("span");
      time.className = "tl-time";
      time.textContent = item.time;

      const title = document.createElement("p");
      title.className = "tl-title";
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.className = "tl-desc";
      desc.textContent = item.desc;

      li.append(time, title, desc);
      list.appendChild(li);
    });
  }

  function setupLocation() {
    const {
      latitude,
      longitude,
      mapZoom,
      mapQuery,
      placeName,
      address,
      landmark,
      parkingNote,
      googleMapsUrl,
    } = cfg.location;
    const coords = `${latitude}, ${longitude}`;
    const zoom = mapZoom || 16;
    const embedQuery = mapQuery || coords;

    qs("#locationName").textContent = placeName;
    qs("#locationAddress").textContent = address;
    qs("#locationLandmark").textContent = landmark;
    qs("#locationParking").textContent = parkingNote;
    qs("#coordText").textContent = mapQuery ? `${coords} (perkiraan kawasan)` : coords;

    // Google Maps embed tanpa API key (memprioritaskan nama cluster bila mapQuery diisi)
    qs("#mapIframe").src = `https://maps.google.com/maps?q=${encodeURIComponent(
      embedQuery
    )}&z=${encodeURIComponent(zoom)}&output=embed`;

    const gmapsHref =
      googleMapsUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(embedQuery)}`;
    qs("#gmapsNavBtn").href = gmapsHref;
    qs("#wazeNavBtn").href = `https://waze.com/ul?ll=${encodeURIComponent(coords)}&navigate=yes`;

    qs("#copyAddressBtn").addEventListener("click", () => {
      copyText(`${placeName}\n${address}`, "Alamat berhasil disalin.");
    });

    qs("#copyCoordsBtn").addEventListener("click", () => {
      copyText(coords, "Koordinat berhasil disalin.");
    });
  }

  function renderNotes() {
    const grid = qs("#notesGrid");
    grid.innerHTML = "";
    cfg.notes.forEach((note) => {
      const card = document.createElement("article");
      card.className = "note-card";

      const title = document.createElement("h3");
      title.textContent = note.label;

      const text = document.createElement("p");
      text.textContent = note.value;

      card.append(title, text);
      grid.appendChild(card);
    });
  }

  function renderDigitalGift() {
    if (!cfg.digitalGift || !cfg.digitalGift.enabled) return;

    const section = qs("#hadiah");
    section.hidden = false;
    qs("#giftTitle").textContent = cfg.digitalGift.title;
    qs("#giftDesc").textContent = cfg.digitalGift.description;

    const list = qs("#giftList");
    list.innerHTML = "";
    cfg.digitalGift.accounts.forEach((acc) => {
      const item = document.createElement("div");
      item.className = "gift-item";

      const bank = document.createElement("p");
      bank.className = "gift-bank";
      bank.textContent = acc.bank;

      const num = document.createElement("p");
      num.className = "gift-number";
      num.textContent = acc.accountNumber;

      const holder = document.createElement("p");
      holder.className = "gift-holder";
      holder.textContent = `a.n. ${acc.accountHolder}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-outline";
      btn.textContent = "Salin Nomor Rekening";
      btn.addEventListener("click", () => {
        copyText(acc.accountNumber, `Nomor rekening ${acc.bank} disalin.`);
      });

      item.append(bank, num, holder, btn);
      list.appendChild(item);
    });
  }

  function loadWishes() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(stored) && stored.length > 0) {
        return stored;
      }
    } catch {
      // Abaikan error storage
    }
    return Array.isArray(cfg.initialWishes) ? [...cfg.initialWishes] : [];
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Abaikan jika browser membatasi storage
    }
  }

  function renderWishes(wishes) {
    const list = qs("#wishesList");
    const countEl = qs("#wishesCount");
    const statsEl = qs("#wishesStats");

    list.innerHTML = "";
    countEl.textContent = `${wishes.length} ucapan`;

    const totalHadir = wishes
      .filter((w) => w.status === "Hadir")
      .reduce((acc, w) => acc + (Number(w.guests) || 1), 0);
    const totalRagu = wishes.filter((w) => w.status === "Masih Ragu").length;

    statsEl.innerHTML = "";
    const hadirPill = document.createElement("span");
    hadirPill.className = "stat-pill hadir";
    hadirPill.textContent = `${totalHadir} tamu hadir`;
    statsEl.appendChild(hadirPill);

    if (totalRagu > 0) {
      const raguPill = document.createElement("span");
      raguPill.className = "stat-pill";
      raguPill.textContent = `${totalRagu} masih ragu`;
      statsEl.appendChild(raguPill);
    }

    if (wishes.length === 0) {
      const empty = document.createElement("li");
      empty.className = "wishes-empty";
      empty.textContent = "Belum ada ucapan. Jadilah yang pertama mengirim doa untuk rumah baru ini.";
      list.appendChild(empty);
      return;
    }

    wishes.forEach((wish) => {
      const li = document.createElement("li");
      li.className = "wish-item";

      const top = document.createElement("div");
      top.className = "wish-top";

      const name = document.createElement("p");
      name.className = "wish-name";
      name.textContent = wish.name;

      const badge = document.createElement("span");
      badge.className = "wish-badge";
      if (wish.status === "Hadir") badge.classList.add("hadir");
      if (wish.status === "Tidak Hadir") badge.classList.add("tidak");
      badge.textContent = wish.status === "Hadir" ? `Hadir (${wish.guests || 1})` : wish.status;

      top.append(name, badge);

      const text = document.createElement("p");
      text.className = "wish-text";
      text.textContent = wish.message || "Mengirim doa terbaik untuk rumah baru Anda.";

      const meta = document.createElement("p");
      meta.className = "wish-meta";
      meta.textContent = wish.createdAt || "";

      li.append(top, text, meta);
      list.appendChild(li);
    });
  }

  function setupRsvp() {
    let wishes = loadWishes();
    renderWishes(wishes);

    const form = qs("#rsvpForm");
    const errorEl = qs("#formError");
    const statusSelect = qs("#rsvpStatus");
    const guestsInput = qs("#rsvpGuests");

    statusSelect.addEventListener("change", () => {
      const disabled = statusSelect.value === "Tidak Hadir";
      guestsInput.disabled = disabled;
      if (disabled) guestsInput.value = "0";
      else if (Number(guestsInput.value) < 1) guestsInput.value = "1";
    });

    function readAndValidate() {
      const name = qs("#rsvpName").value.trim();
      const status = statusSelect.value;
      const guests = status === "Tidak Hadir" ? 0 : Math.max(1, Number(guestsInput.value) || 1);
      const message = qs("#rsvpMessage").value.trim();

      if (!name) {
        errorEl.textContent = "Mohon isi nama lengkap Anda terlebih dahulu.";
        errorEl.hidden = false;
        qs("#rsvpName").focus();
        return null;
      }

      errorEl.hidden = true;
      return { name, status, guests, message };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readAndValidate();
      if (!data) return;

      const createdAt = new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());

      wishes = [{ ...data, createdAt }, ...wishes];
      saveWishes(wishes);
      renderWishes(wishes);

      qs("#rsvpMessage").value = "";
      showToast("Terima kasih, ucapan & konfirmasi tersimpan.");
    });

    qs("#sendWaBtn").addEventListener("click", () => {
      const data = readAndValidate();
      if (!data) return;

      const phone = sanitizePhone(cfg.contact.whatsappNumber);
      if (!phone) {
        showToast("Nomor WhatsApp belum diisi. Silakan atur di config.js.");
        return;
      }

      const guestLine =
        data.status === "Tidak Hadir" ? "" : `\nJumlah tamu: ${data.guests} orang`;
      const messageLine = data.message ? `\nUcapan/doa: ${data.message}` : "";
      const text = `Assalamu'alaikum ${cfg.contact.contactPerson},\nSaya ingin mengonfirmasi kehadiran untuk acara *${cfg.event.title}*.\n\nNama: ${data.name}\nKehadiran: ${data.status}${guestLine}${messageLine}\n\nJazakumullahu khairan.`;

      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    });
  }

  function setupShareGenerator() {
    const input = qs("#shareGuestInput");
    const preview = qs("#sharePreview");
    const btn = qs("#copyInviteLinkBtn");

    function buildUrl() {
      const base = window.location.href.split("?")[0].split("#")[0];
      const name = input.value.trim();
      if (!name) return base;
      return `${base}?to=${encodeURIComponent(name)}`;
    }

    function updatePreview() {
      preview.textContent = `Pratinjau tautan: ${buildUrl()}`;
    }

    input.addEventListener("input", updatePreview);
    btn.addEventListener("click", () => {
      copyText(buildUrl(), "Tautan undangan personal disalin.");
    });

    updatePreview();
  }

  function init() {
    setTextFields();
    setupCover();
    setupCountdown();
    setupCalendarButtons();
    renderRundown();
    setupLocation();
    renderNotes();
    renderDigitalGift();
    setupRsvp();
    setupShareGenerator();
  }

  init();
})();
