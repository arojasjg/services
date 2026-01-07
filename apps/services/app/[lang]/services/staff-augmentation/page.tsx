/**
 * Staff Augmentation Service Page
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
      title: 'Staff Augmentation',
      description: isSpanish
        ? 'Equipos dedicados de desarrolladores, analistas, arquitectos y especialistas en ERP, BI, Data e IA.'
        : 'Dedicated teams of developers, analysts, architects and specialists in ERP, BI, Data and AI.',
      keywords: isSpanish
        ? ['staff augmentation', 'desarrolladores', 'equipos dedicados', 'outsourcing', 'nearshore']
        : ['staff augmentation', 'developers', 'dedicated teams', 'outsourcing', 'nearshore'],
    },
    {
      name: 'GDS Services',
      domain: 'services.gdsgt.net',
      description: 'Professional Services',
      locales: ['es', 'en'],
      defaultLocale: 'es',
    },
    lang as 'es' | 'en',
    '/services/staff-augmentation'
  );
}

export default async function StaffAugmentationPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isSpanish = lang === 'es';

  const contactUrl = process.env.NODE_ENV === 'development' 
    ? `http://localhost:9001/${lang}/contact` 
    : `https://erp.grupogds.co/${lang}/contact`;

  const roles = isSpanish ? [
    { title: 'Desarrolladores Full-Stack', description: 'React, Node.js, Python, .NET, Java', icon: '👨‍💻' },
    { title: 'Analistas de Datos', description: 'SQL, Python, R, Power BI, Tableau', icon: '📊' },
    { title: 'Arquitectos de Software', description: 'Diseño de soluciones enterprise', icon: '🏗️' },
    { title: 'Especialistas ERP', description: 'Implementación y soporte de ERP', icon: '⚙️' },
    { title: 'Data Engineers', description: 'ETL, pipelines, data warehouse', icon: '🔧' },
    { title: 'DevOps Engineers', description: 'CI/CD, cloud, infraestructura', icon: '☁️' }
  ] : [
    { title: 'Full-Stack Developers', description: 'React, Node.js, Python, .NET, Java', icon: '👨‍💻' },
    { title: 'Data Analysts', description: 'SQL, Python, R, Power BI, Tableau', icon: '📊' },
    { title: 'Software Architects', description: 'Enterprise solution design', icon: '🏗️' },
    { title: 'ERP Specialists', description: 'ERP implementation and support', icon: '⚙️' },
    { title: 'Data Engineers', description: 'ETL, pipelines, data warehouse', icon: '🔧' },
    { title: 'DevOps Engineers', description: 'CI/CD, cloud, infrastructure', icon: '☁️' }
  ];

  return (
    <main>
      <HeroSection
        title="Staff Augmentation"
        description={
          isSpanish
            ? 'Amplía tu equipo con profesionales altamente calificados en tecnología, disponibles cuando los necesites.'
            : 'Expand your team with highly qualified technology professionals, available when you need them.'
        }
        cta={
          <a href={contactUrl}>
            <Button variant="primary" size="lg">
              {isSpanish ? 'Solicitar Talento' : 'Request Talent'}
            </Button>
          </a>
        }
      />

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {isSpanish ? 'Roles Disponibles' : 'Available Roles'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roles.map((role, idx) => (
              <Card key={idx} className="text-center">
                <div className="text-5xl mb-4">{role.icon}</div>
                <h3 className="text-xl font-bold mb-2">{role.title}</h3>
                <p className="text-gray-600">{role.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            {isSpanish ? '¿Por qué Staff Augmentation con GDS?' : 'Why Staff Augmentation with GDS?'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ Talento Pre-Vetado' : '✓ Pre-Vetted Talent'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Todos nuestros profesionales pasan por un riguroso proceso de selección.'
                  : 'All our professionals go through a rigorous selection process.'}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ Flexibilidad Total' : '✓ Total Flexibility'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Contrata por proyecto, tiempo parcial o tiempo completo.'
                  : 'Hire per project, part-time or full-time.'}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ Inicio Rápido' : '✓ Quick Start'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Profesionales disponibles en 1-2 semanas.'
                  : 'Professionals available in 1-2 weeks.'}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">
                {isSpanish ? '✓ Misma Zona Horaria' : '✓ Same Time Zone'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Trabajo sincronizado con tu equipo local.'
                  : 'Synchronized work with your local team.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={isSpanish ? '¿Necesitas ampliar tu equipo?' : 'Need to expand your team?'}
        description={
          isSpanish
            ? 'Cuéntanos qué roles necesitas y te conectaremos con los mejores profesionales.'
            : 'Tell us what roles you need and we will connect you with the best professionals.'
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
