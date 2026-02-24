const app = document.getElementById("app");
const fragment = document.createDocumentFragment();

const headerEl = document.createElement("div");
headerEl.classList.add("header");

const headerH1 = document.createElement("h1");
headerH1.textContent = "Client-Side vs Server-Side Rendering";

const headerP = document.createElement("p");
headerP.textContent =
  "Learn how web content is rendered and the difference between SSR and CSR";

headerEl.append(headerH1, headerP);

const introEl = document.createElement("div");
introEl.classList.add("intro");

const introH2 = document.createElement("h2");
introH2.classList.add("section-lines");

const introSpan = document.createElement("span");
introSpan.textContent = "Why Rendering Strategy Matters";
introH2.appendChild(introSpan);

const introP = document.createElement("p");
introP.textContent =
  "Rendering approaches shape performance, SEO, and user experience. " +
  "Below is a comparison of how Server-Side Rendering and Client-Side Rendering work in practice.";

introEl.append(introH2, introP);

const containerEl = document.createElement("div");
containerEl.classList.add("container");

const cardsEl = document.createElement("div");
cardsEl.classList.add("cards");

const ssrCard = document.createElement("div");
ssrCard.classList.add("card");

const ssrHeader = document.createElement("div");
ssrHeader.classList.add("card-header");

const ssrTitle = document.createElement("h2");
ssrTitle.textContent = "Server-Side Rendering (SSR)";

const ssrIcon = document.createElement("img");
ssrIcon.classList.add("icon");
ssrIcon.src = "images/ssr.png";
ssrIcon.alt = "Server-Side Rendering Icon";

ssrHeader.append(ssrTitle, ssrIcon);

const ssrDivider = document.createElement("hr");

const ssrText = document.createElement("p");
ssrText.textContent =
  "In SSR, all content is generated on the server and sent as full HTML. " +
  "Users see the page content immediately. It works even if JavaScript is disabled. " +
  "Search engines can read all the content directly from the HTML.";

const ssrButton = document.createElement("a");
ssrButton.classList.add("button");
ssrButton.href = "https://developer.mozilla.org/en-US/docs/Glossary/SSR";
ssrButton.textContent = "Learn More";

ssrCard.append(ssrHeader, ssrDivider, ssrText, ssrButton);

const csrCard = document.createElement("div");
csrCard.classList.add("card", "csr");

const csrHeader = document.createElement("div");
csrHeader.classList.add("card-header");

const csrTitle = document.createElement("h2");
csrTitle.textContent = "Client-Side Rendering (CSR)";

const csrIcon = document.createElement("img");
csrIcon.classList.add("icon");
csrIcon.src = "images/csr.png";
csrIcon.alt = "Client-Side Rendering Icon";

csrHeader.append(csrTitle, csrIcon);

const csrDivider = document.createElement("hr");

const csrText = document.createElement("p");
csrText.textContent =
  "In CSR, the page initially loads an empty container. JavaScript generates " +
  "the content in the browser after the page loads. Users may see a blank " +
  "screen until the content appears, and the page depends on JavaScript to work.";

const csrButton = document.createElement("a");
csrButton.classList.add("button");
csrButton.href = "https://developer.mozilla.org/en-US/docs/Glossary/CSR";
csrButton.textContent = "Learn More";

csrCard.append(csrHeader, csrDivider, csrText, csrButton);

cardsEl.append(ssrCard, csrCard);
containerEl.appendChild(cardsEl);

const analysisEl = document.createElement("section");
analysisEl.classList.add("analysis");

const analysisTitle = document.createElement("h2");
analysisTitle.classList.add("section-lines");

const analysisSpan = document.createElement("span");
analysisSpan.textContent = "SSR vs CSR Analysis";
analysisTitle.appendChild(analysisSpan);

const table = document.createElement("table");
const thead = document.createElement("thead");
const headRow = document.createElement("tr");

["Category", "SSR", "CSR"].forEach(text => {
  const th = document.createElement("th");
  th.textContent = text;
  headRow.appendChild(th);
});

thead.appendChild(headRow);
table.appendChild(thead);

const tbody = document.createElement("tbody");
const rows = [
  ["Performance", "Fast first paint, low JS impact", "Slower first paint, heavy JS impact"],
  ["SEO", "Full content in HTML, fully indexable", "Minimal HTML, JS required"],
  ["User Experience", "Immediate content, works without JS", "Blank screen until JS runs"]
];

rows.forEach(rowData => {
  const tr = document.createElement("tr");
  rowData.forEach((cellData, i) => {
    const td = document.createElement("td");
    td.textContent = cellData;
    
    if (i > 0) {
      td.setAttribute("data-label", headRow.cells[i].textContent);
    }

    tr.appendChild(td);
  });
  tbody.appendChild(tr);
});

table.appendChild(tbody);
analysisEl.append(analysisTitle, table);

const footerEl = document.createElement("div");
footerEl.classList.add("footer");
footerEl.textContent = "© 2026 Web Rendering Project by Monika Kolev";

fragment.append(headerEl, introEl, containerEl, analysisEl, footerEl);
app.appendChild(fragment);