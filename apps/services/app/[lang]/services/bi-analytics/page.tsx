/**
 * BI and Analytics Service Page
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
      title: isSpanish ? 'BI y Analytics' : 'BI and Analytics',
      description: isSpanish
        ? 'Dashboards personalizados, KPIs, reportes avanzados y análisis predictivo para tomar mejores decisiones de negocio.'
        : 'Custom dashboards, KPIs, advanced reports and predictive analytics for better business decisions.',
      keywords: isSpanish
        ? ['BI', 'Business Intelligence', 'Analytics', 'Dashboards', 'KPIs', 'Reportes']
        : ['BI', 'Business Intelligence', 'Analytics', 'Dashboards', 'KPIs', 'Reports'],
    },
    {
      name: 'GDS Services',
      domain: 'services.gdsgt.net',
      description: 'Professional Services',
      locales: ['es', 'en'],
      defaultLocale: 'es',
    },
    lang as 'es' | 'en',
    '/services/bi-analytics'
  );
}

export default async function BIAnalyticsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isSpanish = lang === 'es';

  const contactUrl = process.env.NODE_ENV === 'development' 
    ? `http://localhost:9001/${lang}/contact` 
    : `https://erp.grupogds.co/${lang}/contact`;

  const services = isSpanish ? [
    {
      title: 'Dashboards Personalizados',
      description: 'Visualizaciones interactivas con tus KPIs más importantes en tiempo real.',
      icon: '📊'
    },
    {
      title: 'Reportes Avanzados',
      description: 'Reportes automatizados con análisis profundo de tus datos de negocio.',
      icon: '📈'
    },
    {
      title: 'Análisis Predictivo',
      description: 'Modelos de machine learning para predecir tendencias y comportamientos.',
      icon: '🔮'
    },
    {
      title: 'Data Warehouse',
      description: 'Consolidación de datos de múltiples fuentes en un solo lugar.',
      icon: '🏢'
    },
    {
      title: 'KPIs y Métricas',
      description: 'Definición e implementación de indicadores clave de rendimiento.',
      icon: '🎯'
    },
    {
      title: 'Integraciones BI',
      description: 'Conectores con Power BI, Tableau, Looker Studio y más.',
      icon: '🔗'
    }
  ] : [
    {
      title: 'Custom Dashboards',
      description: 'Interactive visualizations with your most important KPIs in real-time.',
      icon: '📊'
    },
    {
      title: 'Advanced Reports',
      description: 'Automated reports with deep analysis of your business data.',
      icon: '📈'
    },
    {
      title: 'Predictive Analytics',
      description: 'Machine learning models to predict trends and behaviors.',
      icon: '🔮'
    },
    {
      title: 'Data Warehouse',
      description: 'Data consolidation from multiple sources in one place.',
      icon: '🏢'
    },
    {
      title: 'KPIs and Metrics',
      description: 'Definition and implementation of key performance indicators.',
      icon: '🎯'
    },
    {
      title: 'BI Integrations',
      description: 'Connectors with Power BI, Tableau, Looker Studio and more.',
      icon: '🔗'
    }
  ];

  return (
    <main>
      <HeroSection
        title={isSpanish ? 'BI y Analytics' : 'BI and Analytics'}
        description={
          isSpanish
            ? 'Transforma tus datos en decisiones inteligentes con dashboards personalizados, reportes avanzados y análisis predictivo.'
            : 'Transform your data into smart decisions with custom dashboards, advanced reports and predictive analytics.'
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
            {isSpanish ? 'Nuestros Servicios de BI' : 'Our BI Services'}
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

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            {isSpanish ? '¿Por qué elegir nuestros servicios de BI?' : 'Why choose our BI services?'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ Experiencia Comprobada' : '✓ Proven Experience'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Más de 50 proyectos de BI implementados exitosamente en diversas industrias.'
                  : 'Over 50 BI projects successfully implemented across various industries.'}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ Tecnología de Punta' : '✓ Cutting-edge Technology'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Utilizamos las mejores herramientas: Power BI, Tableau, Python, R y más.'
                  : 'We use the best tools: Power BI, Tableau, Python, R and more.'}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ ROI Medible' : '✓ Measurable ROI'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Nuestros clientes reportan mejoras del 30-50% en la toma de decisiones.'
                  : 'Our clients report 30-50% improvements in decision-making.'}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ Soporte Continuo' : '✓ Continuous Support'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Acompañamiento post-implementación y actualizaciones constantes.'
                  : 'Post-implementation support and constant updates.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={isSpanish ? '¿Listo para transformar tus datos?' : 'Ready to transform your data?'}
        description={
          isSpanish
            ? 'Agenda una consulta gratuita y descubre cómo podemos ayudarte a tomar mejores decisiones.'
            : 'Schedule a free consultation and discover how we can help you make better decisions.'
        }
        cta={
          <a href={contactUrl}>
            <Button variant="secondary" size="lg">
              {isSpanish ? 'Agendar Consulta' : 'Schedule Consultation'}
            </Button>
          </a>
        }
      />
    </main>
  );
}
