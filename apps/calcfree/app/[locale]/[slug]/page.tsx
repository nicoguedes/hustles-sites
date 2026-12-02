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
import { AgeCalculator } from '../../components/calculators/AgeCalculator';
import { DateDifference } from '../../components/calculators/DateDifference';
import { TipCalculator } from '../../components/calculators/TipCalculator';
import { DiscountCalculator } from '../../components/calculators/DiscountCalculator';
import { UnitConverter } from '../../components/calculators/UnitConverter';
import { FuelCost } from '../../components/calculators/FuelCost';
import { CurrencyConverter } from '../../components/calculators/CurrencyConverter';
import { TimezoneConverter } from '../../components/calculators/TimezoneConverter';
import { RetirementCalculator } from '../../components/calculators/RetirementCalculator';
import { CalorieCalculator } from '../../components/calculators/CalorieCalculator';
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
  const componentToKey: Record<string, string> = {
    CompoundInterest: 'compoundInterest', Loan: 'loan', Percentage: 'percentage',
    Salary: 'salary', BMI: 'bmi', Mortgage: 'mortgage',
    AgeCalculator: 'ageCalculator', DateDifference: 'dateDifference',
    TipCalculator: 'tipCalculator', DiscountCalculator: 'discountCalculator',
    UnitConverter: 'unitConverter', FuelCost: 'fuelCost',
    CurrencyConverter: 'currencyConverter', TimezoneConverter: 'timezoneConverter',
    RetirementCalculator: 'retirementCalculator', CalorieCalculator: 'calorieCalculator',
  };
  const seoKey = componentToKey[tool.component] || null;

  // For PT-BR specific tools, use card titles
  const card = dict.cards.find(c => c.id === tool.id);
  const dictSection = seoKey ? (dict as Record<string, any>)[seoKey] : null;
  const title = dictSection?.seoTitle || card?.title || tool.id;
  const description = dictSection?.seoDescription || card?.description || '';
  const keywords = dictSection?.seoKeywords || [];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | ${cfg.siteName}`,
      description,
      url: `https://calcfree.org/${locale}/${slug}`,
      siteName: cfg.siteName,
      locale: cfg.ogLocale,
      type: 'website',
      images: [{ url: 'https://calcfree.org/og-image.jpg', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${cfg.siteName}`,
      description,
      images: ['https://calcfree.org/og-image.jpg'],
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
    case 'AgeCalculator':
      calculatorElement = <AgeCalculator locale={locale} t={dict.ageCalculator} />;
      break;
    case 'DateDifference':
      calculatorElement = <DateDifference locale={locale} t={dict.dateDifference} />;
      break;
    case 'TipCalculator':
      calculatorElement = <TipCalculator locale={locale} t={dict.tipCalculator} />;
      break;
    case 'DiscountCalculator':
      calculatorElement = <DiscountCalculator locale={locale} t={dict.discountCalculator} />;
      break;
    case 'UnitConverter':
      calculatorElement = <UnitConverter locale={locale} t={dict.unitConverter} />;
      break;
    case 'FuelCost':
      calculatorElement = <FuelCost locale={locale} t={dict.fuelCost} />;
      break;
    case 'CurrencyConverter':
      calculatorElement = <CurrencyConverter locale={locale} t={dict.currencyConverter} />;
      break;
    case 'TimezoneConverter':
      calculatorElement = <TimezoneConverter locale={locale} t={dict.timezoneConverter} />;
      break;
    case 'RetirementCalculator':
      calculatorElement = <RetirementCalculator locale={locale} t={dict.retirementCalculator} />;
      break;
    case 'CalorieCalculator':
      calculatorElement = <CalorieCalculator locale={locale} t={dict.calorieCalculator} />;
      break;
    default:
      notFound();
  }

  // FAQPage structured data generated from the FAQ that is actually visible on the page
  // (SEOContentSection), in the page's language.
  const faqJsonLd = seoContent && seoContent.faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: localeConfig[locale].lang,
        mainEntity: seoContent.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

  return (
    <>
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      {calculatorElement}
      {seoContent && <SEOContentSection content={seoContent} />}
    </>
  );
}
