import { parseCSV, stringifyCSV } from "./csv.js";
import {
  pipe,
  filterRows,
  sortRows,
  sliceRows,
  getColumns,
  computeStats,
} from "./pipeline.js";

import {
  renderOriginal,
  renderResult,
  renderStats,
  renderSteps,
  setFileName,
  populateColumnSelects,
} from "./ui.js";

// App state
let originalData = [];
let steps = [];
let resultData = [];

// DOM elements
const csvFile = document.getElementById("csvFile");

const btnFilter = document.getElementById("btnFilter");
const btnSort = document.getElementById("btnSort");
const btnSlice = document.getElementById("btnSlice");

const btnUndo = document.getElementById("btnUndo");
const btnReset = document.getElementById("btnReset");
const btnDownload = document.getElementById("btnDownload");

// Main pipeline runner
function applyPipeline() {
  const functions = steps.map((step) => step.fn);
  const transform = functions.length > 0 ? pipe(...functions) : (data) => data;
  resultData = transform(originalData);
  renderResult(resultData);
  renderStats(computeStats(resultData));
  renderSteps(steps);
}

// Upload CSV
csvFile.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    const text = e.target.result;

    originalData = parseCSV(text);
    steps = [];
    resultData = [...originalData];

    setFileName(file.name);
    renderOriginal(originalData);
    populateColumnSelects(getColumns(originalData));

    applyPipeline();
  };
  render.readAsText(file);
});

// Apply Filter
btnFilter.addEventListener("click", () => {
  const column = document.getElementById("filterColumn").value;
  const op = document.getElementById("filterOp").value;
  const value = document.getElementById("filterValue").value.trim();

  if (!column || !value) return;

  steps.push({
    label: `Filter: ${column} ${op} ${value}`,
    fn: filterRows(column, op, value),
  });
  applyPipeline();
});

// Apply Sort
btnSort.addEventListener("click", () => {
  const column = document.getElementById("sortColumn").value;
  const direction = document.getElementById("sortDir").value;

  if (!column) return;

  steps.push({
    label: `Sort: ${column} ${direction}`,
    fn: sortRows(column, direction),
  });
  applyPipeline();
});

// Apply Slice
btnSlice.addEventListener("click", () => {
  const n = Number(document.getElementById("sliceN").value);

  if (!n || n <= 0) return;

  steps.push({
    label: `Slice: first ${n} rows`,
    fn: sliceRows(n),
  });
  applyPipeline();
});

// Undo last step
btnUndo.addEventListener("click", () => {
  steps.pop();
  applyPipeline();
});

// Reset all steps
btnReset.addEventListener("click", () => {
  steps = [];
  applyPipeline();
});

// Download CSV result
btnDownload.addEventListener("click", () => {
  if (!resultData.length) return;

  const csv = stringifyCSV(resultData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "transformed-data.csv";
  link.click();

  URL.revokeObjectURL(url);
});
