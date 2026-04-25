const tableOriginal = document.getElementById("tableOriginal");
const tableResult = document.getElementById("tableResult");
const badgeOriginal = document.getElementById("badgeOriginal");
const badgeResult = document.getElementById("badgeResult");
const fileName = document.getElementById("fileName");
const stepsList = document.getElementById("stepsList");
const resultStats = document.getElementById("resultStats");
const panelFooter = document.getElementById("panelFooter");
const btnUndo = document.getElementById("btnUndo");

/**
 * Render array of objects as HTML table
 */
function renderTable(data, maxRows = 100) {
  if (!data.length) return "<p class='empty-hint'>Tidak ada data</p>";

  const headers = Object.keys(data[0]);
  const rows = data.slice(0, maxRows);

  return `
    <table>
      <thead>
        <tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr>
      </thead>
      <tbody>
${rows
  .map(
    (row) =>
      `<tr>${headers.map((h) => `<td>${row[h] ?? ""}</td>`).join("")}</tr>`,
  )
  .join("")}
      </tbody>
    </table>
${
  data.length > maxRows
    ? `<p class="empty-hint">Menampilkan${maxRows} dari${data.length} baris</p>`
    : ""
}
  `;
}

export function renderOriginal(data) {
  tableOriginal.innerHTML = renderTable(data);
  badgeOriginal.textContent = `${data.length} baris`;
}

export function renderResult(data) {
  tableResult.innerHTML = renderTable(data);
  badgeResult.textContent = `${data.length} baris`;
}

export function renderStats(stats) {
  if (!stats) {
    panelFooter.classList.add("hidden");
    return;
  }

  panelFooter.classList.remove("hidden");

  const numCols = Object.keys(stats.numericColumns);
  const statsHtml = [
    `<span class="stat-item"><strong>${stats.rowCount}</strong> baris</span>`,
    `<span class="stat-item"><strong>${stats.colCount}</strong> kolom</span>`,
    ...numCols.map((col) => {
      const s = stats.numericColumns[col];
      return `<span class="stat-item">${col}: min <strong>${s.min}</strong>, max <strong>${s.max}</strong>, avg <strong>${s.avg.toFixed(1)}</strong></span>`;
    }),
  ].join("");

  resultStats.innerHTML = statsHtml;
}

export function renderSteps(steps) {
  if (!steps.length) {
    stepsList.innerHTML =
      "<p class='empty-hint'>Belum ada transformasi diterapkan</p>";
    btnUndo.classList.add("hidden");
    return;
  }

  btnUndo.classList.remove("hidden");
  stepsList.innerHTML = steps
    .map(
      (step, i) => `
    <div class="step-item">
      <span class="step-badge">${i + 1}</span>
      <span>${step.label}</span>
    </div>
  `,
    )
    .join("");
}

export function setFileName(name) {
  fileName.textContent = name;
}

export function populateColumnSelects(columns) {
  const selects = ["filterColumn", "sortColumn"].map((id) =>
    document.getElementById(id),
  );

  selects.forEach((select) => {
    const current = select.value;
    select.innerHTML =
      `<option value="">-- Pilih Kolom --</option>` +
      columns.map((col) => `<option value="${col}">${col}</option>`).join("");
    if (current) select.value = current;
  });
}
