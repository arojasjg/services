/**
 * Data Engineering Service Page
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
      title: isSpanish ? 'Data Engineering' : 'Data Engineering',
      description: isSpanish
        ? 'ETL/ELT, data warehouse, calidad de datos, pipelines y arquitectura de datos para empresas data-driven.'
        : 'ETL/ELT, data warehouse, data quality, pipelines and data architecture for data-driven companies.',
      keywords: isSpanish
        ? ['data engineering', 'ETL', 'data warehouse', 'pipelines', 'big data']
        : ['data engineering', 'ETL', 'data warehouse', 'pipelines', 'big data'],
    },
    {
      name: 'GDS Services',
      domain: 'services.gdsgt.net',
      description: 'Professional Services',
      locales: ['es', 'en'],
      defaultLocale: 'es',
    },
    lang as 'es' | 'en',
    '/services/data-engineering'
  );
}

export default async function DataEngineeringPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isSpanish = lang === 'es';

  const contactUrl = process.env.NODE_ENV === 'development' 
    ? `http://localhost:9001/${lang}/contact` 
    : `https://erp.grupogds.co/${lang}/contact`;

  const services = isSpanish ? [
    { title: 'ETL/ELT', description: 'Pipelines de datos robustos y escalables', icon: '🔄' },
    { title: 'Data Warehouse', description: 'Diseño e implementación de DWH', icon: '🏢' },
    { title: 'Data Quality', description: 'Validación y limpieza de datos', icon: '✨' },
    { title: 'Data Pipelines', description: 'Automatización de flujos de datos', icon: '⚙️' },
    { title: 'Arquitectura de Datos', description: 'Diseño de arquitecturas modernas', icon: '🏗️' },
    { title: 'Big Data', description: 'Procesamiento de grandes volúmenes', icon: '📊' }
  ] : [
    { title: 'ETL/ELT', description: 'Robust and scalable data pipelines', icon: '🔄' },
    { title: 'Data Warehouse', description: 'DWH design and implementation', icon: '🏢' },
    { title: 'Data Quality', description: 'Data validation and cleansing', icon: '✨' },
    { title: 'Data Pipelines', description: 'Data flow automation', icon: '⚙️' },
    { title: 'Data Architecture', description: 'Modern architecture design', icon: '🏗️' },
    { title: 'Big Data', description: 'Large volume processing', icon: '📊' }
  ];

  return (
    <main>
      <HeroSection
        title="Data Engineering"
        description={
          isSpanish
            ? 'Construye una infraestructura de datos sólida y escalable para impulsar tu negocio.'
            : 'Build a solid and scalable data infrastructure to drive your business.'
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
            {isSpanish ? 'Servicios de Data Engineering' : 'Data Engineering Services'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Card key={idx} className="text-center">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={isSpanish ? '¿Necesitas ayuda con tus datos?' : 'Need help with your data?'}
        description={
          isSpanish
            ? 'Contáctanos y te ayudaremos a construir una arquitectura de datos moderna.'
            : 'Contact us and we will help you build a modern data architecture.'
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
