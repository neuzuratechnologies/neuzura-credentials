import { jsPDF } from 'jspdf';

export interface CertificateData {
  title: string;
  recipientName: string;
  programName: string;
  programType: string;
  issueDate: string;
  credentialId: string;
  issuedBy: string;
  verificationUrl: string;
}

const ORG = {
  name: 'Neuzura Technologies',
  tagline: 'Innovation · AI · Robotics · Software · Research',
};

function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function generateCertificatePdf(data: CertificateData): Promise<Blob> {
  const width = 1123;
  const height = 794;
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [width, height],
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const cx = pageWidth / 2;

  // Background
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Outer border
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(3);
  doc.rect(24, 24, pageWidth - 48, pageHeight - 48, 'S');

  // Inner border
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(0.6);
  doc.rect(34, 34, pageWidth - 68, pageHeight - 68, 'S');

  // Corner accents
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(1.5);
  const cs = 24;
  // top-left
  doc.line(34, 34 + cs, 34 + cs, 34);
  // top-right
  doc.line(pageWidth - 34 - cs, 34, pageWidth - 34, 34 + cs);
  // bottom-left
  doc.line(34, pageHeight - 34 - cs, 34 + cs, pageHeight - 34);
  // bottom-right
  doc.line(pageWidth - 34 - cs, pageHeight - 34, pageWidth - 34, pageHeight - 34 - cs);

  // Organization name
  doc.setTextColor(30, 27, 75);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(ORG.name, cx, 88, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);
  doc.text(ORG.tagline, cx, 106, { align: 'center' });

  // Divider
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(1);
  doc.line(cx - 60, 124, cx + 60, 124);

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(42);
  doc.setTextColor(30, 27, 75);
  doc.text('Certificate', cx, 168, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.setTextColor(107, 114, 128);
  doc.text('of Achievement', cx, 192, { align: 'center' });

  // Presented to
  doc.setFontSize(12);
  doc.text('This certificate is proudly presented to', cx, 232, { align: 'center' });

  // Recipient
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(36);
  doc.setTextColor(37, 99, 235);
  doc.text(data.recipientName || '—', cx, 272, { align: 'center' });

  // Recipient underline
  const nameWidth = Math.min(
    (doc.getTextWidth(data.recipientName || '—') + 40),
    pageWidth - 160
  );
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.5);
  doc.line(cx - nameWidth / 2, 284, cx + nameWidth / 2, 284);

  // Description
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(55, 65, 81);
  const desc = `for successfully completing the ${data.programType}`;
  doc.text(desc, cx, 312, { align: 'center' });

  // Program name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(30, 27, 75);
  doc.text(data.programName || '—', cx, 344, { align: 'center' });

  // Credential title
  if (data.title && data.title !== data.programName) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(13);
    doc.setTextColor(107, 114, 128);
    doc.text(`Credential: ${data.title}`, cx, 366, { align: 'center' });
  }

  // Issue date
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(55, 65, 81);
  doc.text(`Issued on ${formatDate(data.issueDate)}`, cx, 404, { align: 'center' });

  // Footer row: signature | credential id | QR
  const footerY = pageHeight - 96;

  // Left: signature
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.5);
  doc.line(80, footerY, 240, footerY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);
  doc.text(data.issuedBy || ORG.name, 160, footerY + 16, { align: 'center' });
  doc.setFontSize(9);
  doc.text('Issued By', 160, footerY + 28, { align: 'center' });

  // Center: credential id
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 27, 75);
  doc.text('Credential ID', cx, footerY - 4, { align: 'center' });
  doc.setFont('courier', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(99, 102, 241);
  doc.text(data.credentialId, cx, footerY + 14, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(107, 114, 128);
  doc.text('Verify at verify.neuzura.com', cx, footerY + 28, { align: 'center' });

  // Right: QR code
  try {
    const { generateQrDataUrl } = await import('@/lib/qr');
    const qrData = await generateQrDataUrl(data.verificationUrl, 110);
    doc.addImage(qrData, 'PNG', pageWidth - 150, footerY - 48, 90, 90);
    doc.setFontSize(8);
    doc.setTextColor(107, 114, 128);
    doc.text('Scan to verify', pageWidth - 105, footerY + 50, { align: 'center' });
  } catch {
    // QR generation optional; skip on failure
  }

  return doc.output('blob');
}
