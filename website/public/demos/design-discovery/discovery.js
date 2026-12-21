// Shared offline picker. The host supplies trusted local markup for each preview.
function discover({ subject, context, style, options, traits, render, example }) {
  const app = document.getElementById("discovery");
  const byId = (id) => document.getElementById(id);
  const escapeText = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const icon = (path) =>
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    path +
    '"/></svg>';
  const next = icon("M4 12H20M14 6L20 12L14 18");
  const back = icon("M20 12H4M10 6L4 12L10 18");
  const moon = icon("M21 13A9 9 0 0 1 11 3A8 8 0 0 0 21 13Z");
  const sun = icon(
    "M16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12 M12 2V4 M12 20V22 M2 12H4 M20 12H22M5 5L6.5 6.5M17.5 17.5L19 19M5 19L6.5 17.5M17.5 6.5L19 5",
  );
  const brand = Array.from(
    { length: 12 },
    (_, i) => '<ellipse rx="2.3" ry="8.4" cy="-7.4" transform="rotate(' + 30 * i + ')"/>',
  ).join("");
  let base,
    selected,
    note = "";
  // Keep edits with their own combination for the lifetime of this page.
  const drafts = new Map();
  const draftKey = () => JSON.stringify([base.id, selected]);
  let initial = true;
  app.innerHTML = `<header class="dd-head"><div class="dd-brand"><svg width="29" height="29" viewBox="-16 -16 32 32" fill="currentColor" aria-hidden="true">${brand}</svg>PeaceDesigns <span>Design discovery</span></div>
    <div class="dd-actions"><button id="restart">Start over</button><button id="theme" aria-label="Dark mode" aria-pressed="false">${moon}</button></div></header>
    <main id="stage"></main>
    <footer class="dd-foot"><span>Local preview · Nothing is saved automatically</span>${example ? `<a href="${escapeText(example.href)}">${escapeText(example.label)} ${next}</a>` : ""}</footer>`;
  const stage = byId("stage");
  byId("theme").onclick = (event) => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    event.currentTarget.setAttribute("aria-pressed", dark);
    event.currentTarget.innerHTML = dark ? sun : moon;
  };
  byId("restart").onclick = () => {
    base = selected = undefined;
    drafts.clear();
    note = "";
    choose();
  };
  function show(title, sub, content, previous, label) {
    stage.innerHTML = `<div class="dd-intro"><div>${previous ? `<button class="dd-link" id="back">${back} ${label}</button>` : ""}
      <h1 tabindex="-1">${escapeText(title)}</h1><p>${escapeText(sub)}</p></div></div>${content}`;
    if (previous) byId("back").onclick = previous;
    byId("restart").hidden = !base && !previous;
    if (!initial) {
      stage.querySelector("h1").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  const picture = (values) => `<div class="dd-picture" inert aria-hidden="true">${render(values)}</div>`;
  const name = (item) => `${item.id} · ${item.name}`;
  function choose() {
    show(
      "Which feels closest?",
      context,
      `<div class="dd-grid" data-count="${options.length}">${options
        .map(
          (o, i) => `
      <section class="dd-card">
        ${picture(o.values)}
        <button class="dd-pick" data-pick="${i}" aria-describedby="desc-${i}">
          <span class="dd-letter">${escapeText(o.id)}</span>${escapeText(o.name)}<span class="dd-choose">Choose ${next}</span>
        </button>
        <span id="desc-${i}" class="dd-sr">${escapeText(o.description)}</span>
      </section>`,
        )
        .join("")}</div>
      <div class="dd-next"><button id="none" class="dd-outline">None of these</button>
      <span>Pick a starting point. You can mix details next.</span></div>`,
    );
    stage.querySelectorAll("[data-pick]").forEach(
      (button) =>
        (button.onclick = () => {
          const picked = options[Number(button.dataset.pick)];
          if (picked !== base) {
            base = picked;
            selected = { ...base.values };
          }
          refine();
        }),
    );
    byId("none").onclick = reject;
    initial = false;
  }
  function refine() {
    const fields = traits
      .map(
        ({ key, label, choices }) => `
      <fieldset><legend>${escapeText(label)}</legend><div class="dd-options">${Object.entries(choices)
        .map(([value, choice]) => {
          const sources = options
            .filter((o) => o.values[key] === value)
            .map((o) => o.id)
            .join("/");
          return `<button class="dd-choice" data-key="${escapeText(key)}" data-value="${escapeText(value)}" aria-pressed="${selected[key] === value}">
        ${escapeText(choice.label)}${sources ? `<span>${escapeText(sources)}</span>` : ""}</button>`;
        })
        .join("")}</div></fieldset>`,
      )
      .join("");
    show(
      "Keep it or mix in a detail.",
      `You picked ${name(base)}. Try one change at a time or go straight to review.`,
      `<div class="dd-next dd-controls">${fields}</div>
      <div class="dd-grid dd-compare">
      <section class="dd-card">${picture(base.values)}<div class="dd-caption">Original ${escapeText(name(base))}</div></section>
      <section class="dd-card"><div id="result"></div><div class="dd-caption" role="status" id="summary"></div></section>
      </div>
      <div class="dd-next"><button id="restore" class="dd-outline">Undo changes</button>
      <button id="review" class="dd-primary">Review my choice ${next}</button></div>`,
      choose,
      "All options",
    );
    function update() {
      const changes = traits
        .filter((t) => selected[t.key] !== base.values[t.key])
        .map((t) => t.choices[selected[t.key]].label);
      stage.querySelector(".dd-compare").classList.toggle("dd-single", !changes.length);
      byId("summary").textContent = changes.length
        ? "Your mix · " + changes.join(" · ")
        : "Original " + name(base);
      byId("result").innerHTML = picture(selected);
      byId("restore").disabled = !changes.length;
      stage
        .querySelectorAll(".dd-choice")
        .forEach((b) => b.setAttribute("aria-pressed", selected[b.dataset.key] === b.dataset.value));
    }
    stage.querySelectorAll(".dd-choice").forEach(
      (b) =>
        (b.onclick = () => {
          if (selected[b.dataset.key] === b.dataset.value) return;
          selected[b.dataset.key] = b.dataset.value;
          update();
        }),
    );
    byId("restore").onclick = () => {
      selected = { ...base.values };
      update();
    };
    byId("review").onclick = review;
    update();
  }
  function profile() {
    const lines = traits.map((t) => t.choices[selected[t.key]].rule);
    if (base.rule) lines.unshift(base.rule);
    if (style) lines.unshift(style);
    return "# Design preferences\n\n## " + subject + "\n" + lines.map((x) => "- " + x).join("\n");
  }
  function sharing(save) {
    return `<label for="reply">${save ? "Design notes for this screen" : "Message for your agent"}</label>
      <textarea id="reply" rows="${save ? 10 : 5}"></textarea>
      <div class="dd-actions"><button class="dd-primary" id="copy">${save ? "Copy notes" : "Copy request"}</button>
      ${save ? '<button id="download" class="dd-outline">Download .md</button>' : ""}</div>
      <p role="status" id="status">Paste this into your chat. This preview stays on your device.</p>`;
  }
  function connect(value, save) {
    const field = byId("reply");
    const status = byId("status");
    field.value = value;
    if (save) field.style.height = field.scrollHeight + 4 + "px";
    byId("copy").disabled = !field.value.trim();
    if (save) byId("download").disabled = byId("copy").disabled;
    field.oninput = () => {
      if (save) drafts.set(draftKey(), field.value);
      else note = field.value;
      byId("copy").disabled = !field.value.trim();
      if (save) byId("download").disabled = byId("copy").disabled;
      status.textContent = "Your edits are local. Starting over or closing the page clears them.";
    };
    byId("copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        status.textContent = "Copied. Paste into your chat when ready.";
      } catch {
        field.focus();
        field.select();
        status.textContent = "Text selected. Use your device’s Copy command.";
      }
    };
    if (save)
      byId("download").onclick = () => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(
          new Blob([field.value + "\n"], { type: "text/markdown;charset=utf-8" }),
        );
        link.download = "DESIGN-PREFERENCES.md";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
        status.textContent = "Download requested. This leaves your project files untouched.";
      };
  }
  function review() {
    show(
      "Your direction",
      "Check the result and edit the notes before sharing or downloading them.",
      `<div class="dd-final"><div class="dd-card">${picture(selected)}</div><div class="dd-share">${sharing(true)}</div></div>`,
      refine,
      "Adjust my choice",
    );
    connect(drafts.get(draftKey()) ?? profile(), true);
  }
  function reject() {
    show(
      "Let’s try a different direction.",
      "Use this request as it is, or add anything worth keeping. You can attach a screenshot in your chat.",
      `<div class="dd-share">${sharing(false)}</div>`,
      choose,
      "All options",
    );
    connect(
      note ||
        `None of these options feel right for ${subject.toLowerCase()}. Keep the same content${style ? " and the agreed style" : ""} and show me two different ways to arrange it.`,
      false,
    );
  }
  choose();
}
