export function exportCSV(rows) {
  return rows.map(row => row.join(',')).join('\n');
}
