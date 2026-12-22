function cell(value: string | number | boolean): string {
  let text = String(value);
  // Spreadsheets run text that starts with these characters as a formula.
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** Turns rows into a CSV file that opens correctly in Excel, Numbers, and Sheets. */
export function toCsv(header: string[], rows: (string | number | boolean)[][]): string {
  // The first character tells Excel the file uses UTF-8, so accents survive.
  return "\uFEFF" + [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n") + "\r\n";
}
