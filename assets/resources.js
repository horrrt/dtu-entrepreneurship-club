// Resource hub data. Add an entry: { name, url, cat, aud: [...], tags: [...], dtu: true|false }
// cat must be one of CATEGORIES. dtu: true marks DTU-related resources (the "DTU-related" filter).
const CATEGORIES = ["Funding", "Accelerators & fellowships", "Legal", "Pitching", "Tools & data", "Learn", "At DTU"];
const AUDIENCES = ["founders", "joiners", "investors"];

const RESOURCES = [
  { name: "Innovation Fund Denmark: InnoFounder", url: "https://innovationsfonden.dk/en/p/innofounder", cat: "Funding", aud: ["founders"], tags: ["Danish funding", "Grants"] },
  { name: "Innovation Fund Denmark: InnoBooster", url: "https://innovationsfonden.dk/en/p/innobooster", cat: "Funding", aud: ["founders"], tags: ["Danish funding", "Grants"] },
  { name: "EIFO (Export and Investment Fund of Denmark)", url: "https://eifo.dk/en/", cat: "Funding", aud: ["founders", "investors"], tags: ["Danish funding"] },
  { name: "DTU Skylab Funding", url: "https://www.skylab.dtu.dk/", cat: "Funding", aud: ["founders"], tags: ["DTU-related funding", "DTU resource"], dtu: true },
  { name: "Y Combinator", url: "https://www.ycombinator.com/apply", cat: "Accelerators & fellowships", aud: ["founders"], tags: ["Accelerator"] },
  { name: "Antler", url: "https://www.antler.co/", cat: "Accelerators & fellowships", aud: ["founders", "joiners"], tags: ["Co-founder matching"] },
  { name: "BioInnovation Institute", url: "https://www.bii.dk/", cat: "Accelerators & fellowships", aud: ["founders"], tags: ["Life science", "Incubator"] },
  { name: "Venture Cup", url: "https://www.venturecup.dk/", cat: "Accelerators & fellowships", aud: ["founders"], tags: ["Competition", "Students"] },
  { name: "Virk.dk: start a company", url: "https://virk.dk/", cat: "Legal", aud: ["founders"], tags: ["Company registration", "Denmark"] },
  { name: "Startup Denmark", url: "https://www.startupdenmark.info/", cat: "Legal", aud: ["founders"], tags: ["Visa", "Non-EU founders"] },
  { name: "YC SAFE documents", url: "https://www.ycombinator.com/documents", cat: "Legal", aud: ["founders", "investors"], tags: ["Fundraising docs"] },
  { name: "Sequoia: writing a business plan", url: "https://www.sequoiacap.com/article/writing-a-business-plan/", cat: "Pitching", aud: ["founders"], tags: ["Pitch deck"] },
  { name: "YC: how to pitch your company", url: "https://www.ycombinator.com/library/4b-how-to-pitch-your-company", cat: "Pitching", aud: ["founders"], tags: ["Pitch deck"] },
  { name: "Crunchbase", url: "https://www.crunchbase.com/", cat: "Tools & data", aud: ["founders", "joiners", "investors"], tags: ["Market data"] },
  { name: "The Hub", url: "https://thehub.io/", cat: "Tools & data", aud: ["joiners"], tags: ["Nordic startup jobs"] },
  { name: "YC Startup School", url: "https://www.startupschool.org/", cat: "Learn", aud: ["founders", "joiners"], tags: ["Course", "Co-founder matching"] },
  { name: "Paul Graham essays", url: "https://paulgraham.com/articles.html", cat: "Learn", aud: ["founders", "joiners", "investors"], tags: ["Reading"] },
  { name: "The Mom Test", url: "https://www.momtestbook.com/", cat: "Learn", aud: ["founders"], tags: ["Customer discovery", "Book"] },
  { name: "Stripe Atlas guides", url: "https://stripe.com/guides/atlas-guides", cat: "Learn", aud: ["founders"], tags: ["Guides"] },
  { name: "DTU Skylab", url: "https://www.skylab.dtu.dk/", cat: "At DTU", aud: ["founders", "joiners"], tags: ["DTU resource", "Prototyping"], dtu: true },
  { name: "DTU Science Park", url: "https://www.scienceparken.dk/", cat: "At DTU", aud: ["founders"], tags: ["DTU resource", "Office space"], dtu: true },
  { name: "DTU Entrepreneurship", url: "https://www.entrepreneurship.dtu.dk/", cat: "At DTU", aud: ["founders", "joiners"], tags: ["DTU resource", "Courses"], dtu: true },
];

const state = { cat: null, scope: "all", aud: null, q: "" };
const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

function matches(r, ignoreCat) {
  const q = state.q.toLowerCase();
  return (ignoreCat || !state.cat || r.cat === state.cat) &&
    (state.scope === "all" || r.dtu) &&
    (!state.aud || r.aud.includes(state.aud)) &&
    (!q || [r.name, r.cat, ...r.tags].join(" ").toLowerCase().includes(q));
}

function buildBrowse() {
  const ul = $("#browse"); ul.replaceChildren();
  const pool = RESOURCES.filter((r) => matches(r, true));
  [["All resources", null], ...CATEGORIES.map((c) => [c, c])].forEach(([label, value]) => {
    const li = el("li"); const b = el("button");
    b.setAttribute("aria-pressed", String(state.cat === value));
    b.append(label, el("span", null, String(value ? pool.filter((r) => r.cat === value).length : pool.length)));
    b.addEventListener("click", () => { state.cat = value; render(); });
    li.appendChild(b); ul.appendChild(li);
  });
}

function pills(container, options, key) {
  options.forEach(([label, value]) => {
    const b = el("button", null, label);
    b.addEventListener("click", () => { state[key] = value; render(); });
    b.dataset.value = String(value);
    container.appendChild(b);
  });
}
function syncPills(container, key) {
  container.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === String(state[key]))));
}

function render() {
  buildBrowse();
  syncPills($("#scope"), "scope");
  syncPills($("#audience"), "aud");
  const items = RESOURCES.filter((r) => matches(r));
  $("#count").textContent = `${items.length} of ${RESOURCES.length} resources`;
  const list = $("#list"); list.replaceChildren();
  if (!items.length) {
    list.appendChild(el("p", "empty", "No resources match. Clear a filter or try a shorter search."));
    return;
  }
  CATEGORIES.forEach((cat) => {
    const group = items.filter((r) => r.cat === cat);
    if (!group.length) return;
    const g = el("div", "res-group");
    const head = el("div", "res-group-head");
    head.append(el("h2", "h3", cat), el("span", null, String(group.length)));
    g.appendChild(head);
    group.forEach((r) => {
      const row = el("div", "res-row");
      const left = el("div");
      const a = el("a", null, r.name); a.href = r.url; a.target = "_blank"; a.rel = "noopener";
      left.append(a, el("div", "aud", "For " + r.aud.join(", ")));
      const tags = el("div", "tags");
      r.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
      tags.appendChild(el("span", "tag cat", r.cat));
      row.append(left, tags);
      g.appendChild(row);
    });
    list.appendChild(g);
  });
}

pills($("#scope"), [["All", "all"], ["DTU-related", "dtu"]], "scope");
pills($("#audience"), [["All", null], ...AUDIENCES.map((a) => [a[0].toUpperCase() + a.slice(1), a])], "aud");
$("#q").addEventListener("input", (e) => { state.q = e.target.value.trim(); render(); });
render();
