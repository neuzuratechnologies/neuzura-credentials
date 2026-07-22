import QRCode from 'qrcode';

export async function generateQrDataUrl(text: string, size = 256): Promise<string> {
  return QRCode.toDataURL(text, {
    width: size,
    margin: 1,
    color: {
      dark: '#1e1b4b',
      light: '#ffffff',
    },
    errorCorrectionLevel: 'M',
  });
}

export async function generateQrSvg(text: string, size = 256): Promise<string> {
  return QRCode.toString(text, {
    type: 'svg',
    width: size,
    margin: 1,
    color: {
      dark: '#1e1b4b',
      light: '#ffffff',
    },
    errorCorrectionLevel: 'M',
  });
}
