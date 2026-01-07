import { HeroSection, FeatureGrid, CTASection } from '@gds/ui';
import { Button, Card } from '@gds/ui';
import Link from 'next/link';

export default async function ServicesHomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isSpanish = lang === 'es';
  
  // Determine contact URL based on environment
  const contactUrl = process.env.NODE_ENV === 'development' 
    ? `http://localhost:9001/${lang}/contact` 
    : `https://erp.grupogds.co/${lang}/contact`;

  const coreServices = [
    {
      id: 'erp-implementation',
      title: isSpanish ? 'Implementación ERP' : 'ERP Implementation',
      description: isSpanish
        ? 'Implementación completa de ERP con análisis, configuración, migración de datos y capacitación'
        : 'Complete ERP implementation with analysis, configuration, data migration and training',
    },
    {
      id: 'bi-analytics',
      title: isSpanish ? 'BI y Analytics' : 'BI and Analytics',
      description: isSpanish
        ? 'Dashboards personalizados, KPIs, reportes avanzados y análisis predictivo'
        : 'Custom dashboards, KPIs, advanced reports and predictive analytics',
    },
    {
      id: 'integrations',
      title: isSpanish ? 'Integraciones' : 'Integrations',
      description: isSpanish
        ? 'Conectores BI, CRM, data warehouse, pagos, mensajería y APIs personalizadas'
        : 'BI connectors, CRM, data warehouse, payments, messaging and custom APIs',
    },
    {
      id: 'security-compliance',
      title: isSpanish ? 'Seguridad y Compliance' : 'Security and Compliance',
      description: isSpanish
        ? 'Auditorías, disaster recovery, IAM design, monitoreo y preparación para compliance'
        : 'Audits, disaster recovery, IAM design, monitoring and compliance readiness',
    },
    {
      id: 'data-engineering',
      title: isSpanish ? 'Data Engineering' : 'Data Engineering',
      description: isSpanish
        ? 'ETL/ELT, data warehouse, calidad de datos, pipelines y arquitectura de datos'
        : 'ETL/ELT, data warehouse, data quality, pipelines and data architecture',
    },
    {
      id: 'staff-augmentation',
      title: 'Staff Augmentation',
      description: isSpanish
        ? 'Equipos dedicados de desarrolladores, analistas, arquitectos y especialistas'
        : 'Dedicated teams of developers, analysts, architects and specialists',
    },
  ];

  return (
    <main>
      <HeroSection
        title={isSpanish ? 'Servicios Profesionales' : 'Professional Services'}
        description={
          isSpanish
            ? 'Implementación, integraciones, staff augmentation y soporte especializado para ERP, BI, CRM, Data e IA'
            : 'Implementation, integrations, staff augmentation and specialized support for ERP, BI, CRM, Data and AI'
        }
        cta={
          <>
            <a href={contactUrl}>
              <Button variant="primary" size="lg">
                {isSpanish ? 'Solicitar Propuesta' : 'Request Proposal'}
              </Button>
            </a>
            <a href={contactUrl}>
              <Button variant="outline" size="lg">
                {isSpanish ? 'Agendar Llamada' : 'Schedule Call'}
              </Button>
            </a>
          </>
        }
        centered
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            {isSpanish ? 'Nuestros Servicios' : 'Our Services'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((service) => (
              <Link key={service.id} href={`/${lang}/services/${service.id}`}>
                <Card variant="clickable" padding="lg">
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-secondary-600 mb-4">{service.description}</p>
                  <span className="text-primary-600 font-medium">
                    {isSpanish ? 'Ver detalles →' : 'View details →'}
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        variant="primary"
        title={isSpanish ? '¿Necesitas un equipo dedicado?' : 'Need a dedicated team?'}
        description={
          isSpanish
            ? 'Contamos con desarrolladores, analistas y arquitectos especializados en ERP, BI, Data e IA'
            : 'We have developers, analysts and architects specialized in ERP, BI, Data and AI'
        }
        cta={
          <a href={contactUrl}>
            <Button variant="secondary" size="lg">
              {isSpanish ? 'Hablar con Reclutamiento' : 'Talk to Recruitment'}
            </Button>
          </a>
        }
      />
    </main>
  );
}
