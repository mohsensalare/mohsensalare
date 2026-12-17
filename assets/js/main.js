(function () {
  "use strict";

  var root = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  var langBtn = document.getElementById("langBtn");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  var SUN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var MOON_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  // ---- COOKIES & STORAGE HELPERS -----------------------------------------
  function getCookie(name) {
    var m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    if (m) return decodeURIComponent(m[1]);
    try { return localStorage.getItem(name) || ""; } catch (e) { return ""; }
  }

  function setCookie(name, value) {
    var secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = name + "=" + encodeURIComponent(value) + "; Path=/; Max-Age=31536000; SameSite=Lax" + secure;
    try { localStorage.setItem(name, value); } catch (e) {}
  }

  function clearCookie(name) {
    document.cookie = name + "=; Path=/; Max-Age=0; SameSite=Lax";
    try { localStorage.removeItem(name); } catch (e) {}
  }

  function isLocalhost() {
    return location.hostname === "127.0.0.1" || location.hostname === "localhost";
  }

  // ---- LANGUAGE STATE, IRAN IP CHECK & 3s SECRET HOLD --------------------
  var currentLang = "en";

  function uiStr() {
    var i18n = window.__msI18n;
    return (i18n && i18n.strings && i18n.strings[currentLang]) || (i18n && i18n.strings.en) || {};
  }

  function isDark() { return root.getAttribute("data-theme") === "dark"; }

  function syncThemeUI() {
    var dark = isDark();
    var s = uiStr();
    if (themeBtn) {
      themeBtn.innerHTML = dark ? SUN_ICON : MOON_ICON;
      themeBtn.setAttribute("aria-label", dark ? (s.themeToLight || "Switch to light theme") : (s.themeToDark || "Switch to dark theme"));
    }
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#0e1014" : "#ffffff");
  }

  function toggleTheme() {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeUI();
  }

  function unlockLangButton() {
    root.setAttribute("data-ir", "1");
    if (langBtn) langBtn.hidden = false;
  }

  function setLanguage(lang, persist) {
    currentLang = lang === "fa" ? "fa" : "en";
    if (persist) setCookie("ms_lang", currentLang);
    if (window.__msI18n && window.__msI18n.apply) {
      window.__msI18n.apply(currentLang);
    }
    syncThemeUI();
    syncAiStateText();
    syncCommandLabels();
  }

  function fetchCountryCode(url, pick) {
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 3000) : null;
    return fetch(url, { signal: controller ? controller.signal : undefined, cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        if (timer) clearTimeout(timer);
        return String(pick(data) || "").toUpperCase();
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
  }

  function detectIranIpIfNeeded() {
    // Already marked as Iran visitor in cookie: button stays permanently visible
    if (getCookie("ms_ir") === "1") {
      unlockLangButton();
      return;
    }

    // Localhost-only test helper (?test_ir=1)
    if (isLocalhost() && location.search.indexOf("test_ir=1") !== -1) {
      setCookie("ms_ir", "1");
      unlockLangButton();
      if (!getCookie("ms_lang")) setLanguage("fa", false);
      return;
    }

    fetchCountryCode("https://api.country.is/", function (d) { return d && d.country; })
      .catch(function () {
        return fetchCountryCode("https://get.geojs.io/v1/ip/country.json", function (d) { return d && d.country; });
      })
      .catch(function () {
        return fetchCountryCode("https://ipwho.is/?fields=country_code", function (d) { return d && d.country_code; });
      })
      .then(function (cc) {
        if (cc === "IR") {
          setCookie("ms_ir", "1");
          unlockLangButton();
          var saved = getCookie("ms_lang");
          if (saved !== "en" && currentLang !== "fa") {
            setLanguage("fa", false);
          }
        }
      })
      .catch(function () { /* Stay in English silently if GeoIP unavailable */ });
  }

  // Secret 3-second hold on theme button toggles language even without Iran IP
  var holdTimer = null;
  var suppressThemeClick = false;
  var holdStartX = 0;
  var holdStartY = 0;

  function cancelHold() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      cancelHold();
      suppressThemeClick = false;
      holdStartX = e.clientX;
      holdStartY = e.clientY;
      holdTimer = setTimeout(function () {
        holdTimer = null;
        suppressThemeClick = true;
        var nextLang = currentLang === "fa" ? "en" : "fa";
        setLanguage(nextLang, true);
        themeBtn.classList.add("secret-fired");
        if (navigator.vibrate) { try { navigator.vibrate(25); } catch (err) {} }
        setTimeout(function () { themeBtn.classList.remove("secret-fired"); }, 450);
      }, 3000);
    });

    themeBtn.addEventListener("pointermove", function (e) {
      if (!holdTimer) return;
      if (Math.abs(e.clientX - holdStartX) > 12 || Math.abs(e.clientY - holdStartY) > 12) {
        cancelHold();
      }
    });

    themeBtn.addEventListener("pointerup", cancelHold);
    themeBtn.addEventListener("pointerleave", cancelHold);
    themeBtn.addEventListener("pointercancel", cancelHold);
    themeBtn.addEventListener("contextmenu", function (e) {
      if (holdTimer || suppressThemeClick) e.preventDefault();
    });

    themeBtn.addEventListener("click", function (e) {
      if (suppressThemeClick) {
        e.preventDefault();
        suppressThemeClick = false;
        return;
      }
      toggleTheme();
    });
  }

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      setLanguage(currentLang === "fa" ? "en" : "fa", true);
    });
  }

  // ---- CASE STUDY TABS ---------------------------------------------------
  var labTablist = document.querySelector(".lab-tabs");
  var labTabs = labTablist ? Array.prototype.slice.call(labTablist.querySelectorAll('[role="tab"]')) : [];
  function selectLabTab(tab, focus) {
    if (!tab) return;
    labTabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.setAttribute("tabindex", on ? "0" : "-1");
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  }
  labTabs.forEach(function (tab, idx) {
    tab.setAttribute("tabindex", tab.getAttribute("aria-selected") === "true" ? "0" : "-1");
    tab.addEventListener("click", function () { selectLabTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var dir = e.key === "ArrowRight" ? 1 : -1;
        selectLabTab(labTabs[(idx + dir + labTabs.length) % labTabs.length], true);
      }
    });
  });

  function openDecision() {
    var decision = document.getElementById(location.hash.slice(1));
    if (decision && decision.matches(".decisions details")) decision.open = true;
  }
  openDecision();
  window.addEventListener("hashchange", openDecision);
  document.querySelectorAll(".services a").forEach(function (link) {
    link.addEventListener("click", function () {
      var target = document.getElementById(link.hash.slice(1));
      if (target && target.matches("details")) target.open = true;
    });
  });
  var demoLink = document.querySelector(".demo-link");
  if (demoLink) demoLink.addEventListener("click", function () {
    selectLabTab(document.getElementById("lab-tab-ai"), false);
    setAiCase("grounded");
  });

  document.querySelectorAll('a[href="#lab"]:not(.demo-link)').forEach(function (link) {
    link.addEventListener("click", function () {
      selectLabTab(document.getElementById("lab-tab-api"), false);
    });
  });

  // ---- DEMO B: AI GUARDRAIL TESTER ---------------------------------------
  var aiBtns = Array.prototype.slice.call(document.querySelectorAll("[data-ai-case]"));
  var aiGrounded = document.getElementById("aiCaseGrounded");
  var aiHallucinated = document.getElementById("aiCaseHallucinated");
  var aiBadge = document.getElementById("aiBadge");

  var approveBtn = document.getElementById("approveBtn");
  var revertBtn = document.getElementById("revertBtn");
  var approvalState = document.getElementById("approvalState");
  var listingStatus = document.getElementById("listingStatus");
  var approved = false;
  var aiTouched = false;
  var aiMode = "grounded";

  function syncAiStateText() {
    if (!aiBadge) return;
    var s = uiStr();
    var grounded = aiMode === "grounded";
    aiBadge.textContent = grounded
      ? (approved ? (s.aiApplied || "EDIT APPLIED") : (s.aiReady || "READY FOR REVIEW"))
      : (s.aiBlocked || "NO SOURCE MATCH");
    aiBadge.className = "health-badge " + (grounded ? "is-ok" : "is-err");
    if (approvalState) {
      approvalState.textContent = approved
        ? (s.aiSaved || "Q2 2027 saved · change logged")
        : (aiTouched ? (s.aiRestored || "Q4 2026 restored · pending review") : (s.aiPending || "Pending staff sign-off"));
      approvalState.className = "approval-state " + (approved ? "is-done" : "is-wait");
    }
    if (listingStatus) {
      listingStatus.textContent = approved ? (s.aiUpdated || "Updated") : (s.aiAwaiting || "Awaiting staff");
      listingStatus.parentElement.className = "ps " + (approved ? "is-pass" : "is-gate");
    }
  }

  function setAiCase(mode) {
    aiMode = mode === "hallucinated" ? "hallucinated" : "grounded";
    if (!aiBadge) return;
    var grounded = aiMode === "grounded";
    aiBtns.forEach(function (b) {
      var selected = b.getAttribute("data-ai-case") === aiMode;
      b.classList.toggle("is-on", selected);
      b.setAttribute("aria-pressed", String(selected));
    });
    aiGrounded.hidden = !grounded;
    aiHallucinated.hidden = grounded;
    syncAiStateText();
  }

  aiBtns.forEach(function (b) {
    b.addEventListener("click", function () { setAiCase(b.getAttribute("data-ai-case")); });
  });

  function updateListing(apply) {
    aiTouched = true;
    approved = apply;
    approveBtn.hidden = apply;
    revertBtn.hidden = !apply;
    setAiCase("grounded");
    (apply ? revertBtn : approveBtn).focus({ preventScroll: true });
  }
  if (approveBtn && revertBtn) {
    approveBtn.addEventListener("click", function () { updateListing(true); });
    revertBtn.addEventListener("click", function () { updateListing(false); });
  }

  // ---- COPY EMAIL --------------------------------------------------------
  function copyEmail(feedbackEl) {
    var email = "mohsensalare@gmail.com";
    var done = function () {
      if (!feedbackEl) return;
      var orig = feedbackEl.textContent;
      feedbackEl.textContent = uiStr().copied || "Copied!";
      setTimeout(function () { feedbackEl.textContent = orig; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, function () {});
    }
  }

  var copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () { copyEmail(copyBtn); });
  }

  // ---- ⌘K COMMAND PALETTE ------------------------------------------------
  var cmdBackdrop = document.getElementById("cmdBackdrop");
  var cmdInput = document.getElementById("cmdInput");
  var cmdList = document.getElementById("cmdList");
  var cmdOpenBtn = document.getElementById("cmdOpenBtn");

  var commands = [
    { label: "Kotook API performance", hint: "Case study", run: function () {
      selectLabTab(document.getElementById("lab-tab-api"), false);
      scrollToId("lab");
    }},
    { label: "Review an unsupported price", hint: "AI example", run: function () {
      var tab = document.getElementById("lab-tab-ai");
      if (tab) selectLabTab(tab, false);
      setAiCase("hallucinated");
      scrollToId("lab");
    }},
    { label: "Jump to Experience", hint: "Section", run: function () { scrollToId("work"); } },
    { label: "Jump to Products", hint: "Section", run: function () { scrollToId("projects"); } },
    { label: "Engineering & AI approach", hint: "Section", run: function () { scrollToId("ai-systems"); } },
    { label: "Jump to Open source", hint: "Section", run: function () { scrollToId("opensource"); } },
    { label: "Jump to AI Star 2024 Award", hint: "Section", run: function () { scrollToId("recognition"); } },
    { label: "Read: Why your database is choking", hint: "11 min", run: function () { window.location.href = "blog/why-your-database-is-choking.html"; } },
    { label: "Read: Why Kafka is fast", hint: "8 min", run: function () { window.location.href = "blog/why-kafka-is-fast.html"; } },
    { label: "Copy email (mohsensalare@gmail.com)", hint: "Clipboard", run: function () { copyEmail(copyBtn); } },
    { label: "Open Résumé PDF", hint: "PDF ↗", run: function () { window.open("assets/MohsenSalari-Resume.pdf", "_blank", "noopener"); } },
    { label: "Open GitHub profile", hint: "External ↗", run: function () { window.open("https://github.com/mohsensalare", "_blank", "noopener"); } },
    { label: "Open LinkedIn profile", hint: "External ↗", run: function () { window.open("https://www.linkedin.com/in/mohsensalare", "_blank", "noopener"); } },
    { label: "Toggle light / dark theme", hint: "Theme", run: function () { toggleTheme(); } }
  ];

  function syncCommandLabels() {
    var list = uiStr().commands;
    if (!list) return;
    commands.forEach(function (cmd, idx) {
      if (list[idx]) {
        cmd.label = list[idx].label;
        cmd.hint = list[idx].hint;
      }
    });
  }

  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  var filtered = commands.slice();
  var selectedIdx = 0;

  function renderCmdList() {
    if (!cmdList) return;
    if (!filtered.length) {
      cmdList.innerHTML = '<li class="cmd-empty">' + (uiStr().cmdEmpty || "No matching commands") + '</li>';
      return;
    }
    cmdList.innerHTML = filtered.map(function (c, i) {
      return '<li class="cmd-item' + (i === selectedIdx ? " is-selected" : "") + '" role="option" data-ci="' + i + '">' +
        c.label + '<span>' + c.hint + '</span></li>';
    }).join("");
    cmdList.querySelectorAll(".cmd-item").forEach(function (li) {
      li.addEventListener("click", function () {
        var idx = Number(li.getAttribute("data-ci"));
        runCmd(idx);
      });
    });
  }

  function runCmd(idx) {
    var cmd = filtered[idx];
    closeCmd();
    if (cmd && cmd.run) cmd.run();
  }

  function openCmd() {
    if (!cmdBackdrop || !cmdInput) return;
    cmdBackdrop.classList.add("open");
    cmdBackdrop.setAttribute("aria-hidden", "false");
    cmdInput.value = "";
    filtered = commands.slice();
    selectedIdx = 0;
    renderCmdList();
    setTimeout(function () { cmdInput.focus(); }, 10);
  }

  function closeCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove("open");
    cmdBackdrop.setAttribute("aria-hidden", "true");
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener("click", openCmd);
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener("click", function (e) {
      if (e.target === cmdBackdrop) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", function () {
      var q = cmdInput.value.trim().toLowerCase();
      filtered = commands.filter(function (c) {
        return c.label.toLowerCase().indexOf(q) !== -1 || c.hint.toLowerCase().indexOf(q) !== -1;
      });
      selectedIdx = 0;
      renderCmdList();
    });
    cmdInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) { selectedIdx = (selectedIdx + 1) % filtered.length; renderCmdList(); }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) { selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length; renderCmdList(); }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered.length) runCmd(selectedIdx);
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains("open")) closeCmd();
      else openCmd();
    } else if (e.key === "Escape") {
      if (cmdBackdrop && cmdBackdrop.classList.contains("open")) closeCmd();
      if (lightbox && lightbox.classList.contains("open")) closeLightbox();
    }
  });

  // ---- LIGHTBOX ----------------------------------------------------------
  var lightbox = document.getElementById("lightbox");
  var lbImg = lightbox ? lightbox.querySelector("img") : null;
  var lbCaption = document.getElementById("lightboxCaption");
  var lbClose = document.getElementById("lightboxClose");

  var previewTrigger;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    if (previewTrigger) previewTrigger.focus({ preventScroll: true });
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (lightbox && lbImg) {
    document.querySelectorAll(".ev-thumb, .shot").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        if (!img) return;
        previewTrigger = btn;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        if (lbCaption) lbCaption.textContent = btn.getAttribute("data-caption") || img.alt;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        if (lbClose) lbClose.focus();
      });
    });
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // ---- INITIALIZE LANGUAGE & IP CHECK ------------------------------------
  if (isLocalhost() && location.search.indexOf("test_reset=1") !== -1) {
    clearCookie("ms_ir");
    clearCookie("ms_lang");
    root.removeAttribute("data-ir");
  }

  var initialIr = getCookie("ms_ir") === "1";
  var savedLang = getCookie("ms_lang");
  if (initialIr) unlockLangButton();

  var startLang = (savedLang === "fa" || savedLang === "en") ? savedLang : (initialIr ? "fa" : "en");
  setAiCase("grounded");
  if (startLang === "fa") {
    setLanguage("fa", false);
  } else {
    syncThemeUI();
  }

  detectIranIpIfNeeded();
})();
