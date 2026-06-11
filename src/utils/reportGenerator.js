import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

/**
 * Report Generator Utility for LOS Multi-Partner Application
 * Generates Excel and PDF reports for FI, FCU, and PD modules
 * Compliant with banking standards and RBI compliance requirements
 */

// Report Type Constants
export const ReportTypes = {
  FI_PENDING: 'FI_Pending',
  FI_HISTORY: 'FI_History',
  FI_QUERIES: 'FI_Queries',
  FCU_UNCLAIMED: 'FCU_Unclaimed',
  FCU_SAMPLED: 'FCU_Sampled',
  FCU_HISTORY: 'FCU_History',
  FCU_QUERIES: 'FCU_Queries',
  PD_IN_PROGRESS: 'PD_InProgress',
  PD_HISTORY: 'PD_History',
  PD_QUERIES: 'PD_Queries',
};

// Column Definitions for Different Report Types
const FI_COLUMNS = [
  { key: 'id', header: 'Lead ID', width: 15 },
  { key: 'applicant', header: 'Applicant Name', width: 25 },
  { key: 'loanType', header: 'Loan Type', width: 20 },
  { key: 'amount', header: 'Loan Amount (₹)', width: 18 },
  { key: 'address', header: 'Address', width: 30 },
  { key: 'city', header: 'City', width: 15 },
  { key: 'area', header: 'Area', width: 15 },
  { key: 'branch', header: 'Branch', width: 15 },
  { key: 'pincode', header: 'Pincode', width: 12 },
  { key: 'fiType', header: 'FI Type', width: 15 },
  { key: 'employmentType', header: 'Employment Type', width: 18 },
  { key: 'status', header: 'FI Status', width: 15 },
  { key: 'assignedTo', header: 'Assigned To', width: 20 },
  { key: 'vendor', header: 'Vendor', width: 25 },
  { key: 'initiatedAt', header: 'FI Initiation Date', width: 20 },
  { key: 'completedAt', header: 'FI End Date', width: 20 },
  { key: 'tatDueAt', header: 'TAT Due Date', width: 20 },
  { key: 'tatStatus', header: 'TAT Status', width: 15 },
  { key: 'priority', header: 'Priority', width: 12 },
];

const FCU_COLUMNS = [
  { key: 'id', header: 'Lead ID', width: 15 },
  { key: 'applicant', header: 'Applicant Name', width: 25 },
  { key: 'loanType', header: 'Loan Type', width: 20 },
  { key: 'amount', header: 'Loan Amount (₹)', width: 18 },
  { key: 'city', header: 'City', width: 15 },
  { key: 'area', header: 'Area', width: 15 },
  { key: 'branch', header: 'Branch', width: 15 },
  { key: 'pincode', header: 'Pincode', width: 12 },
  { key: 'status', header: 'FCU Status', width: 15 },
  { key: 'fcuResult', header: 'FCU Result', width: 18 },
  { key: 'sampledDocsCount', header: 'Sampled Docs', width: 15 },
  { key: 'assignedTo', header: 'Assigned To', width: 20 },
  { key: 'vendor', header: 'Vendor', width: 25 },
  { key: 'initiatedAt', header: 'FCU Initiation Date', width: 20 },
  { key: 'completedAt', header: 'FCU Completed Date', width: 20 },
  { key: 'tatDueAt', header: 'TAT Due Date', width: 20 },
  { key: 'tatStatus', header: 'TAT Status', width: 15 },
  { key: 'priority', header: 'Priority', width: 12 },
];

const PD_COLUMNS = [
  { key: 'id', header: 'Lead ID', width: 15 },
  { key: 'applicant', header: 'Applicant Name', width: 25 },
  { key: 'loanType', header: 'Loan Type', width: 20 },
  { key: 'amount', header: 'Loan Amount (₹)', width: 18 },
  { key: 'businessAddress', header: 'Business Address - City', width: 25 },
  { key: 'branch', header: 'Source Branch', width: 15 },
  { key: 'pincode', header: 'Business Address Pincode', width: 20 },
  { key: 'status', header: 'PD Status', width: 15 },
  { key: 'assignedTo', header: 'Assigned To', width: 20 },
  { key: 'vendor', header: 'Vendor', width: 25 },
  { key: 'initiatedAt', header: 'PD Initiation Date', width: 20 },
  { key: 'completedAt', header: 'PD End Date', width: 20 },
  { key: 'tatDueAt', header: 'TAT Due Date', width: 20 },
  { key: 'tatStatus', header: 'TAT Status', width: 15 },
  { key: 'priority', header: 'Priority', width: 12 },
];

/**
 * Get columns based on report type
 */
function getColumnsForReportType(reportType) {
  if (reportType.startsWith('FI_')) return FI_COLUMNS;
  if (reportType.startsWith('FCU_')) return FCU_COLUMNS;
  if (reportType.startsWith('PD_')) return PD_COLUMNS;
  return FI_COLUMNS; // default
}

/**
 * Format date for display
 */
function formatDate(date) {
  if (!date) return 'N/A';
  const d = new Date(date);
  if (isNaN(d.getTime())) return 'N/A';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format currency
 */
function formatCurrency(amount) {
  if (!amount) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate TAT status
 */
function getTATStatus(tatDueAt, status) {
  if (status === 'Completed') return 'Met';
  const now = new Date();
  const due = new Date(tatDueAt);
  if (now > due) return 'Breached';
  const hoursLeft = (due - now) / (1000 * 60 * 60);
  if (hoursLeft < 24) return 'Critical';
  return 'On Track';
}

/**
 * Prepare data for export
 */
function prepareDataForExport(cases, columns) {
  return cases.map((caseItem) => {
    const row = {};
    columns.forEach((col) => {
      let value = caseItem[col.key];
      
      // Special formatting
      if (col.key === 'amount') {
        value = formatCurrency(value);
      } else if (col.key.includes('At') || col.key.includes('Date')) {
        value = formatDate(value);
      } else if (col.key === 'tatStatus') {
        value = getTATStatus(caseItem.tatDueAt, caseItem.status);
      } else if (col.key === 'businessAddress') {
        value = caseItem.city || 'N/A';
      }
      
      row[col.header] = value || 'N/A';
    });
    return row;
  });
}

/**
 * Calculate summary statistics
 */
function calculateSummary(cases) {
  const now = new Date();
  const total = cases.length;
  const completed = cases.filter((c) => c.status === 'Completed').length;
  const pending = total - completed;
  const breached = cases.filter((c) => {
    if (c.status === 'Completed') return false;
    return new Date(c.tatDueAt) < now;
  }).length;
  const tatMet = completed + (total - completed - breached);
  const tatMetPercentage = total > 0 ? ((tatMet / total) * 100).toFixed(1) : 0;
  
  const totalAmount = cases.reduce((sum, c) => sum + (c.amount || 0), 0);
  
  return {
    total,
    completed,
    pending,
    breached,
    tatMet,
    tatMetPercentage,
    totalAmount,
  };
}

/**
 * Export to Excel
 * @param {Array} cases - Array of case objects
 * @param {String} fileName - Output file name (without extension)
 * @param {String} reportType - Type of report (from ReportTypes)
 * @returns {void}
 */
export function exportToExcel(cases, fileName, reportType) {
  try {
    const columns = getColumnsForReportType(reportType);
    const data = prepareDataForExport(cases, columns);
    const summary = calculateSummary(cases);
    
    // Create workbook
    const wb = XLSX.utils.book_new();
    
    // Add metadata sheet
    const metadata = [
      ['Loan Origination System - Multi-Partner Application'],
      ['Report Type', reportType],
      ['Generated On', formatDate(new Date())],
      ['Total Cases', summary.total],
      ['Completed', summary.completed],
      ['Pending', summary.pending],
      ['TAT Breached', summary.breached],
      ['TAT Met %', `${summary.tatMetPercentage}%`],
      ['Total Loan Amount', formatCurrency(summary.totalAmount)],
      [],
    ];
    
    // Create data sheet with summary
    const ws = XLSX.utils.json_to_sheet(data);
    
    // Set column widths
    ws['!cols'] = columns.map((col) => ({ wch: col.width }));
    
    // Add to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Cases');
    
    // Add summary sheet
    const summarySheet = XLSX.utils.aoa_to_sheet(metadata);
    XLSX.utils.book_append_sheet(wb, summarySheet, 'Summary');
    
    // Generate and download
    XLSX.writeFile(wb, `${fileName}.xlsx`);
    
    return { success: true, count: cases.length };
  } catch (error) {
    console.error('Excel export failed:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Export to PDF
 * @param {Array} cases - Array of case objects
 * @param {String} fileName - Output file name (without extension)
 * @param {String} reportType - Type of report (from ReportTypes)
 * @returns {void}
 */
export function exportToPDF(cases, fileName, reportType) {
  try {
    const columns = getColumnsForReportType(reportType);
    const data = prepareDataForExport(cases, columns);
    const summary = calculateSummary(cases);
    
    // Create PDF
    const doc = new jsPDF('landscape', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    
    // Header
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Loan Origination System', pageWidth / 2, 15, { align: 'center' });
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text('Multi-Partner Application Report', pageWidth / 2, 22, { align: 'center' });
    
    // Report Info
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Report: ${reportType}`, 14, 30);
    doc.text(`Generated: ${formatDate(new Date())}`, 14, 36);
    
    // Summary Box
    const summaryY = 42;
    doc.setDrawColor(13, 70, 137); // Primary blue
    doc.setLineWidth(0.5);
    doc.rect(14, summaryY, pageWidth - 28, 18);
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    const colWidth = (pageWidth - 28) / 6;
    doc.text(`Total: ${summary.total}`, 18, summaryY + 6);
    doc.text(`Completed: ${summary.completed}`, 18 + colWidth, summaryY + 6);
    doc.text(`Pending: ${summary.pending}`, 18 + colWidth * 2, summaryY + 6);
    doc.text(`TAT Breach: ${summary.breached}`, 18 + colWidth * 3, summaryY + 6);
    doc.text(`TAT Met: ${summary.tatMetPercentage}%`, 18 + colWidth * 4, summaryY + 6);
    doc.text(`Amt: ${formatCurrency(summary.totalAmount)}`, 18 + colWidth * 5, summaryY + 6);
    
    // Table
    const tableColumns = columns.slice(0, 10).map((col) => col.header); // Limit columns for PDF
    const tableData = data.map((row) =>
      columns.slice(0, 10).map((col) => row[col.header] || 'N/A')
    );
    
    doc.autoTable({
      head: [tableColumns],
      body: tableData,
      startY: summaryY + 22,
      theme: 'grid',
      styles: {
        fontSize: 7,
        cellPadding: 2,
      },
      headStyles: {
        fillColor: [13, 70, 137],
        textColor: 255,
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      margin: { left: 14, right: 14 },
      didDrawPage: (data) => {
        // Footer
        doc.setFontSize(8);
        doc.setTextColor(100);
        doc.text(
          `Page ${doc.internal.getCurrentPageInfo().pageNumber}`,
          pageWidth / 2,
          pageHeight - 10,
          { align: 'center' }
        );
      },
    });
    
    // Save
    doc.save(`${fileName}.pdf`);
    
    return { success: true, count: cases.length };
  } catch (error) {
    console.error('PDF export failed:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Generate standardized file name
 */
export function generateFileName(module, bucket, extension = 'xlsx') {
  const date = new Date().toISOString().split('T')[0];
  const sanitizedBucket = bucket.replace(/[^a-zA-Z0-9]/g, '_');
  return `${module}_${sanitizedBucket}_${date}.${extension}`;
}

/**
 * Quick export wrapper for FI reports
 */
export function exportFIReport(cases, bucket, format = 'excel') {
  const reportType = `FI_${bucket}`;
  const fileName = generateFileName('FI', bucket, format === 'pdf' ? 'pdf' : 'xlsx');
  
  if (format === 'pdf') {
    return exportToPDF(cases, fileName.replace('.pdf', ''), reportType);
  }
  return exportToExcel(cases, fileName.replace('.xlsx', ''), reportType);
}

/**
 * Quick export wrapper for FCU reports
 */
export function exportFCUReport(cases, bucket, format = 'excel') {
  const reportType = `FCU_${bucket}`;
  const fileName = generateFileName('FCU', bucket, format === 'pdf' ? 'pdf' : 'xlsx');
  
  if (format === 'pdf') {
    return exportToPDF(cases, fileName.replace('.pdf', ''), reportType);
  }
  return exportToExcel(cases, fileName.replace('.xlsx', ''), reportType);
}

/**
 * Quick export wrapper for PD reports
 */
export function exportPDReport(cases, bucket, format = 'excel') {
  const reportType = `PD_${bucket}`;
  const fileName = generateFileName('PD', bucket, format === 'pdf' ? 'pdf' : 'xlsx');
  
  if (format === 'pdf') {
    return exportToPDF(cases, fileName.replace('.pdf', ''), reportType);
  }
  return exportToExcel(cases, fileName.replace('.xlsx', ''), reportType);
}
