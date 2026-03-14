import { MetadataRoute } from 'next';

const BASE_URL = 'https://slimpdf.org';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // English
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE_URL}/tools/compress-pdf`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/tools/merge-pdf`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/tools/compress-image`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/tools/resize-image`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/tools/convert-image`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    // Spanish
    { url: `${BASE_URL}/es`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/es/herramientas/comprimir-pdf`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/herramientas/unir-pdf`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/herramientas/comprimir-imagen`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/herramientas/redimensionar-imagen`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/herramientas/convertir-imagen`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    // German
    { url: `${BASE_URL}/de`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/de/werkzeuge/pdf-komprimieren`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/werkzeuge/pdf-zusammenfuegen`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/werkzeuge/bild-komprimieren`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/werkzeuge/bild-skalieren`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/werkzeuge/bild-konvertieren`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    // French
    { url: `${BASE_URL}/fr`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/fr/outils/compresser-pdf`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/outils/fusionner-pdf`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/outils/compresser-image`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/outils/redimensionner-image`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/outils/convertir-image`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ];
}
