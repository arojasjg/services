import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GDS Services - Servicios Profesionales',
  description: 'Implementación, integraciones, staff augmentation y soporte especializado para ERP, BI, CRM, Data e IA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
