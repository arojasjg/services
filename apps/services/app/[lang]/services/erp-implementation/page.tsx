/**
 * ERP Implementation Service Page
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { HeroSection, CTASection } from '@gds/ui/layouts';
import { Card, Badge, Button } from '@gds/ui';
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
      title: isSpanish ? 'Implementación de ERP' : 'ERP Implementation',
      description: isSpanish
        ? 'Implementación completa de GDS ONE con análisis, configuración, migración de datos, capacitación y soporte. Metodología probada con 100+ implementaciones exitosas.'
        : 'Complete GDS ONE implementation with analysis, configuration, data migration, training and support. Proven methodology with 100+ successful implementations.',
      keywords: isSpanish
        ? ['implementación ERP', 'consultoría ERP', 'migración de datos', 'capacitación ERP']
        : ['ERP implementation', 'ERP consulting', 'data migration', 'ERP training'],
    },
    {
      name: 'GDS Services',
      domain: 'services.gdsgt.net',
      description: 'Professional Services',
      locales: ['es', 'en'],
      defaultLocale: 'es',
    },
    lang as 'es' | 'en',
    '/services/erp-implementation'
  );
}

export default async function ERPImplementationPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isSpanish = lang === 'es';

  const content = {
    es: {
      hero: {
        title: 'Implementación de ERP',
        description:
          'Implementamos GDS ONE de principio a fin con una metodología probada. Desde análisis hasta go-live y más allá.',
      },
      overview: {
        title: '¿Qué incluye?',
        description:
          'Nuestra implementación de ERP es completa y garantiza el éxito de tu proyecto.',
      },
      phases: {
        title: 'Metodología de Implementación',
        items: [
          {
            phase: 'Fase 1: Análisis y Diseño',
            duration: '2-4 semanas',
            deliverables: [
              'Análisis de procesos actuales (as-is)',
              'Diseño de procesos futuros (to-be)',
              'Definición de requerimientos',
              'Arquitectura de solución',
              'Plan de proyecto detallado',
            ],
          },
          {
            phase: 'Fase 2: Configuración',
            duration: '4-6 semanas',
            deliverables: [
              'Configuración de módulos',
              'Configuración de seguridad y permisos',
              'Configuración de workflows',
              'Configuración de reportes',
              'Desarrollo de personalizaciones',
            ],
          },
          {
            phase: 'Fase 3: Migración de Datos',
            duration: '2-3 semanas',
            deliverables: [
              'Limpieza y validación de datos',
              'Mapeo de datos',
              'Scripts de migración',
              'Migración de datos maestros',
              'Migración de saldos iniciales',
            ],
          },
          {
            phase: 'Fase 4: Capacitación',
            duration: '2-3 semanas',
            deliverables: [
              'Capacitación de super users',
              'Capacitación de usuarios finales',
              'Manuales de usuario',
              'Videos de capacitación',
              'Sesiones de Q&A',
            ],
          },
          {
            phase: 'Fase 5: Go-Live',
            duration: '1-2 semanas',
            deliverables: [
              'Plan de go-live',
              'Ejecución de go-live',
              'Soporte intensivo',
              'Monitoreo 24/7',
              'Resolución de issues',
            ],
          },
          {
            phase: 'Fase 6: Post Go-Live',
            duration: '4 semanas',
            deliverables: [
              'Estabilización del sistema',
              'Optimización de procesos',
              'Capacitación adicional',
              'Documentación de lecciones aprendidas',
              'Plan de mejora continua',
            ],
          },
        ],
      },
      packages: {
        title: 'Paquetes de Implementación',
        items: [
          {
            name: 'Fast Start',
            description: 'Para empresas pequeñas con procesos simples',
            duration: '2-3 meses',
            users: 'Hasta 10 usuarios',
            modules: '3-5 módulos',
            price: 'Desde $99',
            features: [
              'Parametrización inicial',
              'Catálogo base de productos/servicios',
              'Capacitación básica (2 sesiones)',
              'Soporte durante go-live (1 semana)',
            ],
          },
          {
            name: 'Scale',
            description: 'Para empresas medianas con procesos complejos',
            duration: '3-6 meses',
            users: 'Hasta 50 usuarios',
            modules: '5-10 módulos',
            price: 'Desde $1,199',
            features: [
              'Todo Fast Start',
              'Migración de datos estándar',
              'Configuración de procesos',
              '1 integración estándar incluida',
              'Capacitación avanzada (4 sesiones)',
              'Soporte durante go-live (2 semanas)',
            ],
            popular: true,
          },
          {
            name: 'Holdings',
            description: 'Para empresas grandes con múltiples entidades',
            duration: '6-12 meses',
            users: 'Ilimitados',
            modules: 'Todos los módulos',
            price: 'Desde $2,399',
            features: [
              'Todo Scale',
              'Configuración multiempresa',
              'Gobierno de datos centralizado',
              'Consolidación operativa',
              'Despliegue por fases',
              'Change management',
              'Soporte durante go-live (1 mes)',
            ],
          },
        ],
      },
      success: {
        title: 'Casos de Éxito',
        items: [
          {
            company: 'Distribuidora La Económica',
            industry: 'Distribución',
            challenge: 'Control de inventario en múltiples bodegas',
            result: 'Reducción de 40% en pérdidas por desabastecimiento',
            duration: '3 meses',
          },
          {
            company: 'Textiles Modernos',
            industry: 'Manufactura',
            challenge: 'Trazabilidad de producción y costos',
            result: 'Visibilidad completa de costos por orden de producción',
            duration: '4 meses',
          },
          {
            company: 'Farmacias Salud Plus',
            industry: 'Retail',
            challenge: 'Control de vencimientos y lotes',
            result: 'Reducción de 85% en pérdidas por vencimientos',
            duration: '2 meses',
          },
        ],
      },
      cta: {
        title: '¿Listo para implementar GDS ONE?',
        description: 'Agenda una consultoría gratuita y te mostramos cómo podemos ayudarte.',
        button: 'Solicitar Propuesta',
      },
    },
    en: {
      hero: {
        title: 'ERP Implementation',
        description:
          'We implement GDS ONE end-to-end with a proven methodology. From analysis to go-live and beyond.',
      },
      overview: {
        title: 'What\'s included?',
        description: 'Our ERP implementation is complete and guarantees your project success.',
      },
      phases: {
        title: 'Implementation Methodology',
        items: [
          {
            phase: 'Phase 1: Analysis & Design',
            duration: '2-4 weeks',
            deliverables: [
              'Current process analysis (as-is)',
              'Future process design (to-be)',
              'Requirements definition',
              'Solution architecture',
              'Detailed project plan',
            ],
          },
          {
            phase: 'Phase 2: Configuration',
            duration: '4-6 weeks',
            deliverables: [
              'Module configuration',
              'Security and permissions setup',
              'Workflow configuration',
              'Report configuration',
              'Custom development',
            ],
          },
          {
            phase: 'Phase 3: Data Migration',
            duration: '2-3 weeks',
            deliverables: [
              'Data cleansing and validation',
              'Data mapping',
              'Migration scripts',
              'Master data migration',
              'Opening balances migration',
            ],
          },
          {
            phase: 'Phase 4: Training',
            duration: '2-3 weeks',
            deliverables: [
              'Super user training',
              'End user training',
              'User manuals',
              'Training videos',
              'Q&A sessions',
            ],
          },
          {
            phase: 'Phase 5: Go-Live',
            duration: '1-2 weeks',
            deliverables: [
              'Go-live plan',
              'Go-live execution',
              'Intensive support',
              '24/7 monitoring',
              'Issue resolution',
            ],
          },
          {
            phase: 'Phase 6: Post Go-Live',
            duration: '4 weeks',
            deliverables: [
              'System stabilization',
              'Process optimization',
              'Additional training',
              'Lessons learned documentation',
              'Continuous improvement plan',
            ],
          },
        ],
      },
      packages: {
        title: 'Implementation Packages',
        items: [
          {
            name: 'Fast Start',
            description: 'For small companies with simple processes',
            duration: '2-3 months',
            users: 'Up to 10 users',
            modules: '3-5 modules',
            price: 'From $99',
            features: [
              'Initial parameterization',
              'Base catalog of products/services',
              'Basic training (2 sessions)',
              'Support during go-live (1 week)',
            ],
          },
          {
            name: 'Scale',
            description: 'For medium companies with complex processes',
            duration: '3-6 months',
            users: 'Up to 50 users',
            modules: '5-10 modules',
            price: 'From $1,199',
            features: [
              'All Fast Start',
              'Standard data migration',
              'Process configuration',
              '1 standard integration included',
              'Advanced training (4 sessions)',
              'Support during go-live (2 weeks)',
            ],
            popular: true,
          },
          {
            name: 'Holdings',
            description: 'For large companies with multiple entities',
            duration: '6-12 months',
            users: 'Unlimited',
            modules: 'All modules',
            price: 'From $2,399',
            features: [
              'All Scale',
              'Multi-company configuration',
              'Centralized data governance',
              'Operational consolidation',
              'Phased deployment',
              'Change management',
              'Support during go-live (1 month)',
            ],
          },
        ],
      },
      success: {
        title: 'Success Stories',
        items: [
          {
            company: 'La Económica Distributor',
            industry: 'Distribution',
            challenge: 'Inventory control across multiple warehouses',
            result: '40% reduction in stockout losses',
            duration: '3 months',
          },
          {
            company: 'Modern Textiles',
            industry: 'Manufacturing',
            challenge: 'Production traceability and costs',
            result: 'Complete cost visibility per production order',
            duration: '4 months',
          },
          {
            company: 'Salud Plus Pharmacies',
            industry: 'Retail',
            challenge: 'Expiration and batch control',
            result: '85% reduction in expiration losses',
            duration: '2 months',
          },
        ],
      },
      cta: {
        title: 'Ready to implement GDS ONE?',
        description: 'Schedule a free consultation and we\'ll show you how we can help.',
        button: 'Request Proposal',
      },
    },
  };

  const t = isSpanish ? content.es : content.en;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <HeroSection title={t.hero.title} description={t.hero.description} />

      {/* Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-4 text-center">{t.overview.title}</h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            {t.overview.description}
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">
                {isSpanish ? 'Metodología Probada' : 'Proven Methodology'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? '100+ implementaciones exitosas con nuestra metodología'
                  : '100+ successful implementations with our methodology'}
              </p>
            </Card>

            <Card>
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="text-xl font-bold mb-2">
                {isSpanish ? 'Tiempo Predecible' : 'Predictable Timeline'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Plazos claros y cumplimiento de fechas comprometidas'
                  : 'Clear timelines and committed date compliance'}
              </p>
            </Card>

            <Card>
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-bold mb-2">
                {isSpanish ? 'Garantía de Éxito' : 'Success Guarantee'}
              </h3>
              <p className="text-gray-600">
                {isSpanish
                  ? 'Soporte hasta que el sistema esté estable y funcionando'
                  : 'Support until system is stable and running'}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.phases.title}</h2>

          <div className="space-y-8">
            {t.phases.items.map((phase, idx) => (
              <Card key={idx}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {idx + 1}
                  </div>

                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">{phase.phase}</h3>
                      <Badge variant="info">{phase.duration}</Badge>
                    </div>

                    <ul className="space-y-2">
                      {phase.deliverables.map((deliverable, dIdx) => (
                        <li key={dIdx} className="flex items-start">
                          <span className="text-green-600 mr-2">✓</span>
                          <span className="text-gray-700">{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.packages.title}</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {t.packages.items.map((pkg, idx) => (
              <Card key={idx} className={pkg.popular ? 'border-2 border-blue-600' : ''}>
                {pkg.popular && (
                  <Badge variant="primary" className="mb-4">
                    {isSpanish ? 'Más Popular' : 'Most Popular'}
                  </Badge>
                )}

                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-gray-600 mb-4">{pkg.description}</p>

                <div className="text-3xl font-bold text-blue-600 mb-6">{pkg.price}</div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">⏱️</span>
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">👥</span>
                    <span>{pkg.users}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">📦</span>
                    <span>{pkg.modules}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-sm">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href={`/${lang}/contact`}>
                  <Button variant={pkg.popular ? 'primary' : 'outline'} className="w-full">
                    {isSpanish ? 'Solicitar Cotización' : 'Request Quote'}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.success.title}</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {t.success.items.map((story, idx) => (
              <Card key={idx}>
                <Badge variant="info" className="mb-4">
                  {story.industry}
                </Badge>
                <h3 className="text-xl font-bold mb-3">{story.company}</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold">
                      {isSpanish ? 'Desafío:' : 'Challenge:'}
                    </span>
                    <p className="text-gray-600">{story.challenge}</p>
                  </div>
                  <div>
                    <span className="font-semibold">
                      {isSpanish ? 'Resultado:' : 'Result:'}
                    </span>
                    <p className="text-gray-600">{story.result}</p>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <span className="mr-2">⏱️</span>
                    <span>{story.duration}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        variant="gradient"
        title={t.cta.title}
        description={t.cta.description}
        cta={
          <Link href={`/${lang}/contact`}>
            <Button variant="secondary" size="lg">
              {t.cta.button}
            </Button>
          </Link>
        }
      />
    </div>
  );
}
