/**
 * Integrations Service Page
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { HeroSection, CTASection } from '@gds/ui/layouts';
import { Card, Button } from '@gds/ui';
import { generateMetadata as generateSEOMetadata } from '@gds/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isSpanish = lang === 'es';

  return generateSEOMetadata(
    {
      title: isSpanish ? 'Integraciones' : 'Integrations',
      description: isSpanish
        ? 'Conectores BI, CRM, data warehouse, pagos, mensajería y APIs personalizadas para integrar todos tus sistemas.'
        : 'BI connectors, CRM, data warehouse, payments, messaging and custom APIs to integrate all your systems.',
      keywords: isSpanish
        ? ['integraciones', 'API', 'conectores', 'webhooks', 'middleware']
        : ['integrations', 'API', 'connectors', 'webhooks', 'middleware'],
    },
    {
      name: 'GDS Services',
      domain: 'services.gdsgt.net',
      description: 'Professional Services',
      locales: ['es', 'en'],
      defaultLocale: 'es',
    },
    lang as 'es' | 'en',
    '/services/integrations'
  );
}

export default async function IntegrationsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isSpanish = lang === 'es';

  const contactUrl = process.env.NODE_ENV === 'development' 
    ? `http://localhost:9001/${lang}/contact` 
    : `https://erp.grupogds.co/${lang}/contact`;

  const integrations = isSpanish ? [
    { title: 'APIs REST', description: 'Desarrollo de APIs personalizadas para conectar tus sistemas', icon: '🔌' },
    { title: 'Webhooks', description: 'Notificaciones en tiempo real entre aplicaciones', icon: '📡' },
    { title: 'ETL/ELT', description: 'Extracción, transformación y carga de datos', icon: '🔄' },
    { title: 'Conectores BI', description: 'Power BI, Tableau, Looker Studio, Metabase', icon: '📊' },
    { title: 'Pagos', description: 'Stripe, PayPal, Mercado Pago, Visanet', icon: '💳' },
    { title: 'Mensajería', description: 'WhatsApp, Telegram, Slack, Email', icon: '💬' }
  ] : [
    { title: 'REST APIs', description: 'Custom API development to connect your systems', icon: '🔌' },
    { title: 'Webhooks', description: 'Real-time notifications between applications', icon: '📡' },
    { title: 'ETL/ELT', description: 'Extract, transform and load data', icon: '🔄' },
    { title: 'BI Connectors', description: 'Power BI, Tableau, Looker Studio, Metabase', icon: '📊' },
    { title: 'Payments', description: 'Stripe, PayPal, Mercado Pago, Visanet', icon: '💳' },
    { title: 'Messaging', description: 'WhatsApp, Telegram, Slack, Email', icon: '💬' }
  ];

  return (
    <main>
      <HeroSection
        title={isSpanish ? 'Integraciones' : 'Integrations'}
        description={
          isSpanish
            ? 'Conecta todos tus sistemas y aplicaciones con integraciones robustas, seguras y escalables.'
            : 'Connect all your systems and applications with robust, secure and scalable integrations.'
        }
        cta={
          <a href={contactUrl}>
            <Button variant="primary" size="lg">
              {isSpanish ? 'Solicitar Cotización' : 'Request Quote'}
            </Button>
          </a>
        }
      />

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {isSpanish ? 'Tipos de Integraciones' : 'Integration Types'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrations.map((integration, idx) => (
              <Card key={idx} className="text-center">
                <div className="text-5xl mb-4">{integration.icon}</div>
                <h3 className="text-xl font-bold mb-2">{integration.title}</h3>
                <p className="text-gray-600">{integration.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={isSpanish ? '¿Necesitas una integración personalizada?' : 'Need a custom integration?'}
        description={
          isSpanish
            ? 'Contáctanos y te ayudaremos a conectar todos tus sistemas de forma eficiente.'
            : 'Contact us and we will help you connect all your systems efficiently.'
        }
        cta={
          <a href={contactUrl}>
            <Button variant="secondary" size="lg">
              {isSpanish ? 'Hablar con un Experto' : 'Talk to an Expert'}
            </Button>
          </a>
        }
      />
    </main>
  );
}
