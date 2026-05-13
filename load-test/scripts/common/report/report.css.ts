export const reportCss = `
  body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; background: #f4f7f6; color: #333; }
  h1 { text-align: center; color: #2c3e50; }
  details { background: white; padding: 20px; margin-bottom: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
  summary { font-size: 1.3em; font-weight: bold; cursor: pointer; color: #34495e; outline: none; }
  table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 0.95em; }
  th, td { padding: 12px 15px; border: 1px solid #e0e6ed; text-align: center; }
  th { background-color: #34495e; color: white; position: sticky; top: 0; z-index: 10; }
  .summary-row { background-color: #e8f4f8; cursor: pointer; transition: background-color 0.2s; }
  .summary-row:hover { background-color: #d1eaf3; }
  .error { color: #e74c3c; font-weight: bold; }
  .success { color: #27ae60; font-weight: bold; }
  .highlight-tps { color: #2980b9; font-weight: bold; }
  .highlight-rps { color: #d35400; font-weight: bold; }
`;
