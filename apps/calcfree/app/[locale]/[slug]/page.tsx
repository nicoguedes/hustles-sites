import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type Locale, findToolBySlug, getAllStaticParams, getAlternateUrls, localeConfig } from '../../i18n/config';
import { getDictionary } from '../../i18n/dictionaries';
import { CompoundInterest } from '../../components/calculators/CompoundInterest';
import { Loan } from '../../components/calculators/Loan';
import { Percentage } from '../../components/calculators/Percentage';
import { Salary } from '../../components/calculators/Salary';
import { BMI } from '../../components/calculators/BMI';
import { Mortgage } from '../../components/calculators/Mortgage';
import { SEOContentSection } from '../../components/SEOContent';

// PT-BR specific — dynamic imports
import dynamic from 'next/dynamic';
const INSSComponent = dynamic(() => import('../../components/calculators/ptbr/INSS').then(m => ({ default: m.INSS })), { ssr: true });
const ImpostoDeRendaComponent = dynamic(() => import('../../components/calculators/ptbr/ImpostoDeRenda').then(m => ({ default: m.ImpostoDeRenda })), { ssr: true });
const RescisaoComponent = dynamic(() => import('../../components/calculators/ptbr/Rescisao').then(m => ({ default: m.Rescisao })), { ssr: true });
const FGTSComponent = dynamic(() => import('../../components/calculators/ptbr/FGTS').then(m => ({ default: m.FGTS })), { ssr: true });
const JurosCompostosComponent = dynamic(() => import('../../components/calculators/ptbr/JurosCompostos').then(m => ({ default: m.JurosCompostos })), { ssr: true });
const FinanciamentoComponent = dynamic(() => import('../../components/calculators/ptbr/Financiamento').then(m => ({ default: m.Financiamento })), { ssr: true });

export function generateStaticParams() {
  return getAllStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const tool = findToolBySlug(locale, slug);
  if (!tool) return {};

  const dict = getDictionary(locale);
  const cfg = localeConfig[locale];

  // Get SEO data from dictionary based on component name
  const seoKey = tool.component === 'CompoundInterest' ? 'compoundInterest'
    : tool.component === 'Loan' ? 'loan'
    : tool.component === 'Percentage' ? 'percentage'
    : tool.component === 'Salary' ? 'salary'
    : tool.component === 'BMI' ? 'bmi'
    : tool.component === 'Mortgage' ? 'mortgage'
    : null;

  // For PT-BR specific tools, use card titles
  const card = dict.cards.find(c => c.id === tool.id);
  const title = seoKey ? dict[seoKey].seoTitle : (card?.title || tool.id);
  const description = seoKey ? dict[seoKey].seoDescription : (card?.description || '');
  const keywords = seoKey ? dict[seoKey].seoKeywords : [];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | ${cfg.siteName}`,
      description,
      url: `https://calcfree.org/${locale}/${slug}`,
      locale: cfg.ogLocale,
    },
    alternates: {
      canonical: `https://calcfree.org/${locale}/${slug}`,
      languages: getAlternateUrls(tool.id),
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const tool = findToolBySlug(locale, slug);

  if (!tool) {
    notFound();
  }

  const dict = getDictionary(locale);
  const seoContent = dict.seoContent[tool.id];

  let calculatorElement: React.ReactNode;

  switch (tool.component) {
    case 'CompoundInterest':
      calculatorElement = <CompoundInterest locale={locale} t={dict.compoundInterest} />;
      break;
    case 'Loan':
      calculatorElement = <Loan locale={locale} t={dict.loan} />;
      break;
    case 'Percentage':
      calculatorElement = <Percentage locale={locale} t={dict.percentage} />;
      break;
    case 'Salary':
      calculatorElement = <Salary locale={locale} t={dict.salary} />;
      break;
    case 'BMI':
      calculatorElement = <BMI locale={locale} t={dict.bmi} />;
      break;
    case 'Mortgage':
      calculatorElement = <Mortgage locale={locale} t={dict.mortgage} />;
      break;
    case 'INSS':
      calculatorElement = <INSSComponent />;
      break;
    case 'ImpostoDeRenda':
      calculatorElement = <ImpostoDeRendaComponent />;
      break;
    case 'Rescisao':
      calculatorElement = <RescisaoComponent />;
      break;
    case 'FGTS':
      calculatorElement = <FGTSComponent />;
      break;
    case 'JurosCompostos':
      calculatorElement = <JurosCompostosComponent />;
      break;
    case 'Financiamento':
      calculatorElement = <FinanciamentoComponent />;
      break;
    default:
      notFound();
  }

  return (
    <>
      {calculatorElement}
      {seoContent && <SEOContentSection content={seoContent} />}
    </>
  );
}
