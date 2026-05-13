export const reportScripts = `
  function toggleDetails(scenario) {
    const rows = document.querySelectorAll('.detail-row-' + scenario);
    let isHidden = false;
    rows.forEach(row => {
      if (row.style.display === 'none') {
        row.style.display = 'table-row';
      } else {
        row.style.display = 'none';
        isHidden = true;
      }
    });
    const summaryCell = event.currentTarget.cells[0];
    summaryCell.innerHTML = isHidden 
      ? summaryCell.innerHTML.replace('▼', '▶') 
      : summaryCell.innerHTML.replace('▶', '▼');
  }
`;
