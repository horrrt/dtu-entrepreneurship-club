// Resource hub data. Add an entry: { name, url, desc, cat, aud: [...] }
// cat: one of CATEGORIES. aud: any of AUDIENCES.
const CATEGORIES = ["At DTU", "Funding", "Programmes", "Legal & admin", "Learn", "Tools", "Events"];
const AUDIENCES = ["Founders", "Joiners", "Researchers"];

const RESOURCES = [
  { name: "DTU Skylab", url: "https://www.skylab.dtu.dk/", desc: "DTU's innovation hub: workshops, prototyping labs and student startup programmes.", cat: "At DTU", aud: ["Founders", "Researchers"] },
  { name: "DTU Science Park", url: "https://www.scienceparken.dk/", desc: "Offices, labs and community for deep-tech startups next to campus.", cat: "At DTU", aud: ["Founders", "Researchers"] },
  { name: "DTU Entrepreneurship", url: "https://www.entrepreneurship.dtu.dk/", desc: "DTU's courses and research on entrepreneurship and technology-based business.", cat: "At DTU", aud: ["Founders", "Researchers"] },
  { name: "Innovation Fund Denmark", url: "https://innovationsfonden.dk/en", desc: "Public funding for research-based innovation, including the InnoBooster and InnoFounder programmes.", cat: "Funding", aud: ["Founders", "Researchers"] },
  { name: "EIFO", url: "https://eifo.dk/en/", desc: "Denmark's Export and Investment Fund. Loans and co-investment for early-stage companies.", cat: "Funding", aud: ["Founders"] },
  { name: "BioInnovation Institute", url: "https://www.bii.dk/", desc: "Venture lab and incubator for life-science startups in Copenhagen.", cat: "Programmes", aud: ["Founders", "Researchers"] },
  { name: "Venture Cup", url: "https://www.venturecup.dk/", desc: "Nationwide startup competition for students in Denmark.", cat: "Programmes", aud: ["Founders"] },
  { name: "Y Combinator", url: "https://www.ycombinator.com/apply", desc: "Silicon Valley accelerator. Applications open several times a year.", cat: "Programmes", aud: ["Founders"] },
  { name: "Antler", url: "https://www.antler.co/", desc: "Day-zero investor that runs a co-founder matching programme in Copenhagen.", cat: "Programmes", aud: ["Founders", "Joiners"] },
  { name: "Virk.dk", url: "https://virk.dk/", desc: "Register a Danish company, get a CVR number and handle VAT.", cat: "Legal & admin", aud: ["Founders"] },
  { name: "Startup Denmark", url: "https://www.startupdenmark.info/", desc: "Residence scheme for non-EU founders who want to build in Denmark.", cat: "Legal & admin", aud: ["Founders"] },
  { name: "YC SAFE documents", url: "https://www.ycombinator.com/documents", desc: "Standard early-stage investment documents and how they work.", cat: "Legal & admin", aud: ["Founders"] },
  { name: "YC Startup School", url: "https://www.startupschool.org/", desc: "Free online course on starting a company, plus a co-founder matching tool.", cat: "Learn", aud: ["Founders", "Joiners"] },
  { name: "Paul Graham essays", url: "https://paulgraham.com/articles.html", desc: "Short essays on ideas, fundraising and growth. Start with \"How to Get Startup Ideas\".", cat: "Learn", aud: ["Founders", "Joiners"] },
  { name: "The Mom Test", url: "https://www.momtestbook.com/", desc: "How to run customer interviews that tell you something true.", cat: "Learn", aud: ["Founders"] },
  { name: "Stripe Atlas guides", url: "https://stripe.com/guides/atlas", desc: "Practical guides on incorporation, pricing and fundraising.", cat: "Learn", aud: ["Founders"] },
  { name: "The Hub", url: "https://thehub.io/", desc: "Nordic startup jobs board. Find a role at an early-stage company.", cat: "Tools", aud: ["Joiners"] },
  { name: "Crunchbase", url: "https://www.crunchbase.com/", desc: "Look up companies, funding rounds and investors.", cat: "Tools", aud: ["Founders", "Joiners"] },
  { name: "TechBBQ", url: "https://techbbq.org/", desc: "Copenhagen's large annual startup and tech summit. Volunteer tickets usually available.", cat: "Events", aud: ["Founders", "Joiners"] },
  { name: "Slush", url: "https://slush.org/", desc: "Helsinki startup conference with a big student volunteer programme.", cat: "Events", aud: ["Founders", "Joiners"] },
];

const state = { cat: null, aud: null, q: "" };
const $ = (s) => document.querySelector(s);

function chips(container, values, key) {
  const all = document.createElement("button");
  all.className = "chip"; all.textContent = "All"; all.setAttribute("aria-pressed", "true");
  container.appendChild(all);
  const buttons = [all];
  values.forEach((v) => {
    const b = document.createElement("button");
    b.className = "chip"; b.textContent = v; b.setAttribute("aria-pressed", "false");
    container.appendChild(b); buttons.push(b);
  });
  buttons.forEach((b, i) =>
    b.addEventListener("click", () => {
      state[key] = i === 0 ? null : values[i - 1];
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    })
  );
}

function render() {
  const q = state.q.toLowerCase();
  const items = RESOURCES.filter(
    (r) =>
      (!state.cat || r.cat === state.cat) &&
      (!state.aud || r.aud.includes(state.aud)) &&
      (!q || (r.name + " " + r.desc).toLowerCase().includes(q))
  );
  $("#count").textContent = `${items.length} of ${RESOURCES.length} resources`;
  const list = $("#list");
  list.replaceChildren();
  if (!items.length) {
    const e = document.createElement("p");
    e.className = "empty";
    e.textContent = "Nothing matches these filters. Clear a filter or try a shorter search.";
    list.appendChild(e);
    return;
  }
  items.forEach((r) => {
    const a = document.createElement("a");
    a.className = "res"; a.href = r.url; a.target = "_blank"; a.rel = "noopener";
    const h = document.createElement("h3"); h.textContent = r.name;
    const p = document.createElement("p"); p.textContent = r.desc;
    const m = document.createElement("div"); m.className = "meta";
    const c = document.createElement("span"); c.className = "cat"; c.textContent = r.cat; m.appendChild(c);
    r.aud.forEach((x) => { const s = document.createElement("span"); s.textContent = x; m.appendChild(s); });
    a.append(h, p, m);
    list.appendChild(a);
  });
}

chips($("#f-cat"), CATEGORIES, "cat");
chips($("#f-aud"), AUDIENCES, "aud");
$("#q").addEventListener("input", (e) => { state.q = e.target.value.trim(); render(); });
render();
