import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Advanced Reporting Utilities
 * 
 * Provides enhanced export functionality with formatting and customization
 */

/**
 * Export data to Excel with advanced formatting
 * @param {Array} data - Data to export
 * @param {Object} options - Export options
 */
export function exportToExcelAdvanced(data, options = {}) {
  const {
    filename = 'export',
    sheetName = 'Sheet1',
    columns = null,
    includeTimestamp = true,
    formatting = {},
    multipleSheets = null
  } = options;

  const workbook = XLSX.utils.book_new();

  if (multipleSheets) {
    // Export multiple sheets
    Object.entries(multipleSheets).forEach(([sheetName, sheetData]) => {
      const worksheet = XLSX.utils.json_to_sheet(sheetData);
      applyExcelFormatting(worksheet, formatting);
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    });
  } else {
    // Single sheet export
    const processedData = columns ? data.map(row => {
      const newRow = {};
      columns.forEach(col => {
        newRow[col.header] = row[col.accessorKey];
      });
      return newRow;
    }) : data;

    const worksheet = XLSX.utils.json_to_sheet(processedData);
    applyExcelFormatting(worksheet, formatting);
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  }

  const timestamp = includeTimestamp ? `_${new Date().toISOString().split('T')[0]}` : '';
  XLSX.writeFile(workbook, `${filename}${timestamp}.xlsx`);
}

/**
 * Apply formatting to Excel worksheet
 * @param {Object} worksheet - XLSX worksheet
 * @param {Object} formatting - Formatting options
 */
function applyExcelFormatting(worksheet, formatting) {
  const range = XLSX.utils.decode_range(worksheet['!ref']);
  
  // Auto-size columns
  const colWidths = [];
  for (let C = range.s.c; C <= range.e.c; ++C) {
    let maxWidth = 10;
    for (let R = range.s.r; R <= range.e.r; ++R) {
      const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
      const cell = worksheet[cellAddress];
      if (cell && cell.v) {
        const cellWidth = cell.v.toString().length;
        maxWidth = Math.max(maxWidth, cellWidth);
      }
    }
    colWidths.push({ wch: Math.min(maxWidth + 2, 50) });
  }
  worksheet['!cols'] = colWidths;

  // Apply custom formatting
  if (formatting.headerStyle) {
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const cellAddress = XLSX.utils.encode_cell({ r: 0, c: C });
      if (!worksheet[cellAddress]) continue;
      worksheet[cellAddress].s = formatting.headerStyle;
    }
  }
}

/**
 * Export data to PDF with advanced formatting
 * @param {Array} data - Data to export
 * @param {Object} options - Export options
 */
export function exportToPDFAdvanced(data, options = {}) {
  const {
    filename = 'export',
    title = 'Report',
    orientation = 'landscape',
    columns = null,
    includeTimestamp = true,
    includeHeader = true,
    includeFooter = true,
    headerText = '',
    footerText = '',
    styles = {}
  } = options;

  const doc = new jsPDF({
    orientation,
    unit: 'mm',
    format: 'a4'
  });

  // Add header
  if (includeHeader) {
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text(title, 14, 15);
    
    if (headerText) {
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(headerText, 14, 22);
    }

    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, headerText ? 28 : 22);
  }

  // Prepare table data
  const tableColumns = columns || Object.keys(data[0] || {}).map(key => ({
    header: key,
    dataKey: key
  }));

  const tableData = data.map(row => {
    const newRow = {};
    tableColumns.forEach(col => {
      newRow[col.dataKey] = row[col.dataKey] || row[col.header] || '';
    });
    return newRow;
  });

  // Add table
  autoTable(doc, {
    startY: includeHeader ? (headerText ? 32 : 26) : 10,
    head: [tableColumns.map(col => col.header)],
    body: tableData.map(row => tableColumns.map(col => row[col.dataKey])),
    theme: 'grid',
    headStyles: {
      fillColor: [13, 70, 137],
      textColor: 255,
      fontStyle: 'bold',
      halign: 'center',
      ...styles.headStyles
    },
    bodyStyles: {
      fontSize: 9,
      ...styles.bodyStyles
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245],
      ...styles.alternateRowStyles
    },
    margin: { top: 10, right: 10, bottom: 20, left: 10 },
    didDrawPage: (data) => {
      // Add footer
      if (includeFooter) {
        const pageCount = doc.internal.getNumberOfPages();
        doc.setFontSize(8);
        doc.text(
          footerText || `Page ${data.pageNumber} of ${pageCount}`,
          doc.internal.pageSize.getWidth() / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }
    }
  });

  const timestamp = includeTimestamp ? `_${new Date().toISOString().split('T')[0]}` : '';
  doc.save(`${filename}${timestamp}.pdf`);
}

/**
 * Export data to CSV
 * @param {Array} data - Data to export
 * @param {Object} options - Export options
 */
export function exportToCSV(data, options = {}) {
  const {
    filename = 'export',
    columns = null,
    includeTimestamp = true,
    delimiter = ','
  } = options;

  const processedData = columns ? data.map(row => {
    const newRow = {};
    columns.forEach(col => {
      newRow[col.header] = row[col.accessorKey];
    });
    return newRow;
  }) : data;

  const headers = Object.keys(processedData[0] || {});
  const csvContent = [
    headers.join(delimiter),
    ...processedData.map(row =>
      headers.map(header => {
        const value = row[header];
        // Escape values containing delimiter or quotes
        if (typeof value === 'string' && (value.includes(delimiter) || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(delimiter)
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const timestamp = includeTimestamp ? `_${new Date().toISOString().split('T')[0]}` : '';
  
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}${timestamp}.csv`;
  link.click();
  
  URL.revokeObjectURL(link.href);
}

/**
 * Generate summary statistics for data
 * @param {Array} data - Data array
 * @param {Array} numericFields - Fields to calculate statistics for
 * @returns {Object} - Summary statistics
 */
export function generateSummaryStats(data, numericFields) {
  const stats = {};

  numericFields.forEach(field => {
    const values = data.map(row => parseFloat(row[field])).filter(v => !isNaN(v));
    
    if (values.length === 0) {
      stats[field] = null;
      return;
    }

    const sum = values.reduce((a, b) => a + b, 0);
    const mean = sum / values.length;
    const sorted = [...values].sort((a, b) => a - b);
    const median = sorted.length % 2 === 0
      ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
      : sorted[Math.floor(sorted.length / 2)];

    stats[field] = {
      count: values.length,
      sum,
      mean,
      median,
      min: Math.min(...values),
      max: Math.max(...values),
      range: Math.max(...values) - Math.min(...values)
    };
  });

  return stats;
}

/**
 * Create pivot table from data
 * @param {Array} data - Source data
 * @param {string} rowField - Field for rows
 * @param {string} colField - Field for columns
 * @param {string} valueField - Field for values
 * @param {string} aggregation - Aggregation function ('sum', 'count', 'avg')
 * @returns {Object} - Pivot table data
 */
export function createPivotTable(data, rowField, colField, valueField, aggregation = 'sum') {
  const pivot = {};
  const colValues = new Set();

  data.forEach(row => {
    const rowKey = row[rowField];
    const colKey = row[colField];
    const value = parseFloat(row[valueField]) || 0;

    colValues.add(colKey);

    if (!pivot[rowKey]) {
      pivot[rowKey] = {};
    }

    if (!pivot[rowKey][colKey]) {
      pivot[rowKey][colKey] = { sum: 0, count: 0 };
    }

    pivot[rowKey][colKey].sum += value;
    pivot[rowKey][colKey].count += 1;
  });

  // Calculate aggregation
  Object.keys(pivot).forEach(rowKey => {
    Object.keys(pivot[rowKey]).forEach(colKey => {
      const cell = pivot[rowKey][colKey];
      if (aggregation === 'avg') {
        pivot[rowKey][colKey] = cell.sum / cell.count;
      } else if (aggregation === 'count') {
        pivot[rowKey][colKey] = cell.count;
      } else {
        pivot[rowKey][colKey] = cell.sum;
      }
    });
  });

  return {
    data: pivot,
    columns: Array.from(colValues)
  };
}

/**
 * Schedule report generation
 * @param {Function} reportFunction - Function to generate report
 * @param {string} schedule - Cron-like schedule string
 * @returns {number} - Interval ID
 */
export function scheduleReport(reportFunction, schedule) {
  // Simple implementation - in production, use a proper scheduler
  const intervals = {
    'daily': 24 * 60 * 60 * 1000,
    'weekly': 7 * 24 * 60 * 60 * 1000,
    'monthly': 30 * 24 * 60 * 60 * 1000
  };

  const interval = intervals[schedule] || intervals['daily'];
  
  return setInterval(() => {
    reportFunction();
  }, interval);
}

/**
 * Create dashboard-ready data
 * @param {Array} data - Source data
 * @param {Object} config - Dashboard configuration
 * @returns {Object} - Dashboard data
 */
export function createDashboardData(data, config) {
  const {
    kpis = [],
    charts = [],
    tables = []
  } = config;

  const dashboardData = {
    kpis: {},
    charts: {},
    tables: {}
  };

  // Calculate KPIs
  kpis.forEach(kpi => {
    const values = data.map(row => parseFloat(row[kpi.field])).filter(v => !isNaN(v));
    
    switch (kpi.type) {
      case 'sum':
        dashboardData.kpis[kpi.name] = values.reduce((a, b) => a + b, 0);
        break;
      case 'avg':
        dashboardData.kpis[kpi.name] = values.reduce((a, b) => a + b, 0) / values.length;
        break;
      case 'count':
        dashboardData.kpis[kpi.name] = values.length;
        break;
      case 'max':
        dashboardData.kpis[kpi.name] = Math.max(...values);
        break;
      case 'min':
        dashboardData.kpis[kpi.name] = Math.min(...values);
        break;
      default:
        dashboardData.kpis[kpi.name] = 0;
    }
  });

  return dashboardData;
}
