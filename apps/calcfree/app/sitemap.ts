import { MetadataRoute } from 'next';

const BASE_URL = 'https://calcfree.org';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // English
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE_URL}/calculators/compound-interest`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/calculators/loan`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/calculators/percentage`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/calculators/salary`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/calculators/bmi`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    // Portuguese
    { url: `${BASE_URL}/pt-br`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/pt-br/calculadoras/inss`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pt-br/calculadoras/imposto-de-renda`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pt-br/calculadoras/rescisao`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pt-br/calculadoras/fgts`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pt-br/calculadoras/juros-compostos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pt-br/calculadoras/financiamento`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    // Spanish
    { url: `${BASE_URL}/es`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/es/calculadoras/interes-compuesto`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/calculadoras/prestamo`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/calculadoras/porcentaje`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/calculadoras/salario`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/calculadoras/imc`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/es/calculadoras/hipoteca`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    // German
    { url: `${BASE_URL}/de`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/de/rechner/zinseszins`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/rechner/kredit`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/rechner/prozent`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/rechner/gehalt`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/rechner/bmi`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/de/rechner/hypothek`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    // French
    { url: `${BASE_URL}/fr`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/fr/calculatrices/interet-compose`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/calculatrices/pret`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/calculatrices/pourcentage`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/calculatrices/salaire`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/calculatrices/imc`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/fr/calculatrices/hypotheque`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ];
}
