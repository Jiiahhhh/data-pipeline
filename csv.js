/**
 * Parse a CSV string into an array of objects
 * The first line is considered the header
 *
 * @param{string} csvString
 * @returns {Object[]}
 */
export function parseCSV(csvString) {
  const lines = csvString.trim().split("\n");
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((h) => h.trim());

  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    return headers.reduce((obj, header, i) => {
      obj[header] = values[i] ?? "";
      return obj;
    }, {});
  });
}

/**
 * Convert array of objects to CSV string
 *
 * @param{Object[]} data
 * @returns {string}
 */
export function stringifyCSV(data) {
  if (!data.length) return "";

  const headers = Object.keys(data[0]);
  const headerRow = headers.join(",");
  const rows = data.map((row) => headers.map((h) => row[h] ?? "").join(","));

  return [headerRow, ...rows].join("\n");
}
