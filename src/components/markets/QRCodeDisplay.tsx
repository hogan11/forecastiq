'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QRCodeDisplayProps {
  url: string;
  size?: number;
  title?: string;
}

export function QRCodeDisplay({ url, size = 200, title }: QRCodeDisplayProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    const generateQR = async () => {
      try {
        const dataUrl = await QRCode.toDataURL(url, {
          width: size,
          margin: 2,
          color: {
            dark: '#1e293b',
            light: '#ffffff',
          },
        });
        setQrDataUrl(dataUrl);
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    generateQR();
  }, [url, size]);

  if (!qrDataUrl) {
    return (
      <div 
        className="bg-gray-100 rounded-lg animate-pulse"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <img
          src={qrDataUrl}
          alt={`QR Code for ${title || 'voting'}`}
          width={size}
          height={size}
          className="rounded-lg"
        />
      </div>
      {title && (
        <p className="text-sm text-gray-600 text-center">{title}</p>
      )}
      <p className="text-xs text-gray-400">Scan to vote</p>
    </div>
  );
}
