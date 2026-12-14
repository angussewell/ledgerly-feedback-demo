export function exportCSV(rows) {
  return rows.slice(0, 500).map(row => row.join(',')).join('\n');
}
