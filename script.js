// You can edit this list any time.
// Each {} is a row in the table.
const LAKES = [
  { lake: "Vermilion", state: "MN", species: "Walleye", season: "Summer/Fall", notes: "Rocks/reefs; windblown points; slip bobbers." },
  { lake: "Pike Lake Chain", state: "WI", species: "Walleye/Smallmouth", season: "Summer", notes: "Rocks/reefs; windblown points; Yamamoto Twin Tail Grubs." },
  { lake: "Lake Superior", state: "WI", species: "Smallmouth", season: "Spring/Early Summer", notes: "Shallow sand flats and navigation channel / timber; beavers, flukes, yamamotos." },
  { lake: "Lake Owen", state: "WI", species: "Smallmouth", season: "Spring/Early Summer", notes: "Rocks/reefs; windblown points; lipless crankbaits." }
];

let sortKey = "lake";
let sortAsc = true;

function renderTable(rows) {
  const tbody = document.querySelector("#lakesTable tbody");
  tbody.innerHTML = "";
  rows.forEach(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.lake}</td>
      <td>${r.state}</td>
      <td>${r.species}</td>
      <td>${r.season}</td>
      <td>${r.notes}</td>
    `;
    tbody.appendChild(tr);
  });
}

function applySortAndFilter() {
  const q = document.getElementById("search").value.toLowerCase();
  const filtered = LAKES.filter(r =>
    Object.values(r).some(v => String(v).toLowerCase().includes(q))
  );
  const sorted = filtered.sort((a, b) => {
    const va = String(a[sortKey]).toLowerCase();
    const vb = String(b[sortKey]).toLowerCase();
    if (va < vb) return sortAsc ? -1 : 1;
    if (va > vb) return sortAsc ? 1 : -1;
    return 0;
  });
  renderTable(sorted);
}

document.addEventListener("DOMContentLoaded", () => {
  renderTable(LAKES);
  document.getElementById("year").textContent = new Date().getFullYear();

  document.querySelectorAll("thead th").forEach(th => {
    th.addEventListener("click", () => {
      const key = th.getAttribute("data-key");
      if (key === sortKey) {
        sortAsc = !sortAsc;
      } else {
        sortKey = key;
        sortAsc = true;
      }
      applySortAndFilter();
    });
  });

  document.getElementById("search").addEventListener("input", applySortAndFilter);
});
