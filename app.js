(function () {
  var SLOTS = [
    { key: "world", name: "世界の文字" },
    { key: "japan", name: "日本の漢字" },
    { key: "mine", name: "私の漢字（電子=void?）" },
    { key: "physical", name: "私の漢字（物理=real?）" }
  ];
  var data = (window.KANJI_DATA || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var byDate = {};
  data.forEach(function (d) { byDate[d.date] = d; });
  var dates = data.map(function (d) { return d.date; });

  var state = {
    date: dates.length ? dates[dates.length - 1] : null,
    span: "month",
    cursor: null, // archive cursor: "YYYY-MM" or "YYYY"
    timelineSlot: "world"
  };
  if (state.date) state.cursor = state.date.slice(0, 7);

  function fmt(dateStr) {
    var p = dateStr.split("-");
    return p[0] + "年" + Number(p[1]) + "月" + Number(p[2]) + "日";
  }
  function slotContent(entry, slotKey) {
    // returns {type:'char', value} | {type:'image', value} | {type:'empty'}
    if (!entry) return { type: "empty" };
    var s = entry.slots[slotKey];
    if (!s) return { type: "empty" };
    if (slotKey === "physical") {
      return s.image ? { type: "image", value: "images/" + s.image } : { type: "empty" };
    }
    return s.char ? { type: "char", value: s.char } : { type: "empty" };
  }
  function contentHTML(c) {
    if (c.type === "char") return escapeHTML(c.value);
    if (c.type === "image") return '<img src="' + escapeHTML(c.value) + '" alt="手書きの字">';
    return null;
  }
  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  // ---- day view ----
  var grid = document.getElementById("day-grid");
  function renderDay() {
    var entry = byDate[state.date];
    document.getElementById("current-date").textContent = state.date ? fmt(state.date) : "データがありません";
    document.getElementById("sample-badge").hidden = !(entry && entry.sample);
    document.getElementById("date-picker").value = state.date || "";
    grid.innerHTML = "";
    SLOTS.forEach(function (slot) {
      var c = slotContent(entry, slot.key);
      var html = contentHTML(c);
      var panel = document.createElement("div");
      panel.className = "panel";
      panel.innerHTML = '<p class="slot-name">' + slot.name + "</p>" +
        (html !== null ? '<div class="char">' + html + "</div>" :
          slot.key === "physical" ? '<div class="char">？</div>' : '<div class="empty">未登録</div>');
      panel.addEventListener("click", function () { openDetail(entry, slot); });
      grid.appendChild(panel);
    });
    var idx = dates.indexOf(state.date);
    document.getElementById("prev-day").disabled = idx <= 0;
    document.getElementById("next-day").disabled = idx < 0 || idx >= dates.length - 1;
    document.getElementById("day-note").textContent =
      entry && entry.sample ? "この日はサンプル（架空データ）です。実際の記録ではありません。" : "";
  }
  document.getElementById("prev-day").addEventListener("click", function () {
    var i = dates.indexOf(state.date); if (i > 0) { state.date = dates[i - 1]; renderDay(); }
  });
  document.getElementById("next-day").addEventListener("click", function () {
    var i = dates.indexOf(state.date); if (i >= 0 && i < dates.length - 1) { state.date = dates[i + 1]; renderDay(); }
  });
  document.getElementById("date-picker").addEventListener("change", function (e) {
    if (byDate[e.target.value]) { state.date = e.target.value; renderDay(); }
    else if (e.target.value) { alert("その日の記録はまだありません。"); e.target.value = state.date || ""; }
  });

  // ---- detail ----
  var dialog = document.getElementById("detail");
  function openDetail(entry, slot) {
    if (!entry) return;
    var c = slotContent(entry, slot.key);
    document.getElementById("detail-slot").textContent = slot.name + (entry.sample ? "（サンプル）" : "");
    document.getElementById("detail-date").textContent = fmt(entry.date);
    var html = contentHTML(c);
    document.getElementById("detail-char").innerHTML = html !== null ? html :
      slot.key === "physical" ? "？" : '<span style="font-size:1rem;color:var(--muted);letter-spacing:.3em">未登録</span>';
    var reasonBox = document.getElementById("detail-reason");
    var sourcesBox = document.getElementById("detail-sources");
    var s = entry.slots[slot.key] || {};
    if ((slot.key === "world" || slot.key === "japan") && s.reason) {
      document.getElementById("detail-reason-text").textContent = s.reason;
      reasonBox.hidden = false;
    } else { reasonBox.hidden = true; }
    if ((slot.key === "world" || slot.key === "japan") && s.sources && s.sources.length) {
      var ul = document.getElementById("detail-sources-list");
      ul.innerHTML = "";
      s.sources.forEach(function (src) {
        var li = document.createElement("li");
        if (src.url) {
          var a = document.createElement("a");
          a.href = src.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = src.label;
          li.appendChild(a);
        } else { li.textContent = src.label; }
        ul.appendChild(li);
      });
      sourcesBox.hidden = false;
    } else { sourcesBox.hidden = true; }
    dialog.showModal();
  }
  document.getElementById("detail-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });

  // ---- archive ----
  function renderArchive() {
    var list = document.getElementById("archive-list");
    var label = document.getElementById("archive-label");
    var rows = data.filter(function (d) {
      return state.span === "month" ? d.date.slice(0, 7) === state.cursor : d.date.slice(0, 4) === state.cursor;
    });
    label.textContent = state.span === "month"
      ? state.cursor.slice(0, 4) + "年" + Number(state.cursor.slice(5)) + "月"
      : state.cursor + "年";
    list.innerHTML = "";
    if (!rows.length) { list.innerHTML = '<p class="note">この期間の記録はまだありません。</p>'; return; }
    rows.forEach(function (entry) {
      var row = document.createElement("div");
      row.className = "archive-row";
      var cells = SLOTS.map(function (slot) {
        var c = slotContent(entry, slot.key);
        var html = contentHTML(c);
        var fallback = slot.key === "physical" ? "？" : "—";
        return '<div class="c' + (html === null ? " empty" : "") + '">' + (html !== null ? html : fallback) + "</div>";
      }).join("");
      row.innerHTML = '<div class="d">' + entry.date.slice(5).replace("-", "/") + (entry.sample ? " サンプル" : "") + "</div>" + cells;
      row.addEventListener("click", function () { state.date = entry.date; switchView("day"); renderDay(); });
      list.appendChild(row);
    });
  }
  function shiftCursor(dir) {
    if (state.span === "month") {
      var y = Number(state.cursor.slice(0, 4)), m = Number(state.cursor.slice(5)) + dir;
      if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; }
      state.cursor = y + "-" + String(m).padStart(2, "0");
    } else {
      state.cursor = String(Number(state.cursor) + dir);
    }
    renderArchive();
  }
  document.getElementById("archive-prev").addEventListener("click", function () { shiftCursor(-1); });
  document.getElementById("archive-next").addEventListener("click", function () { shiftCursor(1); });
  document.querySelectorAll(".span-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".span-btn").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      state.span = b.dataset.span;
      state.cursor = state.span === "month" ? (state.date || "2026-12").slice(0, 7) : (state.date || "2026").slice(0, 4);
      renderArchive();
    });
  });

  // ---- timeline ----
  var tlControls = document.getElementById("timeline-controls");
  SLOTS.forEach(function (slot) {
    var b = document.createElement("button");
    b.textContent = slot.name;
    if (slot.key === state.timelineSlot) b.classList.add("active");
    b.addEventListener("click", function () {
      state.timelineSlot = slot.key;
      tlControls.querySelectorAll("button").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      renderTimeline();
    });
    tlControls.appendChild(b);
  });
  function renderTimeline() {
    var list = document.getElementById("timeline-list");
    list.innerHTML = "";
    data.forEach(function (entry) {
      var c = slotContent(entry, state.timelineSlot);
      var html = contentHTML(c);
      if (html === null) return;
      var item = document.createElement("div");
      item.className = "timeline-item";
      item.innerHTML = '<div class="c">' + html + '</div><div class="d">' + entry.date + (entry.sample ? " サンプル" : "") + "</div>";
      item.addEventListener("click", function () {
        var slot = SLOTS.find(function (s) { return s.key === state.timelineSlot; });
        openDetail(entry, slot);
      });
      list.appendChild(item);
    });
    if (!list.children.length) list.innerHTML = '<p class="note">まだ登録がありません。</p>';
  }

  // ---- view switching ----
  function switchView(name) {
    document.querySelectorAll(".view-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.view === name);
    });
    ["day", "archive", "timeline", "about"].forEach(function (v) {
      document.getElementById("view-" + v).hidden = v !== name;
    });
    if (name === "archive") renderArchive();
    if (name === "timeline") renderTimeline();
  }
  document.querySelectorAll(".view-btn").forEach(function (b) {
    b.addEventListener("click", function () { switchView(b.dataset.view); });
  });

  renderDay();
})();
