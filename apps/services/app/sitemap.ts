import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://services.gdsgt.net';
  const currentDate = new Date().toISOString();

  const services = [
    'erp-implementation',
    'bi-analytics',
    'integrations',
    'security-compliance',
    'data-engineering',
    'staff-augmentation',
  ];

  return [
    // Homepage
    {
      url: `${baseUrl}/es`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 1.0,
      alternates: {
        languages: {
          es: `${baseUrl}/es`,
          en: `${baseUrl}/en`,
        },
      },
    },

    // Services
    ...services.map((service) => ({
      url: `${baseUrl}/es/services/${service}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
