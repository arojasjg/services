/**
 * Security and Compliance Service Page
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
      title: isSpanish ? 'Seguridad y Compliance' : 'Security and Compliance',
      description: isSpanish
        ? 'Auditorías de seguridad, disaster recovery, IAM design, monitoreo y preparación para compliance (SOC 2, ISO 27001, GDPR).'
        : 'Security audits, disaster recovery, IAM design, monitoring and compliance readiness (SOC 2, ISO 27001, GDPR).',
      keywords: isSpanish
        ? ['seguridad', 'compliance', 'auditoría', 'ISO 27001', 'GDPR', 'SOC 2']
        : ['security', 'compliance', 'audit', 'ISO 27001', 'GDPR', 'SOC 2'],
    },
    {
      name: 'GDS Services',
      domain: 'services.gdsgt.net',
      description: 'Professional Services',
      locales: ['es', 'en'],
      defaultLocale: 'es',
    },
    lang as 'es' | 'en',
    '/services/security-compliance'
  );
}

export default async function SecurityCompliancePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isSpanish = lang === 'es';

  const contactUrl = process.env.NODE_ENV === 'development' 
    ? `http://localhost:9001/${lang}/contact` 
    : `https://erp.grupogds.co/${lang}/contact`;

  const services = isSpanish ? [
    { title: 'Auditorías de Seguridad', description: 'Evaluación completa de vulnerabilidades y riesgos', icon: '🔍' },
    { title: 'Disaster Recovery', description: 'Planes de recuperación ante desastres', icon: '🛡️' },
    { title: 'IAM Design', description: 'Diseño de gestión de identidades y accesos', icon: '🔐' },
    { title: 'Monitoreo 24/7', description: 'Vigilancia continua de amenazas', icon: '👁️' },
    { title: 'Compliance', description: 'Preparación para SOC 2, ISO 27001, GDPR', icon: '📋' },
    { title: 'Pentesting', description: 'Pruebas de penetración y ethical hacking', icon: '🎯' }
  ] : [
    { title: 'Security Audits', description: 'Complete vulnerability and risk assessment', icon: '🔍' },
    { title: 'Disaster Recovery', description: 'Disaster recovery plans', icon: '🛡️' },
    { title: 'IAM Design', description: 'Identity and access management design', icon: '🔐' },
    { title: '24/7 Monitoring', description: 'Continuous threat monitoring', icon: '👁️' },
    { title: 'Compliance', description: 'SOC 2, ISO 27001, GDPR readiness', icon: '📋' },
    { title: 'Pentesting', description: 'Penetration testing and ethical hacking', icon: '🎯' }
  ];

  return (
    <main>
      <HeroSection
        title={isSpanish ? 'Seguridad y Compliance' : 'Security and Compliance'}
        description={
          isSpanish
            ? 'Protege tus datos y cumple con las regulaciones internacionales con nuestros servicios especializados.'
            : 'Protect your data and comply with international regulations with our specialized services.'
        }
        cta={
          <a href={contactUrl}>
            <Button variant="primary" size="lg">
              {isSpanish ? 'Solicitar Auditoría' : 'Request Audit'}
            </Button>
          </a>
        }
      />

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            {isSpanish ? 'Servicios de Seguridad' : 'Security Services'}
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
        title={isSpanish ? '¿Necesitas fortalecer tu seguridad?' : 'Need to strengthen your security?'}
        description={
          isSpanish
            ? 'Agenda una consulta gratuita y evaluaremos tu nivel de seguridad actual.'
            : 'Schedule a free consultation and we will assess your current security level.'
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
