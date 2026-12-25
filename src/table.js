// Formats a list of items as a text table with aligned columns.
//
// Each column is { header, value, align }:
// - header: the column title,
// - value: a function that returns the exact text printed for one item,
// - align: "left" or "right".
// Widths are measured from the same text that is printed, header included,
// so every line has the same length.

const columnSeparator = " | ";

const formatRow = (columns, cells, widths) =>
  cells
    .map((cell, i) =>
      columns[i].align === "right"
        ? cell.padStart(widths[i])
        : cell.padEnd(widths[i]),
    )
    .join(columnSeparator);

// Returns the table as an array of lines: the header first, then one line per item.
export const formatTable = (columns, items) => {
  const headers = columns.map((column) => column.header);
  const rows = items.map((item) => columns.map((column) => column.value(item)));

  // Each column is as wide as its longest cell, header included.
  const widths = headers.map((header, i) =>
    Math.max(header.length, ...rows.map((row) => row[i].length)),
  );

  return [headers, ...rows].map((cells) => formatRow(columns, cells, widths));
};
