
(() => {
  "use strict";

  const status = document.getElementById("calendarDataStatus");
  const plotGrid = document.getElementById("plotGrid");
  const januaryGrid = document.getElementById("calendarGrid");
  const plotList = document.getElementById("plotList");
  const januaryList = document.getElementById("calendarList");
  const plotHeroCount = document.getElementById("plotHeroCount");
  const prodHeroCount = document.getElementById("prodHeroCount");

  if (!plotGrid || !januaryGrid) return;

  const plotOverlay = document.getElementById("plotDetailOverlay");
  const januaryOverlay = document.getElementById("calendarDetailOverlay");

  const formatDate = value =>
    new Date(value + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });

  const formatShortDate = value =>
    new Date(value + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });

  const pad = value => String(value).padStart(2, "0");

  const escapeHTML = value =>
    String(value).replace(/[<>&"]/g, character => ({
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;"
    }[character]));

  // Handles episodes supplied as either a string or an array.
  function formatEpisodes(value) {
    if (!value) return "";

    if (Array.isArray(value)) {
      return value.filter(Boolean).join(" · ");
    }

    return String(value).trim();
  }

  function openOverlay(overlay) {
    overlay.classList.add(
      overlay === plotOverlay ? "plot-open" : "is-open"
    );
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeOverlay(overlay) {
    overlay.classList.remove("plot-open", "is-open");
    overlay.setAttribute("aria-hidden", "true");

    if (
      ![plotOverlay, januaryOverlay].some(item =>
        item.classList.contains("plot-open") ||
        item.classList.contains("is-open")
      )
    ) {
      document.body.style.overflow = "";
    }
  }

  function openPlotDetail(item) {
    document.getElementById("plotDetailDate").textContent =
      formatDate(item.date);

    document.getElementById("plotDetailTitle").textContent =
      item.title || "Untitled plot item";

    document.getElementById("plotDetailMeta").textContent = [
      item.episode && `EPISODE / SEQUENCE: ${item.episode}`,
      item.characters && `CHARACTERS: ${item.characters}`,
      item.time && `STORY ORDER: ${item.time}`,
      item.location && `LOCATION: ${item.location}`
    ].filter(Boolean).join("\n");

    document.getElementById("plotDetailDescription").textContent =
      item.description || "No additional plot notes.";

    openOverlay(plotOverlay);
  }

  function openJanuaryDetail(item) {
    document.getElementById("calendarDetailDate").textContent =
      formatDate(item.date);

    document.getElementById("calendarDetailTitle").textContent =
      item.title || "Untitled item";

    const episodes = formatEpisodes(item.episodes);

    document.getElementById("calendarDetailTime").textContent = [
      item.eventType === "facility-conflict"
        ? "FACILITY CONFLICT"
        : "",
      item.time,
      episodes ? `EPISODES / ${episodes}` : ""
    ].filter(Boolean).join("\n");

    document.getElementById("calendarDetailDescription").textContent =
      item.description || "No additional information.";

    document.getElementById("calendarDetailLocation").textContent =
      item.location ? "LOCATION / " + item.location : "";

    openOverlay(januaryOverlay);
  }

  function renderPlot(events) {
    plotGrid.replaceChildren();

    if (plotHeroCount) {
      plotHeroCount.textContent =
        `${String(events.length).padStart(2, "0")} STORY BEATS`;
    }

    const offset = new Date(2027, 1, 1).getDay();

    for (let i = 0; i < offset; i++) {
      const blank = document.createElement("div");
      blank.className = "plot-day plot-empty";
      blank.setAttribute("aria-hidden", "true");
      plotGrid.appendChild(blank);
    }

    for (let day = 1; day <= 28; day++) {
      const date = `2027-02-${pad(day)}`;
      const dayEvents = events.filter(item => item.date === date);

      const cell = document.createElement("div");
      cell.className =
        "plot-day" + (dayEvents.length ? " has-events" : "");

      const top = document.createElement("div");
      top.className = "plot-day-top";

      const number = document.createElement("span");
      number.className = "plot-day-number";
      number.textContent = pad(day);

      top.appendChild(number);
      cell.appendChild(top);

      const list = document.createElement("div");
      list.className = "plot-events";

      dayEvents.forEach(item => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "plot-event";

        const title = document.createElement("span");
        title.className = "plot-event-title";
        title.textContent = item.title || "Untitled plot item";
        button.appendChild(title);

        const metaText = [
          item.episode,
          item.characters
        ].filter(Boolean).join(" · ");

        if (metaText) {
          const meta = document.createElement("span");
          meta.className = "plot-event-meta";
          meta.textContent = metaText;
          button.appendChild(meta);
        }

        button.addEventListener("click", () => openPlotDetail(item));
        list.appendChild(button);
      });

      cell.appendChild(list);
      plotGrid.appendChild(cell);
    }

    if (plotList) {
      plotList.replaceChildren();

      const sorted = [...events].sort((a, b) =>
        (a.date || "").localeCompare(b.date || "")
      );

      if (!sorted.length) {
        const empty = document.createElement("div");
        empty.className = "agenda-empty";
        empty.textContent = "No plot beats recorded.";
        plotList.appendChild(empty);
        return;
      }

      sorted.forEach((item, idx) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "agenda-row agenda-row-plot";

        row.innerHTML = `
          <span class="agenda-date">${escapeHTML(formatShortDate(item.date).toUpperCase())}</span>
          <span class="agenda-main">
            <strong>${escapeHTML(item.title || "Untitled plot item")}</strong>
            <small>${escapeHTML(
              [item.episode, item.location, item.characters]
                .filter(Boolean)
                .join(" · ") || "STORY BEAT"
            )}</small>
          </span>
          <span class="agenda-index">${String(idx + 1).padStart(2, "0")} ↗</span>
        `;

        row.addEventListener("click", () => openPlotDetail(item));
        plotList.appendChild(row);
      });
    }
  }

  function renderJanuary(items, facilityConflicts = []) {
    januaryGrid.replaceChildren();

    // Keep production items and facility conflicts as distinct categories.
    const productionItems = items.map(item => ({
      ...item,
      eventType: "production"
    }));

    const conflictItems = facilityConflicts.map(item => ({
      ...item,
      eventType: "facility-conflict"
    }));

    // Both categories appear in the same calendar and agenda.
    const allJanuaryItems = [
      ...productionItems,
      ...conflictItems
    ];

    if (prodHeroCount) {
      prodHeroCount.textContent =
        `${String(allJanuaryItems.length).padStart(2, "0")} SCHEDULE ITEMS`;
    }

    const offset = new Date(2027, 0, 1).getDay();

    for (let i = 0; i < offset; i++) {
      const blank = document.createElement("div");
      blank.className = "calendar-day is-empty";
      blank.setAttribute("aria-hidden", "true");
      januaryGrid.appendChild(blank);
    }

    for (let day = 1; day <= 31; day++) {
      const date = `2027-01-${pad(day)}`;

      const dayItems = allJanuaryItems.filter(
        item => item.date === date
      );

      const cell = document.createElement("div");
      cell.className =
        "calendar-day" + (dayItems.length ? " has-events" : "");

      const top = document.createElement("div");
      top.className = "calendar-day-top";

      const number = document.createElement("span");
      number.className = "calendar-day-number";
      number.textContent = pad(day);

      top.appendChild(number);
      cell.appendChild(top);

      const list = document.createElement("div");
      list.className = "calendar-events";

      dayItems.forEach(item => {
        const isConflict =
          item.eventType === "facility-conflict";

        const button = document.createElement("button");
        button.type = "button";
        button.className = isConflict
          ? "calendar-event calendar-event-facility-conflict"
          : "calendar-event";

        if (isConflict) {
          const category = document.createElement("span");
          category.className = "calendar-event-category";
          category.textContent = "FACILITY CONFLICT";
          button.appendChild(category);
        }

        const title = document.createElement("span");
        title.className = "calendar-event-title";
        title.textContent = item.title || "Untitled item";
        button.appendChild(title);

        // Episode information appears directly in the calendar.
        const episodes = formatEpisodes(item.episodes);

        if (episodes) {
          const episodeLabel = document.createElement("span");
          episodeLabel.className = "calendar-event-episodes";
          episodeLabel.textContent = episodes;
          button.appendChild(episodeLabel);
        }

        if (item.time) {
          const time = document.createElement("span");
          time.className = "calendar-event-time";
          time.textContent = item.time;
          button.appendChild(time);
        }

        button.addEventListener("click", () =>
          openJanuaryDetail(item)
        );

        list.appendChild(button);
      });

      cell.appendChild(list);
      januaryGrid.appendChild(cell);
    }

    if (januaryList) {
      januaryList.replaceChildren();

      const sorted = [...allJanuaryItems].sort((a, b) =>
        (a.date || "").localeCompare(b.date || "")
      );

      if (!sorted.length) {
        const empty = document.createElement("div");
        empty.className = "agenda-empty";
        empty.textContent = "No production items recorded.";
        januaryList.appendChild(empty);
        return;
      }

      sorted.forEach((item, idx) => {
        const isConflict =
          item.eventType === "facility-conflict";

        const row = document.createElement("button");
        row.type = "button";
        row.className = isConflict
          ? "agenda-row agenda-row-prod agenda-row-facility-conflict"
          : "agenda-row agenda-row-prod";

        const episodes = formatEpisodes(item.episodes);

        const secondaryInfo = [
          item.time,
          item.location,
          episodes ? `EPISODES / ${episodes}` : ""
        ].filter(Boolean).join(" · ");

        const categoryLabel = isConflict
          ? '<span class="agenda-category">FACILITY CONFLICT</span> · '
          : "";

        row.innerHTML = `
          <span class="agenda-date">${escapeHTML(formatShortDate(item.date).toUpperCase())}</span>
          <span class="agenda-main">
            <strong>${escapeHTML(item.title || "Untitled item")}</strong>
            <small>${categoryLabel}${escapeHTML(secondaryInfo || "PRODUCTION")}</small>
          </span>
          <span class="agenda-index">${String(idx + 1).padStart(2, "0")} ↗</span>
        `;

        row.addEventListener("click", () =>
          openJanuaryDetail(item)
        );

        januaryList.appendChild(row);
      });
    }
  }

  // Overlay interactions.
  document.querySelectorAll("[data-plot-close]").forEach(button =>
    button.addEventListener("click", () => closeOverlay(plotOverlay))
  );

  plotOverlay.addEventListener("click", event => {
    if (event.target === plotOverlay) closeOverlay(plotOverlay);
  });

  document.querySelectorAll("[data-calendar-close]").forEach(button =>
    button.addEventListener("click", () => closeOverlay(januaryOverlay))
  );

  januaryOverlay.addEventListener("click", event => {
    if (event.target === januaryOverlay) closeOverlay(januaryOverlay);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeOverlay(plotOverlay);
      closeOverlay(januaryOverlay);
    }
  });

  // Load calendar data.
  fetch("./calendars.json", { cache: "no-store" })
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (
        !data ||
        !Array.isArray(data.plot) ||
        !Array.isArray(data.january)
      ) {
        throw new Error(
          "Expected plot and january arrays in calendars.json."
        );
      }

      const facilityConflicts = Array.isArray(data.facilityConflicts)
        ? data.facilityConflicts
        : [];

      renderPlot(data.plot);
      renderJanuary(data.january, facilityConflicts);

      if (status) {
        status.textContent =
          "TWO TIMELINES + FACILITY CONFLICTS LOADED FROM CALENDARS.JSON · READ-ONLY";
      }
    })
    .catch(error => {
      console.error("Could not load calendars.json", error);

      renderPlot([]);
      renderJanuary([], []);

      if (status) {
        status.textContent =
          "Could not load calendars.json. Preview through a local server or GitHub Pages.";
      }
    });
})();
