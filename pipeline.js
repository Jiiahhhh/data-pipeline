// pipe (fn1, fn2, fn3)(value) = fn3(fn2(fn1(value)))
export function pipe(...fns) {
  return function (value) {
    return fns.reduce((result, fn) => fn(result), value);
  };
}

/**
 * Filter rows based on column, operator, and value
 * @param {string} column
 * @param {string} op
 * @param {string} value
 * @returns {Function}
 */
export function filterRows(column, op, value) {
  return function (data) {
    return data.filter((row) => {
      const cellValue = String(row[column] ?? "");
      const lowerCell = cellValue.toLowerCase();
      const lowerValue = String(value).toLowerCase();

      const numCell = Number(cellValue);
      const numValue = Number(value);

      switch (op) {
        case "contains":
          return lowerCell.includes(lowerValue);
        case "equals":
          return lowerCell === lowerValue;
        case "gt":
          return numCell > numValue;
        case "lt":
          return numCell < numValue;
        case "gte":
          return numCell >= numValue;
        case "lte":
          return numCell <= numValue;
        default:
          return true;
      }
    });
  };
}

/**
 * Sort rows based on column
 * @param {string} column
 * @param {"asc"|"desc"} direction
 * @returns {Function}
 */
export function sortRows(column, direction) {
  return function (data) {
    const sorted = [...data].sort((a, b) => {
      const valA = a[column] ?? "";
      const valB = a[column] ?? "";

      const numA = Number(valA);
      const numB = Number(valB);

      const bothNumbers = !Number.isNaN(numA) && !Number.isNaN(numB);

      let result;

      if (bothNumbers) {
        result = numA - numB;
      } else {
        result = String(valA).localeCompare(String(valB));
      }

      return direction === "desc" ? -result : result;
    });
    return sorted;
  };
}

/**
 * Get first N rows
 * @param {number} n
 * @returns {Function}
 */
export function sliceRows(n) {
  return function (data) {
    return data.slice(0, n);
  };
}

/**
 * Get all column names from data
 * @param {Object[]} data
 * @returns {string[]}
 */
export function getColumns(data) {
  if (!data.length) return [];
  return Object.keys(data[0]);
}

/**
 * Compute basic statistics from data
 * Return:
 * {
 *  rowCount,
 *  colCount,
 *  numericColumns: {
 *      age: {min, max, avg}
 *  }
 * }
 *
 * @param {Object[]} data
 * @returns {Object}
 */
export function computeStats(data) {
  const columns = getColumns(data);

  const stats = {
    rowCount: data.length,
    colCount: columns.length,
    numericColumns: {},
  };

  columns.forEach((column) => {
    if (!data.length) return;

    const values = data.map((row) => row[column]);
    const numbers = values.map((value) => Number(value));

    const isNumericColumn = numbers.every((num) => !Number.isNaN(num));

    if (isNumericColumn) {
      const total = numbers.reduce((sum, num) => sum + num, 0);
      const min = Math.min(...numbers);
      const max = Math.max(...numbers);
      const avg = total / numbers.length;

      stats.numericColumns[column] = {
        min,
        max,
        avg,
      };
    }
  });
  return stats;
}
