import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

interface QRCodeGeneratorProps {
  value: string;
  size?: number;
  className?: string;
}

export function QRCodeGenerator({ value, size = 100, className = '' }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const generateQR = async () => {
      if (!canvasRef.current) return;
      
      try {
        await QRCode.toCanvas(canvasRef.current, value, {
          width: size,
          margin: 1,
          color: {
            dark: '#000000',
            light: '#ffffff',
          },
        });
        setError(false);
      } catch (err) {
        console.error('QR Code generation failed:', err);
        setError(true);
      }
    };

    generateQR();
  }, [value, size]);

  if (error) {
    return (
      <div 
        className={`flex items-center justify-center bg-muted rounded ${className}`}
        style={{ width: size, height: size }}
      >
        <span className="text-xs text-muted-foreground">QR Error</span>
      </div>
    );
  }

  return (
    <canvas 
      ref={canvasRef} 
      className={`rounded ${className}`}
    />
  );
}

// Generate QR code as data URL for PDF embedding
export async function generateQRCodeDataURL(value: string, size: number = 100): Promise<string> {
  try {
    return await QRCode.toDataURL(value, {
      width: size,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });
  } catch (err) {
    console.error('QR Code data URL generation failed:', err);
    return '';
  }
}
