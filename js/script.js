const sources = [
  {
    title: "News & Media Signals",
    category: "news",
    description:
      "Scrape local outlets, RSS, and news APIs to detect closures, bankruptcies, and redevelopment mentions.",
    signals: ["Closure keywords", "Facility mentions", "Redevelopment proposals"]
  },
  {
    title: "Real Estate & Listings",
    category: "real-estate",
    description:
      "Track assessor data, foreclosure filings, and long time-on-market listings for large parcels.",
    signals: ["Last sale date", "Price reductions", "Vacancy codes"]
  },
  {
    title: "Planning & Zoning",
    category: "planning",
    description:
      "Monitor municipal agendas, brownfield inventories, and redevelopment plans for emerging leads.",
    signals: ["Planning agendas", "Brownfield lists", "Site plan filings"]
  },
  {
    title: "Economic Dislocation",
    category: "economic",
    description:
      "Ingest WARN notices and layoff reports to detect facility closures tied to workforce losses.",
    signals: ["WARN PDFs", "Layoff counts", "Facility addresses"]
  },
  {
    title: "Utilities & Night Lights",
    category: "utilities",
    description:
      "Use consumption proxies and night-light imagery drops to infer vacancy or inactivity.",
    signals: ["Power drop", "VIIRS night light", "Water usage trends"]
  },
  {
    title: "Satellite & Aerial CV",
    category: "utilities",
    description:
      "Analyze parking lots, roof condition, and vegetation encroachment using CV and change detection.",
    signals: ["Car counts", "Vegetation index", "Roof damage"]
  },
  {
    title: "Online Business Activity",
    category: "online",
    description:
      "Watch for Google Business status changes, website inactivity, and social signal decay.",
    signals: ["Closed listings", "Inactive web presence", "Permit stagnation"]
  }
];

const signalFamilies = [
  {
    family: "Market",
    feature: "Months on market / price cuts",
    value: "Signals distressed or hard-to-sell assets."
  },
  {
    family: "Economic",
    feature: "Layoff or WARN activity",
    value: "Indicates facility shutdowns or downsizing."
  },
  {
    family: "Infrastructure",
    feature: "Night-light or utility drop",
    value: "Proxy for low occupancy or closure."
  },
  {
    family: "Image",
    feature: "Empty lots / vegetation spread",
    value: "Visual evidence of disuse or decline."
  },
  {
    family: "Planning",
    feature: "Brownfield or redevelopment mentions",
    value: "Identifies official or emerging redevelopment signals."
  },
  {
    family: "News / NLP",
    feature: "Closure or bankruptcy language",
    value: "Direct evidence of shutdown events."
  }
];

const sourceGrid = document.getElementById("sourceGrid");
const signalTable = document.getElementById("signalTable");
const filterButtons = document.querySelectorAll("[data-filter]");

const renderSources = (filter) => {
  const filtered = filter === "all" ? sources : sources.filter((item) => item.category === filter);

  sourceGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="col-md-6 col-lg-4">
        <div class="source-card">
          <p class="source-meta">${item.category.toUpperCase()}</p>
          <h5>${item.title}</h5>
          <p>${item.description}</p>
          <div class="d-flex flex-wrap gap-2">
            ${item.signals
              .map((signal) => `<span class="badge text-bg-light border">${signal}</span>`)
              .join("")}
          </div>
        </div>
      </div>
    `
    )
    .join("");
};

const renderSignals = () => {
  signalTable.innerHTML = signalFamilies
    .map(
      (item) => `
      <tr>
        <td>${item.family}</td>
        <td>${item.feature}</td>
        <td>${item.value}</td>
      </tr>
    `
    )
    .join("");
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderSources(button.dataset.filter);
  });
});

renderSources("all");
renderSignals();
