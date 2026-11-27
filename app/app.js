// Friday Ledger: renders the deal list, its filters and sort, and the
// one-deal detail view. All state lives in this module; the data lives in
// deals.js and the number formatting in format.js.

import { DEALS, CATEGORIES, STORES, CHECKED_LABEL } from "./deals.js";
import { money, moneyFull, discountPercent, savings, verdictLabel, verdictRank } from "./format.js";

const listEl = document.getElementById("deal-list");
const countEl = document.getElementById("deal-count");
const statsEl = document.getElementById("stats-line");
const emptyEl = document.getElementById("empty-note");
const detailEl = document.getElementById("deal-detail");
const mainEl = document.getElementById("main-view");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category-pills");
const storeEl = document.getElementById("store-filter");
const discountEl = document.getElementById("discount-filter");
const sortEl = document.getElementById("sort-order");

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "best",
};

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyFilters(deals) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    if (q) {
      const hay = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function applySort(deals) {
  const sorted = deals.slice();
  if (state.sort === "discount") {
    sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
  } else if (state.sort === "price-low") {
    sorted.sort((a, b) => a.sale - b.sale);
  } else if (state.sort === "price-high") {
    sorted.sort((a, b) => b.sale - a.sale);
  } else if (state.sort === "savings") {
    sorted.sort((a, b) => savings(b) - savings(a));
  } else {
    sorted.sort((a, b) => {
      const byVerdict = verdictRank(a.verdict) - verdictRank(b.verdict);
      if (byVerdict !== 0) return byVerdict;
      return discountPercent(b) - discountPercent(a);
    });
  }
  return sorted;
}

function verdictChip(deal) {
  return '<span class="verdict verdict-' + deal.verdict + '">' + verdictLabel(deal.verdict) + "</span>";
}

function dealCard(deal) {
  const pct = discountPercent(deal);
  return (
    '<article class="ticket" id="deal-' + deal.slug + '">' +
    '<div class="stub"><span class="stub-pct">' + pct + '%</span><span class="stub-off">off</span></div>' +
    '<div class="ticket-body">' +
    '<h3 class="deal-name"><a href="#/deal/' + deal.slug + '">' + escapeHtml(deal.name) + "</a></h3>" +
    '<p class="deal-meta">' + escapeHtml(deal.store) + " &middot; " + escapeHtml(deal.category) + "</p>" +
    '<p class="deal-prices"><span class="sale">' + money(deal.sale) + '</span> <span class="usual">was ' + moneyFull(deal.usual) + "</span>" +
    '<span class="save">you save ' + money(savings(deal)) + "</span></p>" +
    "<p>" + verdictChip(deal) + "</p>" +
    '<p class="deal-evidence">' + escapeHtml(deal.evidence) + "</p>" +
    '<p class="deal-check">Checked ' + CHECKED_LABEL.replace("Prices checked ", "") + " &middot; " + escapeHtml(deal.source) + "</p>" +
    '<p class="deal-links"><a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener">See it at ' + escapeHtml(deal.store) + " &rarr;</a>" +
    ' <a class="detail-link" href="#/deal/' + deal.slug + '">Why this is a deal</a></p>' +
    "</div></article>"
  );
}

function renderStats(shown) {
  const biggest = DEALS.reduce((best, deal) => Math.max(best, discountPercent(deal)), 0);
  const totalSaved = DEALS.reduce((sum, deal) => sum + savings(deal), 0);
  statsEl.textContent =
    DEALS.length + " deals from " + STORES.length + " stores  |  biggest cut " + biggest +
    "%  |  " + money(totalSaved) + " in total savings  |  " + CHECKED_LABEL;
  countEl.textContent = shown.length === DEALS.length
    ? DEALS.length + " deals"
    : shown.length + " of " + DEALS.length + " deals";
}

function renderList() {
  const shown = applySort(applyFilters(DEALS));
  renderStats(shown);
  if (shown.length === 0) {
    listEl.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;
  listEl.innerHTML = shown.map(dealCard).join("");
}

function renderDetail(slug) {
  const deal = DEALS.find((d) => d.slug === slug);
  if (!deal) {
    mainEl.hidden = false;
    detailEl.hidden = true;
    renderList();
    return;
  }
  const pct = discountPercent(deal);
  mainEl.hidden = true;
  detailEl.hidden = false;
  detailEl.innerHTML =
    '<p class="back-link"><a href="#/">&larr; Back to all deals</a></p>' +
    '<article class="ticket ticket-detail">' +
    '<div class="stub"><span class="stub-pct">' + pct + '%</span><span class="stub-off">off</span></div>' +
    '<div class="ticket-body">' +
    "<h2>" + escapeHtml(deal.name) + "</h2>" +
    '<p class="deal-meta">' + escapeHtml(deal.store) + " &middot; " + escapeHtml(deal.category) + "</p>" +
    '<p class="deal-prices"><span class="sale">' + money(deal.sale) + '</span> <span class="usual">was ' + moneyFull(deal.usual) + "</span>" +
    '<span class="save">you save ' + money(savings(deal)) + "</span></p>" +
    "<p>" + verdictChip(deal) + "</p>" +
    "<h3>Why this is a deal</h3>" +
    '<p class="deal-evidence">' + escapeHtml(deal.evidence) + "</p>" +
    "<h3>How the price was checked</h3>" +
    '<p class="deal-check">Read at the ' + escapeHtml(deal.source) + " on " + CHECKED_LABEL.replace("Prices checked ", "") +
    ". Prices move during Black Friday, so confirm the price at checkout before you buy.</p>" +
    '<p class="deal-links"><a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener">See it at ' + escapeHtml(deal.store) + " &rarr;</a></p>" +
    "</div></article>";
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (match) {
    renderDetail(match[1]);
  } else {
    detailEl.hidden = true;
    mainEl.hidden = false;
    renderList();
  }
}

function buildCategoryPills() {
  const all = ["All"].concat(CATEGORIES);
  categoryEl.innerHTML = all
    .map((cat) => '<button type="button" class="pill' + (cat === state.category ? " pill-on" : "") +
      '" data-category="' + escapeHtml(cat) + '">' + escapeHtml(cat) + "</button>")
    .join("");
}

function buildStoreOptions() {
  storeEl.innerHTML = ["All"].concat(STORES)
    .map((store) => '<option value="' + escapeHtml(store) + '">' + (store === "All" ? "All stores" : escapeHtml(store)) + "</option>")
    .join("");
}

searchEl.addEventListener("input", () => {
  state.query = searchEl.value;
  renderList();
});

categoryEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.getAttribute("data-category");
  buildCategoryPills();
  renderList();
});

storeEl.addEventListener("change", () => {
  state.store = storeEl.value;
  renderList();
});

discountEl.addEventListener("change", () => {
  state.minDiscount = Number(discountEl.value);
  renderList();
});

sortEl.addEventListener("change", () => {
  state.sort = sortEl.value;
  renderList();
});

document.getElementById("clear-filters").addEventListener("click", () => {
  state.query = "";
  state.category = "All";
  state.store = "All";
  state.minDiscount = 0;
  state.sort = "best";
  searchEl.value = "";
  storeEl.value = "All";
  discountEl.value = "0";
  sortEl.value = "best";
  buildCategoryPills();
  renderList();
});

window.addEventListener("hashchange", route);

buildCategoryPills();
buildStoreOptions();
route();
