import { type Locale } from './config';

export interface ToolCard {
  id: string;
  title: string;
  description: string;
}

export interface Dictionary {
  home: {
    title: string;
    description: string;
    heroTitle: string;
    heroSubtitle: string;
    chooseCalculator: string;
    jsonLdName: string;
  };
  nav: {
    toggleTheme: string;
    openMenu: string;
  };
  footer: {
    financial: string;
    mathHealth: string;
    tools: string;
    labor: string;
    about: string;
    aboutText: string;
    rights: string;
  };
  cards: ToolCard[];
  compoundInterest: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    initialInvestment: string;
    monthlyContribution: string;
    annualRate: string;
    timePeriod: string;
    results: string;
    futureValue: string;
    totalContributions: string;
    totalInterest: string;
    breakdown: string;
    contributions: string;
    interest: string;
  };
  loan: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    loanAmount: string;
    annualRate: string;
    loanTerm: string;
    years: string;
    months: string;
    results: string;
    monthlyPayment: string;
    totalPayment: string;
    totalInterest: string;
    amortizationSchedule: string;
    month: string;
    payment: string;
    principal: string;
    balance: string;
    showLess: string;
    showAll: string;
  };
  percentage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    tabOf: string;
    tabIs: string;
    tabChange: string;
    whatIsXOfY: string;
    xIsWhatOfY: string;
    changeFromXToY: string;
    percentageLabel: string;
    numberLabel: string;
    valueX: string;
    totalY: string;
    fromX: string;
    toY: string;
    of: string;
    to: string;
    result: string;
  };
  salary: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    settings: string;
    hoursPerWeek: string;
    weeksPerYear: string;
    enterSalary: string;
    payPeriod: string;
    amount: string;
    salaryBreakdown: string;
    hourly: string;
    daily: string;
    weekly: string;
    biweekly: string;
    monthly: string;
    annual: string;
  };
  bmi: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    weight: string;
    height: string;
    yourBmi: string;
    underweight: string;
    normal: string;
    overweight: string;
    obese: string;
  };
  mortgage: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    propertyPrice: string;
    downPayment: string;
    annualRate: string;
    termYears: string;
    results: string;
    monthlyPayment: string;
    mortgageAmount: string;
    totalInterest: string;
    totalPayment: string;
    capitalVsInterest: string;
    capital: string;
    amortizationTable: string;
    month: string;
    balance: string;
    inInterest: string;
    payments: string;
  };
}

const en: Dictionary = {
  home: {
    title: 'CalcFree \u2014 Free Online Calculators',
    description: 'Free online calculators for finance, health, math, and more. Fast, accurate, no sign-up required.',
    heroTitle: 'Free Online Calculators',
    heroSubtitle: 'Fast, Accurate, No Sign-up \u2014 Financial, math, and health calculators you can trust.',
    chooseCalculator: 'Choose a Calculator',
    jsonLdName: 'CalcFree \u2014 Free Online Calculators',
  },
  nav: { toggleTheme: 'Toggle theme', openMenu: 'Toggle menu' },
  footer: {
    financial: 'Financial',
    mathHealth: 'Math & Health',
    tools: 'Tools',
    labor: 'Labor',
    about: 'About',
    aboutText: 'CalcFree provides free, fast, and accurate online calculators. No sign-up required.',
    rights: 'All rights reserved.',
  },
  cards: [
    { id: 'compound-interest', title: 'Compound Interest', description: 'Calculate how your investments grow over time with compound interest.' },
    { id: 'loan', title: 'Loan Calculator', description: 'Estimate monthly payments, total interest, and view amortization schedules.' },
    { id: 'percentage', title: 'Percentage Calculator', description: 'Find percentages, percentage of a number, and percentage changes.' },
    { id: 'salary', title: 'Salary Calculator', description: 'Convert between hourly, daily, weekly, biweekly, monthly, and annual salary.' },
    { id: 'bmi', title: 'BMI Calculator', description: 'Calculate your Body Mass Index and see where you fall on the BMI scale.' },
  ],
  compoundInterest: {
    seoTitle: 'Compound Interest Calculator \u2014 Free Investment Growth Tool',
    seoDescription: 'Calculate compound interest on your savings and investments. See how your money grows over time with our free compound interest calculator.',
    seoKeywords: ['compound interest calculator', 'investment calculator', 'savings calculator', 'interest calculator', 'compound growth'],
    title: 'Compound Interest Calculator',
    subtitle: 'See how your investments can grow over time with the power of compound interest.',
    initialInvestment: 'Initial Investment ($)',
    monthlyContribution: 'Monthly Contribution ($)',
    annualRate: 'Annual Interest Rate (%)',
    timePeriod: 'Time Period (Years)',
    results: 'Results',
    futureValue: 'Future Value',
    totalContributions: 'Total Contributions',
    totalInterest: 'Total Interest Earned',
    breakdown: 'Breakdown',
    contributions: 'Contributions',
    interest: 'Interest',
  },
  loan: {
    seoTitle: 'Loan Calculator \u2014 Free Mortgage & Loan Payment Tool',
    seoDescription: 'Calculate monthly loan payments, total interest, and view amortization schedules. Free loan and mortgage calculator.',
    seoKeywords: ['loan calculator', 'mortgage calculator', 'loan payment calculator', 'amortization calculator', 'monthly payment calculator'],
    title: 'Loan Calculator',
    subtitle: 'Calculate your monthly payments, total interest, and view a full amortization schedule.',
    loanAmount: 'Loan Amount ($)',
    annualRate: 'Annual Interest Rate (%)',
    loanTerm: 'Loan Term',
    years: 'Years',
    months: 'Months',
    results: 'Results',
    monthlyPayment: 'Monthly Payment',
    totalPayment: 'Total Payment',
    totalInterest: 'Total Interest',
    amortizationSchedule: 'Amortization Schedule',
    month: 'Month',
    payment: 'Payment',
    principal: 'Principal',
    balance: 'Balance',
    showLess: 'Show less',
    showAll: 'Show all',
  },
  percentage: {
    seoTitle: 'Percentage Calculator \u2014 Free Online Percentage Tool',
    seoDescription: 'Calculate percentages easily. Find X% of Y, what percent X is of Y, and percentage change between two numbers.',
    seoKeywords: ['percentage calculator', 'percent calculator', 'percentage change', 'percent of number', 'calculate percentage'],
    title: 'Percentage Calculator',
    subtitle: 'Calculate percentages quickly with three different modes.',
    tabOf: 'X% of Y',
    tabIs: 'X is what % of Y',
    tabChange: '% Change',
    whatIsXOfY: 'What is X% of Y?',
    xIsWhatOfY: 'X is what % of Y?',
    changeFromXToY: 'Percentage change from X to Y',
    percentageLabel: 'Percentage (%)',
    numberLabel: 'Number',
    valueX: 'Value (X)',
    totalY: 'Total (Y)',
    fromX: 'From (X)',
    toY: 'To (Y)',
    of: 'of',
    to: 'to',
    result: 'Result',
  },
  salary: {
    seoTitle: 'Salary Calculator \u2014 Convert Hourly to Annual & More',
    seoDescription: 'Convert between hourly, daily, weekly, biweekly, monthly, and annual salary. Free salary converter tool.',
    seoKeywords: ['salary calculator', 'hourly to annual', 'annual to hourly', 'wage calculator', 'pay calculator', 'salary converter'],
    title: 'Salary Calculator',
    subtitle: 'Convert between hourly, daily, weekly, biweekly, monthly, and annual salary.',
    settings: 'Settings',
    hoursPerWeek: 'Hours per Week',
    weeksPerYear: 'Weeks per Year',
    enterSalary: 'Enter Your Salary',
    payPeriod: 'Pay Period',
    amount: 'Amount ($)',
    salaryBreakdown: 'Salary Breakdown',
    hourly: 'Hourly',
    daily: 'Daily',
    weekly: 'Weekly',
    biweekly: 'Biweekly',
    monthly: 'Monthly',
    annual: 'Annual',
  },
  bmi: {
    seoTitle: 'BMI Calculator \u2014 Free Body Mass Index Tool',
    seoDescription: 'Calculate your Body Mass Index (BMI) with our free calculator. Supports metric and imperial units with color-coded results.',
    seoKeywords: ['BMI calculator', 'body mass index', 'BMI chart', 'weight calculator', 'health calculator'],
    title: 'BMI Calculator',
    subtitle: 'Calculate your Body Mass Index and see where you fall on the BMI scale.',
    weight: 'Weight',
    height: 'Height',
    yourBmi: 'Your BMI',
    underweight: 'Underweight',
    normal: 'Normal',
    overweight: 'Overweight',
    obese: 'Obese',
  },
  mortgage: {
    seoTitle: 'Mortgage Calculator',
    seoDescription: 'Calculate mortgage payments.',
    seoKeywords: ['mortgage calculator'],
    title: 'Mortgage Calculator',
    subtitle: 'Calculate your mortgage payments.',
    propertyPrice: 'Property Price ($)',
    downPayment: 'Down Payment ($)',
    annualRate: 'Annual Interest Rate (%)',
    termYears: 'Term (Years)',
    results: 'Results',
    monthlyPayment: 'Monthly Payment',
    mortgageAmount: 'Mortgage Amount',
    totalInterest: 'Total Interest',
    totalPayment: 'Total Payment',
    capitalVsInterest: 'Capital vs. interest',
    capital: 'Capital',
    amortizationTable: 'Amortization Table',
    month: 'Month',
    balance: 'Balance',
    inInterest: 'in interest',
    payments: 'payments',
  },
};

const es: Dictionary = {
  home: {
    title: 'CalcFree \u2014 Calculadoras Online Gratis',
    description: 'Calculadoras online gratis para finanzas, salarios, pr\u00e9stamos y mucho m\u00e1s. R\u00e1pidas, precisas, sin registro.',
    heroTitle: 'Calculadoras Online Gratis',
    heroSubtitle: 'R\u00e1pidas, Precisas, Sin Registro \u2014 Calculadoras financieras, de salarios y herramientas matem\u00e1ticas en las que puedes confiar.',
    chooseCalculator: 'Elige una Calculadora',
    jsonLdName: 'CalcFree \u2014 Calculadoras Online Gratis',
  },
  nav: { toggleTheme: 'Cambiar tema', openMenu: 'Abrir men\u00fa' },
  footer: {
    financial: 'Finanzas',
    mathHealth: 'Herramientas',
    tools: 'Herramientas',
    labor: 'Laboral',
    about: 'Acerca de',
    aboutText: 'CalcFree ofrece calculadoras online gratis, r\u00e1pidas y precisas. Sin necesidad de registro.',
    rights: 'Todos los derechos reservados.',
  },
  cards: [
    { id: 'compound-interest', title: 'Calculadora de Inter\u00e9s Compuesto', description: 'Calcula c\u00f3mo crecen tus inversiones con el inter\u00e9s compuesto y aportes mensuales.' },
    { id: 'loan', title: 'Calculadora de Pr\u00e9stamo', description: 'Estima cuotas mensuales, intereses totales y consulta tablas de amortizaci\u00f3n.' },
    { id: 'percentage', title: 'Calculadora de Porcentaje', description: 'Calcula porcentajes, qu\u00e9 porcentaje es un n\u00famero de otro y cambios porcentuales.' },
    { id: 'salary', title: 'Calculadora de Salario', description: 'Convierte tu sueldo entre por hora, diario, semanal, quincenal, mensual y anual.' },
    { id: 'bmi', title: 'Calculadora de IMC', description: 'Calcula tu \u00cdndice de Masa Corporal y descubre en qu\u00e9 categor\u00eda te encuentras.' },
    { id: 'mortgage', title: 'Calculadora de Hipoteca', description: 'Simula tu hipoteca con cuota mensual, intereses totales y tabla de amortizaci\u00f3n.' },
  ],
  compoundInterest: {
    seoTitle: 'Calculadora de Inter\u00e9s Compuesto \u2014 Simulador de Inversiones Gratis',
    seoDescription: 'Calcula el inter\u00e9s compuesto de tus inversiones con aportes mensuales. Simulador de inversiones gratis.',
    seoKeywords: ['calculadora inter\u00e9s compuesto', 'simulador inversiones', 'inter\u00e9s compuesto', 'calculadora financiera'],
    title: 'Calculadora de Inter\u00e9s Compuesto',
    subtitle: 'Simula c\u00f3mo crecen tus inversiones con el poder del inter\u00e9s compuesto y los aportes mensuales.',
    initialInvestment: 'Capital inicial (\u20ac)',
    monthlyContribution: 'Aporte mensual (\u20ac)',
    annualRate: 'Tasa de inter\u00e9s anual (%)',
    timePeriod: 'Per\u00edodo (a\u00f1os)',
    results: 'Resultado',
    futureValue: 'Monto final',
    totalContributions: 'Total invertido',
    totalInterest: 'Intereses ganados',
    breakdown: 'Desglose',
    contributions: 'Inversi\u00f3n',
    interest: 'Intereses',
  },
  loan: {
    seoTitle: 'Calculadora de Pr\u00e9stamo \u2014 Simulador de Cuotas Gratis',
    seoDescription: 'Calcula la cuota mensual de tu pr\u00e9stamo, el total de intereses y consulta la tabla de amortizaci\u00f3n completa.',
    seoKeywords: ['calculadora pr\u00e9stamo', 'simulador pr\u00e9stamo', 'cuota mensual', 'amortizaci\u00f3n'],
    title: 'Calculadora de Pr\u00e9stamo',
    subtitle: 'Calcula la cuota mensual, el total de intereses y consulta la tabla de amortizaci\u00f3n de tu pr\u00e9stamo.',
    loanAmount: 'Monto del pr\u00e9stamo (\u20ac)',
    annualRate: 'Tasa de inter\u00e9s anual (%)',
    loanTerm: 'Plazo',
    years: 'A\u00f1os',
    months: 'Meses',
    results: 'Resultado',
    monthlyPayment: 'Cuota mensual',
    totalPayment: 'Total a pagar',
    totalInterest: 'Total de intereses',
    amortizationSchedule: 'Tabla de amortizaci\u00f3n',
    month: 'Mes',
    payment: 'Cuota',
    principal: 'Capital',
    balance: 'Saldo pendiente',
    showLess: 'Mostrar menos',
    showAll: 'Mostrar todo',
  },
  percentage: {
    seoTitle: 'Calculadora de Porcentaje \u2014 Herramienta Online Gratis',
    seoDescription: 'Calcula porcentajes de forma r\u00e1pida: cu\u00e1nto es X% de Y, qu\u00e9 porcentaje es un n\u00famero de otro y variaci\u00f3n porcentual.',
    seoKeywords: ['calculadora porcentaje', 'calcular porcentaje', 'porcentaje de un n\u00famero', 'variaci\u00f3n porcentual'],
    title: 'Calculadora de Porcentaje',
    subtitle: 'Calcula porcentajes de forma r\u00e1pida y sencilla con tres modos de c\u00e1lculo diferentes.',
    tabOf: '\u00bfCu\u00e1nto es X% de Y?',
    tabIs: 'X es qu\u00e9 % de Y?',
    tabChange: 'Cambio %',
    whatIsXOfY: '\u00bfCu\u00e1nto es X% de Y?',
    xIsWhatOfY: 'X es qu\u00e9 % de Y?',
    changeFromXToY: 'Cambio porcentual de X a Y',
    percentageLabel: 'Porcentaje (%)',
    numberLabel: 'Valor',
    valueX: 'Valor X',
    totalY: 'Valor Y',
    fromX: 'Valor inicial',
    toY: 'Valor final',
    of: 'de',
    to: 'a',
    result: 'Resultado',
  },
  salary: {
    seoTitle: 'Calculadora de Salario \u2014 Convertidor de Sueldo Gratis',
    seoDescription: 'Convierte tu salario entre por hora, diario, semanal, quincenal, mensual y anual. Convertidor de sueldo gratis.',
    seoKeywords: ['calculadora salario', 'convertidor sueldo', 'salario por hora', 'salario anual'],
    title: 'Calculadora de Salario',
    subtitle: 'Convierte tu sueldo entre diferentes frecuencias de pago: por hora, diario, semanal, quincenal, mensual y anual.',
    settings: 'Configuraci\u00f3n',
    hoursPerWeek: 'Horas por semana',
    weeksPerYear: 'Semanas por a\u00f1o',
    enterSalary: 'Introduce tu salario',
    payPeriod: 'Frecuencia de pago',
    amount: 'Monto (\u20ac)',
    salaryBreakdown: 'Equivalencias salariales',
    hourly: 'Por hora',
    daily: 'Diario',
    weekly: 'Semanal',
    biweekly: 'Quincenal',
    monthly: 'Mensual',
    annual: 'Anual',
  },
  bmi: {
    seoTitle: 'Calculadora de IMC \u2014 \u00cdndice de Masa Corporal Gratis',
    seoDescription: 'Calcula tu \u00cdndice de Masa Corporal (IMC) de forma gratuita. Descubre si tu peso est\u00e1 en el rango saludable.',
    seoKeywords: ['calculadora IMC', '\u00edndice masa corporal', 'calcular IMC', 'peso saludable'],
    title: 'Calculadora de IMC',
    subtitle: 'Calcula tu \u00cdndice de Masa Corporal y descubre en qu\u00e9 categor\u00eda se encuentra tu peso.',
    weight: 'Peso',
    height: 'Altura',
    yourBmi: 'Tu IMC',
    underweight: 'Bajo peso',
    normal: 'Normal',
    overweight: 'Sobrepeso',
    obese: 'Obesidad',
  },
  mortgage: {
    seoTitle: 'Calculadora de Hipoteca \u2014 Simulador Hipotecario Gratis',
    seoDescription: 'Simula tu hipoteca: calcula la cuota mensual, el total de intereses y consulta la tabla de amortizaci\u00f3n completa.',
    seoKeywords: ['calculadora hipoteca', 'simulador hipoteca', 'cuota hipoteca', 'amortizaci\u00f3n hipoteca'],
    title: 'Calculadora de Hipoteca',
    subtitle: 'Simula tu hipoteca con cuota mensual, total de intereses y tabla de amortizaci\u00f3n completa.',
    propertyPrice: 'Precio de la vivienda (\u20ac)',
    downPayment: 'Entrada / Enganche (\u20ac)',
    annualRate: 'Tasa de inter\u00e9s anual (%)',
    termYears: 'Plazo (a\u00f1os)',
    results: 'Resultado',
    monthlyPayment: 'Cuota mensual',
    mortgageAmount: 'Monto hipoteca',
    totalInterest: 'Total de intereses',
    totalPayment: 'Total a pagar',
    capitalVsInterest: 'Capital vs. intereses',
    capital: 'Capital',
    amortizationTable: 'Tabla de amortizaci\u00f3n',
    month: 'Mes',
    balance: 'Saldo pendiente',
    inInterest: 'en intereses',
    payments: 'cuotas',
  },
};

const de: Dictionary = {
  home: {
    title: 'CalcFree \u2014 Kostenlose Online-Rechner',
    description: 'Kostenlose Online-Rechner f\u00fcr Finanzen, Zinsen, Gehalt und mehr. Schnell, genau, ohne Anmeldung.',
    heroTitle: 'Kostenlose Online-Rechner',
    heroSubtitle: 'Schnell, Genau, Ohne Anmeldung \u2014 Finanz-, Prozent- und Gesundheitsrechner, auf die Sie sich verlassen k\u00f6nnen.',
    chooseCalculator: 'W\u00e4hlen Sie einen Rechner',
    jsonLdName: 'CalcFree \u2014 Kostenlose Online-Rechner',
  },
  nav: { toggleTheme: 'Design wechseln', openMenu: 'Men\u00fc \u00f6ffnen' },
  footer: {
    financial: 'Finanzen',
    mathHealth: 'Werkzeuge',
    tools: 'Werkzeuge',
    labor: 'Arbeit',
    about: '\u00dcber uns',
    aboutText: 'CalcFree bietet kostenlose, schnelle und pr\u00e4zise Online-Rechner. Ohne Anmeldung.',
    rights: 'Alle Rechte vorbehalten.',
  },
  cards: [
    { id: 'compound-interest', title: 'Zinseszinsrechner', description: 'Berechnen Sie Zinseszinsen auf Ihre Ersparnisse und Investitionen mit monatlichen Einzahlungen.' },
    { id: 'loan', title: 'Kreditrechner', description: 'Berechnen Sie monatliche Raten, Gesamtzinsen und sehen Sie den vollst\u00e4ndigen Tilgungsplan.' },
    { id: 'percentage', title: 'Prozentrechner', description: 'Berechnen Sie Prozents\u00e4tze schnell in drei verschiedenen Modi.' },
    { id: 'salary', title: 'Gehaltsrechner', description: 'Rechnen Sie zwischen Stundenlohn, Monatslohn und Jahresgehalt um.' },
    { id: 'bmi', title: 'BMI Rechner', description: 'Berechnen Sie Ihren Body-Mass-Index und erfahren Sie Ihre Gewichtskategorie.' },
    { id: 'mortgage', title: 'Hypothekenrechner', description: 'Berechnen Sie Ihre monatliche Rate, Gesamtzinsen und sehen Sie den Tilgungsplan f\u00fcr Ihre Baufinanzierung.' },
  ],
  compoundInterest: {
    seoTitle: 'Zinseszinsrechner \u2014 Kostenloser Investitionsrechner',
    seoDescription: 'Berechnen Sie Zinseszinsen auf Ihre Ersparnisse und Investitionen. Sehen Sie, wie Ihr Geld \u00fcber die Zeit w\u00e4chst.',
    seoKeywords: ['Zinseszinsrechner', 'Investitionsrechner', 'Sparrechner', 'Zinsrechner'],
    title: 'Zinseszinsrechner',
    subtitle: 'Sehen Sie, wie Ihre Investitionen \u00fcber die Zeit mit der Kraft des Zinseszinses wachsen.',
    initialInvestment: 'Anfangsinvestition (\u20ac)',
    monthlyContribution: 'Monatliche Einzahlung (\u20ac)',
    annualRate: 'J\u00e4hrlicher Zinssatz (%)',
    timePeriod: 'Zeitraum (Jahre)',
    results: 'Ergebnis',
    futureValue: 'Endwert',
    totalContributions: 'Gesamteinzahlungen',
    totalInterest: 'Gesamtzinsen',
    breakdown: 'Aufschl\u00fcsselung',
    contributions: 'Einzahlungen',
    interest: 'Zinsen',
  },
  loan: {
    seoTitle: 'Kreditrechner \u2014 Kostenloser Darlehensrechner',
    seoDescription: 'Berechnen Sie monatliche Kreditraten, Gesamtzinsen und sehen Sie den Tilgungsplan.',
    seoKeywords: ['Kreditrechner', 'Darlehensrechner', 'Tilgungsrechner', 'Monatsrate berechnen'],
    title: 'Kreditrechner',
    subtitle: 'Berechnen Sie Ihre monatlichen Raten, Gesamtzinsen und sehen Sie den vollst\u00e4ndigen Tilgungsplan.',
    loanAmount: 'Darlehensbetrag (\u20ac)',
    annualRate: 'J\u00e4hrlicher Zinssatz (%)',
    loanTerm: 'Laufzeit',
    years: 'Jahre',
    months: 'Monate',
    results: 'Ergebnis',
    monthlyPayment: 'Monatliche Rate',
    totalPayment: 'Gesamtzahlung',
    totalInterest: 'Gesamtzinsen',
    amortizationSchedule: 'Tilgungsplan',
    month: 'Monat',
    payment: 'Rate',
    principal: 'Tilgung',
    balance: 'Restschuld',
    showLess: 'Weniger anzeigen',
    showAll: 'Alle anzeigen',
  },
  percentage: {
    seoTitle: 'Prozentrechner \u2014 Kostenloser Online-Rechner',
    seoDescription: 'Berechnen Sie Prozents\u00e4tze schnell: Was ist X% von Y, welcher Prozentsatz ist X von Y, prozentuale Ver\u00e4nderung.',
    seoKeywords: ['Prozentrechner', 'Prozent berechnen', 'prozentuale Ver\u00e4nderung', 'Prozent von Zahl'],
    title: 'Prozentrechner',
    subtitle: 'Berechnen Sie Prozents\u00e4tze schnell mit drei verschiedenen Rechenmodi.',
    tabOf: 'X% von Y',
    tabIs: 'X ist welcher % von Y',
    tabChange: '% Ver\u00e4nderung',
    whatIsXOfY: 'Was ist X% von Y?',
    xIsWhatOfY: 'X ist welcher % von Y?',
    changeFromXToY: 'Prozentuale Ver\u00e4nderung von X nach Y',
    percentageLabel: 'Prozentsatz (%)',
    numberLabel: 'Zahl',
    valueX: 'Wert (X)',
    totalY: 'Gesamt (Y)',
    fromX: 'Von (X)',
    toY: 'Bis (Y)',
    of: 'von',
    to: 'nach',
    result: 'Ergebnis',
  },
  salary: {
    seoTitle: 'Gehaltsrechner \u2014 Stundenlohn in Jahresgehalt umrechnen',
    seoDescription: 'Rechnen Sie zwischen Stundenlohn, Tagessatz, Wochenlohn, Monatslohn und Jahresgehalt um. Kostenloser Gehaltsrechner.',
    seoKeywords: ['Gehaltsrechner', 'Stundenlohn', 'Jahresgehalt', 'Lohnrechner'],
    title: 'Gehaltsrechner',
    subtitle: 'Rechnen Sie zwischen Stundenlohn, Tagessatz, Wochenlohn, Monatslohn und Jahresgehalt um.',
    settings: 'Einstellungen',
    hoursPerWeek: 'Stunden pro Woche',
    weeksPerYear: 'Wochen pro Jahr',
    enterSalary: 'Gehalt eingeben',
    payPeriod: 'Zahlungsfrequenz',
    amount: 'Betrag (\u20ac)',
    salaryBreakdown: 'Gehalts\u00fcbersicht',
    hourly: 'Stundenlohn',
    daily: 'T\u00e4glich',
    weekly: 'W\u00f6chentlich',
    biweekly: 'Zweiwochentlich',
    monthly: 'Monatlich',
    annual: 'J\u00e4hrlich',
  },
  bmi: {
    seoTitle: 'BMI Rechner \u2014 Kostenloser Body-Mass-Index Rechner',
    seoDescription: 'Berechnen Sie Ihren Body-Mass-Index (BMI) mit unserem kostenlosen Rechner. Unterst\u00fctzt metrische und imperiale Einheiten.',
    seoKeywords: ['BMI Rechner', 'Body Mass Index', 'BMI berechnen', 'Gewichtsrechner'],
    title: 'BMI Rechner',
    subtitle: 'Berechnen Sie Ihren Body-Mass-Index und erfahren Sie Ihre Gewichtskategorie.',
    weight: 'Gewicht',
    height: 'Gr\u00f6\u00dfe',
    yourBmi: 'Ihr BMI',
    underweight: 'Untergewicht',
    normal: 'Normalgewicht',
    overweight: '\u00dcbergewicht',
    obese: 'Adipositas',
  },
  mortgage: {
    seoTitle: 'Hypothekenrechner \u2014 Kostenloser Baufinanzierungsrechner',
    seoDescription: 'Berechnen Sie Ihre monatliche Rate, Gesamtzinsen und sehen Sie den Tilgungsplan f\u00fcr Ihre Baufinanzierung.',
    seoKeywords: ['Hypothekenrechner', 'Baufinanzierungsrechner', 'Immobilienkredit', 'Tilgungsplan'],
    title: 'Hypothekenrechner',
    subtitle: 'Berechnen Sie Ihre monatliche Rate, Gesamtzinsen und sehen Sie den Tilgungsplan.',
    propertyPrice: 'Kaufpreis (\u20ac)',
    downPayment: 'Eigenkapital (\u20ac)',
    annualRate: 'J\u00e4hrlicher Zinssatz (%)',
    termYears: 'Laufzeit (Jahre)',
    results: 'Ergebnis',
    monthlyPayment: 'Monatliche Rate',
    mortgageAmount: 'Darlehensbetrag',
    totalInterest: 'Gesamtzinsen',
    totalPayment: 'Gesamtzahlung',
    capitalVsInterest: 'Tilgung vs. Zinsen',
    capital: 'Tilgung',
    amortizationTable: 'Tilgungsplan',
    month: 'Monat',
    balance: 'Restschuld',
    inInterest: 'Zinsen',
    payments: 'Raten',
  },
};

const fr: Dictionary = {
  home: {
    title: 'CalcFree \u2014 Calculatrices en Ligne Gratuites',
    description: 'Calculatrices en ligne gratuites pour les finances, les pr\u00eats, les pourcentages et bien plus. Rapide, pr\u00e9cis, sans inscription.',
    heroTitle: 'Calculatrices en Ligne Gratuites',
    heroSubtitle: 'Rapides, Pr\u00e9cises, Sans Inscription \u2014 Des calculatrices financi\u00e8res et pratiques sur lesquelles vous pouvez compter.',
    chooseCalculator: 'Choisissez une calculatrice',
    jsonLdName: 'CalcFree \u2014 Calculatrices en Ligne Gratuites',
  },
  nav: { toggleTheme: 'Changer le th\u00e8me', openMenu: 'Ouvrir le menu' },
  footer: {
    financial: 'Finance',
    mathHealth: 'Outils',
    tools: 'Outils',
    labor: 'Travail',
    about: '\u00c0 propos',
    aboutText: 'CalcFree offre des calculatrices en ligne gratuites, rapides et pr\u00e9cises. Sans inscription.',
    rights: 'Tous droits r\u00e9serv\u00e9s.',
  },
  cards: [
    { id: 'compound-interest', title: "Calculatrice d'int\u00e9r\u00eat compos\u00e9", description: 'Simulez vos investissements avec les int\u00e9r\u00eats compos\u00e9s et les versements mensuels.' },
    { id: 'loan', title: 'Calculatrice de pr\u00eat', description: "Calculez vos mensualit\u00e9s, le co\u00fbt total et consultez le tableau d'amortissement." },
    { id: 'percentage', title: 'Calculatrice de pourcentage', description: 'Calculez des pourcentages, des variations et des proportions en un instant.' },
    { id: 'salary', title: 'Calculatrice de salaire', description: 'Convertissez votre salaire entre horaire, journalier, mensuel et annuel.' },
    { id: 'bmi', title: 'Calculateur IMC', description: 'Calculez votre indice de masse corporelle et d\u00e9couvrez votre cat\u00e9gorie.' },
    { id: 'mortgage', title: 'Calculatrice hypoth\u00e9caire', description: "Simulez votre pr\u00eat immobilier avec tableau d'amortissement d\u00e9taill\u00e9." },
  ],
  compoundInterest: {
    seoTitle: "Calculatrice d'Int\u00e9r\u00eat Compos\u00e9 \u2014 Simulateur d'Investissement Gratuit",
    seoDescription: "Calculez l'int\u00e9r\u00eat compos\u00e9 de vos investissements avec versements mensuels. Simulateur gratuit.",
    seoKeywords: ['calculatrice int\u00e9r\u00eat compos\u00e9', 'simulateur investissement', 'int\u00e9r\u00eats compos\u00e9s'],
    title: "Calculatrice d'Int\u00e9r\u00eat Compos\u00e9",
    subtitle: "Simulez la croissance de vos investissements gr\u00e2ce \u00e0 la puissance des int\u00e9r\u00eats compos\u00e9s.",
    initialInvestment: 'Investissement initial (\u20ac)',
    monthlyContribution: 'Versement mensuel (\u20ac)',
    annualRate: "Taux d'int\u00e9r\u00eat annuel (%)",
    timePeriod: 'P\u00e9riode (ann\u00e9es)',
    results: 'R\u00e9sultat',
    futureValue: 'Valeur finale',
    totalContributions: 'Total investi',
    totalInterest: 'Int\u00e9r\u00eats gagn\u00e9s',
    breakdown: 'R\u00e9partition',
    contributions: 'Investissement',
    interest: 'Int\u00e9r\u00eats',
  },
  loan: {
    seoTitle: 'Calculatrice de Pr\u00eat \u2014 Simulateur de Cr\u00e9dit Gratuit',
    seoDescription: "Calculez la mensualit\u00e9 de votre pr\u00eat, le co\u00fbt total des int\u00e9r\u00eats et consultez le tableau d'amortissement.",
    seoKeywords: ['calculatrice pr\u00eat', 'simulateur cr\u00e9dit', 'mensualit\u00e9', 'amortissement'],
    title: 'Calculatrice de Pr\u00eat',
    subtitle: "Calculez vos mensualit\u00e9s, le co\u00fbt total et consultez le tableau d'amortissement.",
    loanAmount: 'Montant du pr\u00eat (\u20ac)',
    annualRate: "Taux d'int\u00e9r\u00eat annuel (%)",
    loanTerm: 'Dur\u00e9e',
    years: 'Ann\u00e9es',
    months: 'Mois',
    results: 'R\u00e9sultat',
    monthlyPayment: 'Mensualit\u00e9',
    totalPayment: 'Total \u00e0 payer',
    totalInterest: 'Total des int\u00e9r\u00eats',
    amortizationSchedule: "Tableau d'amortissement",
    month: 'Mois',
    payment: 'Mensualit\u00e9',
    principal: 'Capital',
    balance: 'Solde restant',
    showLess: 'Afficher moins',
    showAll: 'Afficher tout',
  },
  percentage: {
    seoTitle: 'Calculatrice de Pourcentage \u2014 Outil en Ligne Gratuit',
    seoDescription: 'Calculez des pourcentages rapidement: combien fait X% de Y, quel pourcentage X est de Y, et variation en pourcentage.',
    seoKeywords: ['calculatrice pourcentage', 'calculer pourcentage', 'variation pourcentage'],
    title: 'Calculatrice de Pourcentage',
    subtitle: 'Calculez des pourcentages rapidement avec trois modes de calcul diff\u00e9rents.',
    tabOf: 'X% de Y',
    tabIs: 'X est quel % de Y',
    tabChange: 'Variation %',
    whatIsXOfY: 'Combien fait X% de Y ?',
    xIsWhatOfY: 'X est quel % de Y ?',
    changeFromXToY: 'Variation en pourcentage de X \u00e0 Y',
    percentageLabel: 'Pourcentage (%)',
    numberLabel: 'Nombre',
    valueX: 'Valeur (X)',
    totalY: 'Total (Y)',
    fromX: 'De (X)',
    toY: '\u00c0 (Y)',
    of: 'de',
    to: '\u00e0',
    result: 'R\u00e9sultat',
  },
  salary: {
    seoTitle: 'Calculatrice de Salaire \u2014 Convertisseur de Salaire Gratuit',
    seoDescription: 'Convertissez votre salaire entre horaire, journalier, hebdomadaire, mensuel et annuel. Convertisseur de salaire gratuit.',
    seoKeywords: ['calculatrice salaire', 'convertisseur salaire', 'salaire horaire', 'salaire annuel'],
    title: 'Calculatrice de Salaire',
    subtitle: 'Convertissez votre salaire entre horaire, journalier, mensuel et annuel.',
    settings: 'Param\u00e8tres',
    hoursPerWeek: 'Heures par semaine',
    weeksPerYear: 'Semaines par an',
    enterSalary: 'Entrez votre salaire',
    payPeriod: 'Fr\u00e9quence de paiement',
    amount: 'Montant (\u20ac)',
    salaryBreakdown: '\u00c9quivalences salariales',
    hourly: 'Horaire',
    daily: 'Journalier',
    weekly: 'Hebdomadaire',
    biweekly: 'Bimensuel',
    monthly: 'Mensuel',
    annual: 'Annuel',
  },
  bmi: {
    seoTitle: 'Calculateur IMC \u2014 Indice de Masse Corporelle Gratuit',
    seoDescription: "Calculez votre indice de masse corporelle (IMC) gratuitement. D\u00e9couvrez si votre poids est dans la norme.",
    seoKeywords: ['calculateur IMC', 'indice masse corporelle', 'calculer IMC', 'poids sant\u00e9'],
    title: 'Calculateur IMC',
    subtitle: 'Calculez votre indice de masse corporelle et d\u00e9couvrez votre cat\u00e9gorie.',
    weight: 'Poids',
    height: 'Taille',
    yourBmi: 'Votre IMC',
    underweight: 'Insuffisance pond\u00e9rale',
    normal: 'Normal',
    overweight: 'Surpoids',
    obese: 'Ob\u00e9sit\u00e9',
  },
  mortgage: {
    seoTitle: 'Calculatrice Hypoth\u00e9caire \u2014 Simulateur Immobilier Gratuit',
    seoDescription: "Simulez votre pr\u00eat immobilier: mensualit\u00e9s, co\u00fbt total et tableau d'amortissement d\u00e9taill\u00e9.",
    seoKeywords: ['calculatrice hypoth\u00e9caire', 'simulateur immobilier', 'pr\u00eat immobilier', 'amortissement'],
    title: 'Calculatrice Hypoth\u00e9caire',
    subtitle: "Simulez votre pr\u00eat immobilier avec mensualit\u00e9s et tableau d'amortissement d\u00e9taill\u00e9.",
    propertyPrice: 'Prix du bien (\u20ac)',
    downPayment: 'Apport personnel (\u20ac)',
    annualRate: "Taux d'int\u00e9r\u00eat annuel (%)",
    termYears: 'Dur\u00e9e (ann\u00e9es)',
    results: 'R\u00e9sultat',
    monthlyPayment: 'Mensualit\u00e9',
    mortgageAmount: 'Montant emprunt\u00e9',
    totalInterest: 'Total des int\u00e9r\u00eats',
    totalPayment: 'Total \u00e0 payer',
    capitalVsInterest: 'Capital vs. int\u00e9r\u00eats',
    capital: 'Capital',
    amortizationTable: "Tableau d'amortissement",
    month: 'Mois',
    balance: 'Solde restant',
    inInterest: "d'int\u00e9r\u00eats",
    payments: 'mensualit\u00e9s',
  },
};

const ptBr: Dictionary = {
  home: {
    title: 'CalcFree \u2014 Calculadoras Online Gr\u00e1tis',
    description: 'Calculadoras online gr\u00e1tis para finan\u00e7as, impostos, trabalhista e muito mais. R\u00e1pido, preciso, sem cadastro.',
    heroTitle: 'Calculadoras Online Gr\u00e1tis',
    heroSubtitle: 'R\u00e1pido, Preciso, Sem Cadastro \u2014 Calculadoras financeiras, trabalhistas e tribut\u00e1rias em que voc\u00ea pode confiar.',
    chooseCalculator: 'Escolha uma Calculadora',
    jsonLdName: 'CalcFree \u2014 Calculadoras Online Gr\u00e1tis',
  },
  nav: { toggleTheme: 'Alternar tema', openMenu: 'Abrir menu' },
  footer: {
    financial: 'Financeiro',
    mathHealth: 'Ferramentas',
    tools: 'Ferramentas',
    labor: 'Trabalhista',
    about: 'Sobre',
    aboutText: 'CalcFree oferece calculadoras online gr\u00e1tis, r\u00e1pidas e precisas. Sem necessidade de cadastro.',
    rights: 'Todos os direitos reservados.',
  },
  cards: [
    { id: 'inss', title: 'Calculadora de INSS', description: 'Calcule o desconto do INSS com as al\u00edquotas progressivas atualizadas.' },
    { id: 'imposto-de-renda', title: 'Calculadora de Imposto de Renda', description: 'Simule o c\u00e1lculo do IR sobre seu sal\u00e1rio com dedu\u00e7\u00f5es.' },
    { id: 'rescisao', title: 'Calculadora de Rescis\u00e3o Trabalhista', description: 'Calcule todos os valores da sua rescis\u00e3o de contrato.' },
    { id: 'fgts', title: 'Calculadora de FGTS', description: 'Simule o saldo acumulado do seu FGTS.' },
    { id: 'juros-compostos', title: 'Calculadora de Juros Compostos', description: 'Simule investimentos com juros compostos e aportes mensais.' },
    { id: 'financiamento', title: 'Simulador de Financiamento', description: 'Compare tabelas SAC e Price para seu financiamento.' },
  ],
  // PT-BR uses its own components with hardcoded text, so these are minimal
  compoundInterest: { ...en.compoundInterest },
  loan: { ...en.loan },
  percentage: { ...en.percentage },
  salary: { ...en.salary },
  bmi: { ...en.bmi },
  mortgage: { ...en.mortgage },
};

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  'pt-br': ptBr,
  es,
  de,
  fr,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries.en;
}
