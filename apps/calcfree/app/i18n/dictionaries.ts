import { type Locale } from './config';
import { ptBrToolDicts } from './ptbr-tools';
import { ptBrSeo1 } from './ptbr-seo-1';
import { ptBrSeo2 } from './ptbr-seo-2';

export interface ToolCard {
  id: string;
  title: string;
  description: string;
}

export interface PageContent {
  about: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    missionTitle: string;
    missionText: string;
    whatWeOfferTitle: string;
    whatWeOfferText: string;
    features: string[];
    privacyTitle: string;
    privacyText: string;
    contactTitle: string;
    contactText: string;
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lastUpdated: string;
    intro: string;
    dataCollectionTitle: string;
    dataCollectionText: string;
    clientSideTitle: string;
    clientSideText: string;
    cookiesTitle: string;
    cookiesText: string;
    cookiesList: string[];
    adsenseTitle: string;
    adsenseText: string;
    adsenseOptOut: string;
    thirdPartyTitle: string;
    thirdPartyText: string;
    childrenTitle: string;
    childrenText: string;
    changesTitle: string;
    changesText: string;
    contactTitle: string;
    contactText: string;
  };
  terms: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lastUpdated: string;
    intro: string;
    useTitle: string;
    useText: string;
    accuracyTitle: string;
    accuracyText: string;
    disclaimerTitle: string;
    disclaimerText: string;
    ipTitle: string;
    ipText: string;
    limitationTitle: string;
    limitationText: string;
    changesTitle: string;
    changesText: string;
    contactTitle: string;
    contactText: string;
  };
}

export interface SEOContent {
  heading: string;
  paragraphs: string[];
  useCasesTitle: string;
  useCases: string[];
  tipsTitle: string;
  tips: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
}

export interface Dictionary {
  home: {
    title: string;
    description: string;
    heroTitle: string;
    heroSubtitle: string;
    chooseCalculator: string;
    jsonLdName: string;
    editorialTitle: string;
    editorialText: string;
    whyFreeTitle: string;
    whyFreeText: string;
    whoTitle: string;
    whoText: string;
    privacyBannerTitle: string;
    privacyBannerText: string;
    howItWorksTitle: string;
    howItWorksSteps: { title: string; description: string }[];
    faqTitle: string;
    faqs: { q: string; a: string }[];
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
    privacyPolicy: string;
    termsOfUse: string;
    aboutUs: string;
  };
  pages: PageContent;
  cards: ToolCard[];
  seoContent: Partial<Record<string, SEOContent>>;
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
  ageCalculator: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    birthDate: string;
    yourAge: string;
    years: string;
    months: string;
    days: string;
    totalMonths: string;
    totalWeeks: string;
    totalDays: string;
    nextBirthday: string;
  };
  dateDifference: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    startDate: string;
    endDate: string;
    difference: string;
    years: string;
    months: string;
    days: string;
    totalDays: string;
    totalWeeks: string;
    totalMonths: string;
    weeksAnd: string;
    weeksAndDays: string;
  };
  tipCalculator: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    billAmount: string;
    tipPercentage: string;
    splitBetween: string;
    tipAmount: string;
    totalAmount: string;
    perPerson: string;
    tipPerPerson: string;
  };
  discountCalculator: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    originalPrice: string;
    discountPercent: string;
    originalPriceLabel: string;
    youSave: string;
    finalPrice: string;
  };
  unitConverter: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    length: string;
    weight: string;
    temperature: string;
    value: string;
    from: string;
    to: string;
    swap: string;
    result: string;
  };
  fuelCost: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    distance: string;
    fuelEfficiency: string;
    fuelPrice: string;
    fuelNeeded: string;
    fuelUnit: string;
    costPerUnit: string;
    totalCost: string;
  };
  currencyConverter: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    amount: string;
    from: string;
    to: string;
    swap: string;
    result: string;
    disclaimer: string;
  };
  timezoneConverter: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    date: string;
    hour: string;
    minute: string;
    from: string;
    to: string;
    swap: string;
    convertedTime: string;
    timeDifference: string;
  };
  retirementCalculator: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    currentSavings: string;
    monthlyContribution: string;
    yearsToRetirement: string;
    annualReturn: string;
    inflationRate: string;
    projectedSavings: string;
    inflationAdjusted: string;
    totalContributed: string;
    totalInterest: string;
    monthlyWithdrawal: string;
    realMonthlyWithdrawal: string;
    withdrawalNote: string;
  };
  calorieCalculator: {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    title: string;
    subtitle: string;
    gender: string;
    male: string;
    female: string;
    age: string;
    weight: string;
    height: string;
    activityLevel: string;
    sedentary: string;
    light: string;
    moderate: string;
    active: string;
    veryActive: string;
    dailyCalories: string;
    kcalPerDay: string;
    bmrLabel: string;
    loseFast: string;
    loseSlow: string;
    gainSlow: string;
    gainFast: string;
    disclaimer: string;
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
    editorialTitle: 'Your Go-To Suite of Free Calculators',
    editorialText: 'CalcFree is a collection of free, browser-based calculators designed for everyday financial, mathematical, and health calculations. Whether you need to estimate compound interest on your savings, calculate a loan payment, convert your salary between different pay periods, or check your BMI, CalcFree has you covered. All our tools run entirely in your browser, which means your data never leaves your device.',
    whyFreeTitle: 'Why Is CalcFree Free?',
    whyFreeText: 'We believe essential calculation tools should be accessible to everyone. CalcFree is supported by non-intrusive advertising, which allows us to keep every calculator free to use, with no sign-up, no subscriptions, and no hidden fees. We are committed to providing accurate, reliable tools that you can trust for personal and professional use.',
    whoTitle: 'Who Is CalcFree For?',
    whoText: 'CalcFree is for anyone who needs quick, reliable calculations. Students use our percentage and BMI calculators for schoolwork. Professionals rely on our salary converter and loan calculators for financial planning. Investors use the compound interest calculator to project long-term growth. Whatever your need, CalcFree provides instant, accurate results.',
    privacyBannerTitle: 'Your Privacy Matters',
    privacyBannerText: 'All calculations happen in your browser. We never collect, store, or transmit your personal data. Your numbers stay on your device.',
    howItWorksTitle: 'How It Works',
    howItWorksSteps: [
      { title: 'Choose a Calculator', description: 'Browse our collection of free calculators and select the one that fits your needs.' },
      { title: 'Enter Your Values', description: 'Fill in the required fields with your numbers. Each calculator provides clear labels and guidance.' },
      { title: 'Get Instant Results', description: 'Results are calculated instantly in your browser. Copy, share, or adjust your inputs to explore different scenarios.' },
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      { q: 'Is CalcFree really free?', a: 'Yes, CalcFree is 100% free to use. We are supported by non-intrusive advertising, so you never have to pay, sign up, or create an account.' },
      { q: 'Are the calculations accurate?', a: 'Yes. Our calculators use standard mathematical formulas and are regularly tested for accuracy. However, results are for informational purposes and should not replace professional financial or medical advice.' },
      { q: 'Do you store my data?', a: 'No. All calculations happen entirely in your browser. We never collect, store, or transmit any of your personal data or calculation inputs.' },
      { q: 'What calculators are available?', a: 'CalcFree offers calculators for compound interest, loans, percentages, salary conversions, BMI, and more. We are constantly adding new tools to help with everyday calculations.' },
      { q: 'Do I need to install anything?', a: 'No. CalcFree works directly in your web browser on any device. There is nothing to download or install.' },
    ],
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
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    aboutUs: 'About Us',
  },
  pages: {
    about: {
      metaTitle: 'About CalcFree',
      metaDescription: 'Learn about CalcFree, a free suite of online calculators for finance, health, and math. No sign-up, no data collection.',
      title: 'About CalcFree',
      intro: 'CalcFree is a free, open-access platform providing high-quality online calculators for finance, health, and everyday math. Our mission is to make essential calculation tools accessible to everyone, with no sign-up and no hidden costs.',
      missionTitle: 'Our Mission',
      missionText: 'We believe that everyone deserves access to accurate, reliable calculation tools. Whether you are a student working on a math assignment, a professional planning your finances, or simply curious about compound interest or BMI, CalcFree provides the tools you need without barriers. Our calculators are designed to be intuitive, fast, and trustworthy.',
      whatWeOfferTitle: 'What We Offer',
      whatWeOfferText: 'CalcFree provides a growing collection of calculators across multiple categories:',
      features: [
        'Financial calculators: compound interest, loan payments, salary conversions',
        'Health calculators: BMI (Body Mass Index)',
        'Math tools: percentage calculations with multiple modes',
        'Multi-language support: available in English, Portuguese, Spanish, German, and French',
        'Mobile-friendly design that works on any device',
        'Dark mode support for comfortable use in any lighting',
      ],
      privacyTitle: 'Privacy First',
      privacyText: 'All calculations are performed entirely in your browser. We never collect, store, or transmit your personal data or calculation inputs. Your numbers stay on your device. CalcFree is supported by advertising through Google AdSense, but we do not track your calculation data.',
      contactTitle: 'Contact Us',
      contactText: 'Have a question, suggestion, or found a bug? We would love to hear from you.',
    },
    privacy: {
      metaTitle: 'Privacy Policy',
      metaDescription: 'CalcFree privacy policy. Learn how we protect your data and what information we collect.',
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: March 2026',
      intro: 'This Privacy Policy describes how CalcFree ("we", "us", or "our") handles information when you use our website at calcfree.org. We are committed to protecting your privacy and being transparent about our practices.',
      dataCollectionTitle: 'Information We Do Not Collect',
      dataCollectionText: 'CalcFree does not collect, store, or process any personal data that you enter into our calculators. We do not require account creation, email addresses, names, or any other personally identifiable information to use our tools. There are no server-side databases storing your calculation inputs or results.',
      clientSideTitle: 'Client-Side Processing',
      clientSideText: 'All calculations on CalcFree are performed entirely within your web browser using JavaScript. Your data never leaves your device. When you enter numbers into our calculators, the computation happens locally on your computer or phone. No calculation data is sent to our servers or any third-party service.',
      cookiesTitle: 'Cookies and Local Storage',
      cookiesText: 'CalcFree uses minimal browser storage:',
      cookiesList: [
        'Theme preference (dark/light mode): stored in localStorage to remember your display preference across visits.',
        'Google AdSense cookies: our advertising partner Google may set cookies to serve relevant ads and measure ad performance. These cookies are managed by Google, not by CalcFree.',
      ],
      adsenseTitle: 'Google AdSense and Advertising',
      adsenseText: 'CalcFree displays advertisements through Google AdSense to support the free availability of our tools. Google AdSense may use cookies and web beacons to serve ads based on your prior visits to our website or other websites. Google\'s use of advertising cookies enables it and its partners to serve ads based on your visit to CalcFree and/or other sites on the Internet.',
      adsenseOptOut: 'You can opt out of personalized advertising by visiting',
      thirdPartyTitle: 'Third-Party Services',
      thirdPartyText: 'Besides Google AdSense for advertising, CalcFree uses Cloudflare for content delivery and DDoS protection. Cloudflare may collect standard web analytics data (IP addresses, browser types, page views) as part of its CDN services. We do not use any other analytics or tracking services.',
      childrenTitle: 'Children\'s Privacy',
      childrenText: 'CalcFree does not knowingly collect any personal information from children under 13. Our calculators can be freely used by anyone without providing personal information.',
      changesTitle: 'Changes to This Policy',
      changesText: 'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this page periodically.',
      contactTitle: 'Contact Us',
      contactText: 'If you have any questions about this Privacy Policy, please contact us at:',
    },
    terms: {
      metaTitle: 'Terms of Use',
      metaDescription: 'CalcFree terms of use. Understand the conditions for using our free online calculators.',
      title: 'Terms of Use',
      lastUpdated: 'Last updated: March 2026',
      intro: 'By accessing and using CalcFree (calcfree.org), you agree to the following terms and conditions. Please read them carefully before using our services.',
      useTitle: 'Acceptable Use',
      useText: 'CalcFree provides free online calculators for personal, educational, and professional use. You may use our tools for any lawful purpose. You agree not to misuse our services, attempt to disrupt our website, or use automated systems to access our content in a way that could harm our infrastructure.',
      accuracyTitle: 'Accuracy of Calculations',
      accuracyText: 'While we strive to ensure that all our calculators provide accurate results, CalcFree is provided for informational and educational purposes only. Our calculators use standard mathematical formulas and are designed to give reliable estimates. However, results should not be considered as professional financial, medical, or legal advice. Always consult a qualified professional before making important decisions based on calculations.',
      disclaimerTitle: 'Disclaimer of Warranties',
      disclaimerText: 'CalcFree is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not guarantee that our website will be uninterrupted, error-free, or free of viruses or other harmful components. We make no warranties regarding the accuracy, reliability, or completeness of any calculations or content on our website.',
      ipTitle: 'Intellectual Property',
      ipText: 'All content on CalcFree, including but not limited to text, graphics, logos, icons, and software, is the property of CalcFree and is protected by copyright and other intellectual property laws. You may use our calculators for personal purposes but may not reproduce, distribute, or create derivative works from our content without prior written permission.',
      limitationTitle: 'Limitation of Liability',
      limitationText: 'To the maximum extent permitted by law, CalcFree and its operators shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use our services. This includes, but is not limited to, damages arising from errors in calculations, loss of data, or reliance on information provided by our tools.',
      changesTitle: 'Changes to These Terms',
      changesText: 'We reserve the right to modify these Terms of Use at any time. Changes will be effective immediately upon posting on this page. Your continued use of CalcFree after changes are posted constitutes your acceptance of the modified terms.',
      contactTitle: 'Contact Us',
      contactText: 'If you have any questions about these Terms of Use, please contact us at:',
    },
  },
  seoContent: {
    'compound-interest': {
      heading: 'Understanding Compound Interest',
      paragraphs: [
        'Compound interest is one of the most powerful concepts in finance. Unlike simple interest, which is calculated only on the initial principal, compound interest is calculated on both the principal and the accumulated interest from previous periods. This creates a snowball effect where your money grows exponentially over time, making it a cornerstone of long-term investing and wealth building.',
        'The compound interest formula used by this calculator is: FV = P(1 + r/n)^(nt) + PMT[((1 + r/n)^(nt) - 1) / (r/n)], where P is the principal, r is the annual interest rate, n is the number of compounding periods per year, t is the number of years, and PMT is the regular contribution. Our calculator uses monthly compounding (n=12) for the most realistic projections.',
        'The key to maximizing compound interest is time. Even small amounts invested consistently over long periods can grow into substantial sums. This is why financial advisors often emphasize starting to save and invest as early as possible. A 25-year-old who invests $200 per month at 7% annual return will have significantly more at retirement than a 35-year-old investing the same amount.',
        'Albert Einstein reportedly called compound interest the "eighth wonder of the world." Whether or not the attribution is accurate, the sentiment holds true. Compound interest rewards patience and consistency, making it the foundation of most retirement planning, college savings, and long-term investment strategies.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Retirement planning: project how your 401(k) or IRA contributions will grow over decades',
        'Savings goals: calculate how long it takes to save for a house down payment, car, or vacation',
        'Investment comparison: compare different interest rates or contribution amounts to find the best strategy',
        'Student loans: understand how interest compounds on deferred student loans',
        'Emergency fund: estimate how quickly your emergency savings will reach your target amount',
      ],
      tipsTitle: 'Tips for Maximizing Compound Interest',
      tips: [
        'Start early: the more time your money has to compound, the larger your returns will be',
        'Contribute regularly: consistent monthly contributions amplify the compound effect',
        'Reinvest dividends and interest: letting returns compound instead of withdrawing them accelerates growth',
        'Minimize fees: high management fees can significantly reduce your compounded returns over time',
        'Be patient: compound interest works best over long periods; avoid withdrawing early if possible',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What is compound interest?', a: 'Compound interest is the interest calculated on both the initial principal and the accumulated interest from previous periods. It makes your money grow faster over time compared to simple interest, where interest is only calculated on the original amount.' },
        { q: 'How is compound interest different from simple interest?', a: 'Simple interest is calculated only on the original principal. For example, $1,000 at 5% simple interest earns $50 per year forever. With compound interest, the $50 earned in year one gets added to the principal, so in year two you earn interest on $1,050, and so on. Over time, compound interest produces significantly higher returns.' },
        { q: 'How often is compound interest calculated?', a: 'Compound interest can be calculated at different intervals: daily, monthly, quarterly, or annually. The more frequently interest is compounded, the faster your investment grows. This calculator uses monthly compounding, which is the most common frequency for savings accounts and investments.' },
        { q: 'What is the Rule of 72?', a: 'The Rule of 72 is a quick way to estimate how long it takes to double your money. Divide 72 by the annual interest rate to get the approximate number of years. For example, at 8% interest, your money doubles in about 9 years (72 / 8 = 9).' },
        { q: 'Does this calculator account for taxes and inflation?', a: 'This calculator shows the nominal growth of your investment before taxes and inflation. In practice, your real returns will be lower after accounting for income tax on interest earnings and the erosion of purchasing power due to inflation. For a more accurate projection, consider subtracting your expected tax rate and inflation rate from the interest rate.' },
      ],
    },
    'loan': {
      heading: 'Understanding Loan Payments and Amortization',
      paragraphs: [
        'A loan calculator is an essential tool for anyone considering borrowing money, whether for a home, car, personal expenses, or business needs. Understanding your monthly payment obligations before taking on debt helps you make informed financial decisions and budget effectively. This calculator uses the standard amortization formula to compute your exact monthly payment, total interest cost, and full repayment schedule.',
        'The amortization formula divides each monthly payment into two parts: principal (the amount that reduces your loan balance) and interest (the cost of borrowing). In the early years of a loan, a larger portion of each payment goes toward interest. As the loan matures, more of each payment goes toward reducing the principal. This is clearly visible in the amortization schedule table above.',
        'Interest rates have a dramatic effect on the total cost of a loan. For example, on a $250,000 30-year mortgage, the difference between a 6% and 7% interest rate is over $60,000 in total interest paid. Even a fraction of a percentage point matters when you are borrowing large amounts over long periods. This is why shopping around for the best rate is so important.',
        'When comparing loan options, always look beyond the monthly payment. A longer loan term means lower monthly payments but significantly higher total interest costs. Use this calculator to compare different scenarios: try adjusting the term, rate, and amount to see how each variable affects your total cost of borrowing.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Mortgage planning: estimate payments before applying for a home loan',
        'Auto loans: compare financing options from different dealers or banks',
        'Personal loans: understand the true cost of borrowing for major purchases',
        'Refinancing decisions: compare your current loan terms with potential refinancing offers',
        'Debt consolidation: calculate payments for consolidating multiple debts into one loan',
      ],
      tipsTitle: 'Tips for Managing Loans',
      tips: [
        'Make extra payments when possible: even small additional payments toward principal can save thousands in interest',
        'Choose the shortest term you can afford: this minimizes total interest while keeping payments manageable',
        'Compare offers from multiple lenders: rates and terms can vary significantly between institutions',
        'Watch for prepayment penalties: some loans charge fees for paying off early',
        'Consider making biweekly payments: this results in one extra payment per year, reducing your loan term',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How is a monthly loan payment calculated?', a: 'Monthly loan payments are calculated using the amortization formula: M = P[r(1+r)^n] / [(1+r)^n - 1], where P is the loan amount, r is the monthly interest rate (annual rate / 12), and n is the total number of payments. This formula ensures equal monthly payments that cover both principal and interest over the life of the loan.' },
        { q: 'What is an amortization schedule?', a: 'An amortization schedule is a detailed table showing each monthly payment broken down into principal and interest components. It also shows the remaining balance after each payment. Early payments consist mostly of interest, while later payments consist mostly of principal repayment.' },
        { q: 'How does the interest rate affect total loan cost?', a: 'Even small differences in interest rates can significantly impact total cost. On a $250,000 loan over 30 years, the difference between 6% and 7% is approximately $60,000 in additional interest. Always compare rates carefully before committing to a loan.' },
        { q: 'Should I choose a shorter or longer loan term?', a: 'Shorter terms have higher monthly payments but lower total interest costs. For example, a 15-year mortgage has higher monthly payments than a 30-year mortgage, but you will pay far less interest overall. Choose a term that balances affordable monthly payments with minimizing total interest.' },
      ],
    },
    'percentage': {
      heading: 'Understanding Percentages',
      paragraphs: [
        'Percentages are one of the most widely used mathematical concepts in everyday life. From calculating sales tax and discounts to understanding statistics, investment returns, and grades, percentages provide a standardized way to express proportions and changes. The word "percent" literally means "per hundred," representing a fraction out of 100.',
        'This percentage calculator offers three essential modes: finding a percentage of a number (e.g., "What is 25% of 200?"), determining what percentage one number is of another (e.g., "50 is what percent of 200?"), and calculating the percentage change between two values (e.g., "What is the percentage change from 80 to 100?"). These three operations cover the vast majority of percentage calculations you will encounter.',
        'Understanding percentage change is particularly important in finance and business. When analyzing investment returns, sales growth, price changes, or economic indicators, percentage change provides a normalized way to compare values regardless of their absolute size. A $100 increase on a $1,000 investment (10%) is very different from a $100 increase on a $100,000 portfolio (0.1%).',
        'Percentages also play a crucial role in data interpretation and media literacy. News reports frequently cite percentages when discussing economic trends, survey results, and scientific findings. Being comfortable with percentage calculations helps you critically evaluate claims and make better-informed decisions in both personal and professional contexts.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Shopping: calculate sale prices, discounts, and how much you save',
        'Tipping: quickly compute restaurant tips at different percentage rates',
        'Finance: figure out investment returns, interest rates, and portfolio allocation',
        'School and work: compute grades, performance metrics, and statistics',
        'Cooking: scale recipes up or down by a given percentage',
      ],
      tipsTitle: 'Quick Percentage Tips',
      tips: [
        'To find 10% of any number, simply move the decimal point one place to the left',
        'To find 5%, calculate 10% and divide by 2',
        'To find 1%, move the decimal point two places to the left',
        'For percentage change, remember: (New - Old) / |Old| x 100',
        'A 50% increase followed by a 50% decrease does NOT return to the original value; it results in 75% of the original',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How do I calculate a percentage of a number?', a: 'Multiply the number by the percentage and divide by 100. For example, 25% of 200 is (25 x 200) / 100 = 50. You can also convert the percentage to a decimal (25% = 0.25) and multiply: 0.25 x 200 = 50.' },
        { q: 'How do I find what percentage one number is of another?', a: 'Divide the part by the whole and multiply by 100. For example, to find what percentage 50 is of 200: (50 / 200) x 100 = 25%. This tells you that 50 is 25% of 200.' },
        { q: 'How do I calculate percentage change?', a: 'Subtract the old value from the new value, divide by the absolute value of the old value, and multiply by 100. For example, from 80 to 100: (100 - 80) / 80 x 100 = 25% increase. A negative result indicates a decrease.' },
        { q: 'What is the difference between percentage points and percent?', a: 'A percentage point is an absolute difference between two percentages. If an interest rate goes from 5% to 7%, that is a 2 percentage point increase, but a 40% relative increase. This distinction matters in finance and statistics.' },
      ],
    },
    'salary': {
      heading: 'Understanding Salary Conversions',
      paragraphs: [
        'Whether you are evaluating a job offer, negotiating a raise, or comparing positions with different pay structures, being able to convert between salary frequencies is essential. This salary calculator instantly converts between hourly, daily, weekly, biweekly, monthly, and annual pay, giving you a complete picture of your earning potential across all standard pay periods.',
        'The conversion between pay periods depends on key assumptions: the number of hours you work per week and the number of weeks you work per year. The standard assumption is 40 hours per week and 52 weeks per year, giving 2,080 working hours annually. However, these numbers vary based on your specific situation, which is why this calculator lets you customize both values.',
        'Understanding your hourly rate is particularly valuable when evaluating the true cost of your time. If you earn $60,000 per year and work 40 hours per week for 52 weeks, your hourly rate is approximately $28.85. This perspective helps you make better decisions about overtime, freelance opportunities, or whether a side hustle is worth the time investment.',
        'When comparing job offers, it is important to look beyond the headline salary number. Two jobs may offer similar annual salaries but differ significantly in hours, benefits, commute costs, and work-life balance. Use this calculator alongside a total compensation analysis to make the most informed career decisions.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Job offer comparison: convert different pay structures to a common frequency for fair comparison',
        'Freelancing: determine your hourly rate based on your desired annual income',
        'Budgeting: understand your monthly income for expense planning',
        'Overtime calculation: know your hourly rate to verify overtime pay accuracy',
        'Part-time evaluation: compare part-time hourly wages to full-time salary equivalents',
      ],
      tipsTitle: 'Salary Negotiation Tips',
      tips: [
        'Always know your hourly rate, even if you are salaried, to understand your true earning per hour of work',
        'When comparing offers, convert everything to annual salary for an apples-to-apples comparison',
        'Remember that biweekly pay (26 pay periods) is slightly different from semi-monthly pay (24 pay periods)',
        'Consider unpaid time off when adjusting weeks per year for accurate conversions',
        'Factor in benefits value (health insurance, retirement matching) when comparing total compensation',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How do I convert an annual salary to an hourly rate?', a: 'Divide your annual salary by the number of working weeks per year (typically 52), then divide by the number of hours you work per week (typically 40). For example, a $50,000 annual salary equals approximately $24.04 per hour ($50,000 / 52 / 40).' },
        { q: 'How do I convert an hourly wage to annual salary?', a: 'Multiply your hourly rate by the number of hours you work per week, then multiply by the number of weeks you work per year. For example, $25/hour x 40 hours x 52 weeks = $52,000 per year.' },
        { q: 'What is a biweekly salary?', a: 'A biweekly salary is the amount you earn every two weeks. There are 26 biweekly pay periods in a year. To convert annual salary to biweekly, divide by 26. This is different from semi-monthly pay, which has 24 pay periods per year.' },
        { q: 'How many working hours are in a year?', a: 'A standard work year has 2,080 hours (40 hours per week x 52 weeks). However, this does not account for paid holidays, vacation days, or sick leave. The actual working hours vary by country and employer. In the US, accounting for typical holidays and vacation, the effective number is closer to 1,920-2,000 hours.' },
      ],
    },
    'bmi': {
      heading: 'Understanding Body Mass Index (BMI)',
      paragraphs: [
        'Body Mass Index (BMI) is a simple screening tool that estimates body fat based on a person\'s weight and height. It was developed by Belgian mathematician Adolphe Quetelet in the 1830s and remains one of the most widely used methods for categorizing weight status in adults. The formula divides weight in kilograms by height in meters squared (kg/m\u00b2).',
        'BMI is used by healthcare professionals worldwide as a quick screening tool to identify potential weight problems in adults. The World Health Organization (WHO) defines four main categories: underweight (BMI below 18.5), normal weight (18.5 to 24.9), overweight (25 to 29.9), and obese (30 and above). These categories are associated with different levels of health risk.',
        'While BMI is a useful starting point, it has important limitations. It does not distinguish between muscle mass and fat mass, which means that athletes and very muscular individuals may have a high BMI despite having low body fat. Similarly, older adults may have a normal BMI but carry excess fat. BMI also does not account for fat distribution; abdominal fat carries more health risk than fat stored in other areas.',
        'Despite its limitations, BMI remains valuable as a population-level health indicator and a personal screening tool. For most adults, BMI provides a reasonable estimate of weight status and associated health risks. For a more complete picture, healthcare professionals often combine BMI with other measurements such as waist circumference, body fat percentage, and blood work.',
      ],
      useCasesTitle: 'When to Use This Calculator',
      useCases: [
        'General health screening: get a quick estimate of your weight category',
        'Fitness tracking: monitor changes in your BMI over time as part of a health plan',
        'Medical preparation: know your BMI before a doctor\'s appointment or health screening',
        'Research: understand BMI ranges for health education and wellness programs',
        'Goal setting: use BMI categories as a reference point for weight management goals',
      ],
      tipsTitle: 'Health Tips',
      tips: [
        'BMI is a screening tool, not a diagnosis; always consult a healthcare professional for health advice',
        'Track your BMI over time rather than focusing on a single measurement',
        'Combine BMI with waist circumference for a better picture of health risk',
        'Remember that BMI does not account for muscle mass; athletes may have a higher BMI without excess fat',
        'Focus on overall health habits (nutrition, exercise, sleep) rather than just a number on the scale',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What is BMI and how is it calculated?', a: 'BMI (Body Mass Index) is a measure of body fat based on height and weight. It is calculated by dividing your weight in kilograms by your height in meters squared (kg/m\u00b2). For example, a person who is 1.75m tall and weighs 70kg has a BMI of 22.9 (70 / 1.75\u00b2).' },
        { q: 'What are the BMI categories?', a: 'The standard BMI categories defined by the WHO are: Underweight (below 18.5), Normal weight (18.5 to 24.9), Overweight (25 to 29.9), and Obese (30 and above). These ranges apply to adults aged 20 and older.' },
        { q: 'Is BMI an accurate measure of health?', a: 'BMI is a useful screening tool but has limitations. It does not distinguish between muscle and fat, so athletes may have a high BMI despite being healthy. It also does not account for age, sex, bone density, or fat distribution. Consult a healthcare provider for a complete health assessment.' },
        { q: 'What is a healthy BMI range?', a: 'A healthy BMI is generally between 18.5 and 24.9. This range is associated with the lowest risk of weight-related health problems. However, optimal BMI can vary based on individual factors like age, sex, ethnicity, and muscle mass.' },
      ],
    },
    'age-calculator': {
      heading: 'Understanding Age Calculation',
      paragraphs: [
        'An age calculator is a simple yet surprisingly useful tool that computes your exact age from your date of birth. While knowing your age in years is straightforward, understanding your age broken down into months, weeks, and days provides a more granular perspective on time. This is particularly useful for legal, medical, and administrative purposes where exact age matters.',
        'The calculation itself involves more complexity than you might expect. Different months have different numbers of days, and leap years add an extra day every four years. Our calculator handles all of these edge cases accurately, providing you with a precise breakdown of your age in multiple units of time.',
        'Beyond simple curiosity, knowing your exact age has practical applications. Insurance companies, government agencies, and healthcare providers often need precise age calculations. Athletes may need to verify age eligibility for competitions. Parents track developmental milestones based on exact age in months and days.',
        'This calculator also shows you how many days remain until your next birthday, making it a handy tool for planning celebrations or simply keeping track of this personal milestone. The total days calculation can also put your life into perspective, helping you appreciate the time you have.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Legal verification: determine exact age for legal eligibility (voting, driving, retirement)',
        'Medical records: calculate precise age for health screenings and dosage calculations',
        'Birthday planning: find out exactly how many days until your next birthday',
        'Milestone tracking: celebrate unique milestones like your 10,000th day alive',
        'Age verification: confirm age requirements for programs, competitions, or benefits',
      ],
      tipsTitle: 'Interesting Age Facts',
      tips: [
        'A person born on February 29 (leap day) has their actual birthday only once every 4 years',
        'By age 30, you have lived approximately 10,950 days',
        'The average human heart beats about 2.5 billion times in a 70-year lifetime',
        'Your exact age in months is useful for pediatric health milestones in the first few years of life',
        'Some cultures calculate age differently; in Korean tradition, you are 1 year old at birth',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How is age calculated exactly?', a: 'Age is calculated by finding the difference between the current date and your birth date. The calculator accounts for varying month lengths and leap years. It computes full years first, then remaining months, then remaining days.' },
        { q: 'Does this calculator account for leap years?', a: 'Yes, the calculator fully accounts for leap years. Leap years occur every 4 years (with exceptions for century years not divisible by 400), adding February 29 to the calendar.' },
        { q: 'How accurate is this age calculator?', a: 'The calculator is accurate to the day. It uses standard date arithmetic to compute the exact difference between your birth date and today. Note that it does not account for time of day, so there could be a one-day difference depending on when you were born.' },
        { q: 'Why would I need to know my age in days?', a: 'Knowing your age in days can be useful for medical calculations, interesting personal milestones (like your 10,000th day), scientific calculations, and simply appreciating the passage of time from a different perspective.' },
      ],
    },
    'date-difference': {
      heading: 'Calculating the Difference Between Dates',
      paragraphs: [
        'A date difference calculator determines the exact duration between any two dates, expressed in days, weeks, months, and years. This tool is essential for project management, legal deadlines, event planning, and countless other scenarios where precise time measurement matters.',
        'Calculating date differences is more complex than simple subtraction because of the irregular structure of our calendar. Months vary from 28 to 31 days, and leap years add an extra day every four years. Our calculator handles all these irregularities to provide accurate results in multiple time units simultaneously.',
        'In business, date calculations are critical for contract management, payment terms, warranty periods, and project timelines. In personal life, they help with countdown timers for events, tracking pregnancy due dates, calculating loan durations, and planning vacations or sabbaticals.',
        'This tool provides the difference in multiple formats: total days, total weeks, total months, and a combined years-months-days breakdown. This flexibility allows you to choose the most meaningful representation for your specific use case.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Project management: calculate the duration of a project or the time remaining until a deadline',
        'Legal deadlines: determine the exact number of days for statutes of limitations or filing deadlines',
        'Pregnancy tracking: calculate weeks of pregnancy or days until the due date',
        'Travel planning: find out how many days your trip will last for booking accommodations',
        'Contract management: calculate the duration of agreements, leases, or warranties',
      ],
      tipsTitle: 'Tips for Date Calculations',
      tips: [
        'Remember that the end date is typically not included in "days between" calculations unless specified otherwise',
        'For business day calculations, you need to subtract weekends and holidays from the total days',
        'When calculating months, note that a "month" can mean 28 to 31 days depending on the months involved',
        'Leap years occur in years divisible by 4, except century years not divisible by 400',
        'For recurring events, knowing the exact day count helps in scheduling and planning',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How are months calculated in a date difference?', a: 'Months are calculated based on calendar months, not a fixed 30-day period. The calculator counts full calendar months between the two dates, then counts the remaining days. This means the exact number of days in a "month" varies depending on which months are included.' },
        { q: 'Does this include or exclude the end date?', a: 'This calculator counts the days between the start and end dates, not including the end date itself. If you want to include both the start and end dates, add 1 to the result.' },
        { q: 'How does this handle leap years?', a: 'The calculator correctly accounts for leap years. If the date range spans February 29 of a leap year, that day is included in the count. This ensures accurate calculations regardless of the year.' },
        { q: 'Can I use this for business days?', a: 'This calculator counts calendar days, not business days. To find business days, you would need to subtract weekends and holidays from the total. As a rough estimate, business days are approximately 71.4% of calendar days (5 out of 7).' },
      ],
    },
    'tip-calculator': {
      heading: 'Understanding Tipping and Gratuity',
      paragraphs: [
        'Tipping is a customary practice in many countries, particularly in the restaurant and service industries. A tip calculator simplifies the process of determining the appropriate gratuity based on the bill amount and your desired percentage. It can also split the total evenly among multiple diners, making group dining hassle-free.',
        'Tipping customs vary significantly around the world. In the United States, a 15-20% tip is standard for sit-down restaurant service. In many European countries, service charges may already be included in the bill. In Japan and some other Asian countries, tipping is actually considered impolite. Understanding local customs helps you tip appropriately when traveling.',
        'The standard tipping percentages in the US are: 15% for adequate service, 18% for good service, and 20% or more for excellent service. For takeout orders, 10% is common. For delivery services, $3-5 or 15-20% is typical. For bar service, $1-2 per drink or 15-20% of the tab is customary.',
        'When splitting a bill, this calculator evenly divides both the tip and the total among the number of people. This eliminates the awkward mental math at the end of a meal and ensures everyone pays their fair share. Some groups prefer to have each person tip individually based on their own order, but an even split is the most common and efficient approach.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Restaurant dining: quickly calculate the tip for excellent, good, or standard service',
        'Group meals: split the bill and tip evenly among multiple people',
        'Delivery orders: determine an appropriate tip for food delivery drivers',
        'Service providers: calculate tips for hairdressers, taxi drivers, or hotel staff',
        'Travel: figure out the right tip when visiting countries with different tipping customs',
      ],
      tipsTitle: 'Tipping Etiquette Tips',
      tips: [
        'In the US, 18-20% is considered the standard for good restaurant service',
        'Always tip on the pre-tax amount, not the total after tax',
        'For large groups (6+), many restaurants add an automatic gratuity of 18-20%',
        'If service was poor, consider speaking to a manager rather than leaving no tip, as servers rely on tips for income',
        'When paying by card, make sure to add the tip before signing or complete the tip line on the receipt',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'Should I tip on the pre-tax or post-tax amount?', a: 'Etiquette experts recommend tipping on the pre-tax amount, as the tax goes to the government, not the service provider. However, tipping on the total (post-tax) amount is also common and slightly more generous. The difference is usually small.' },
        { q: 'How much should I tip for delivery?', a: 'For food delivery, a tip of 15-20% or at least $3-5 is recommended. Consider tipping more for deliveries in bad weather, long distances, or large orders. Remember that delivery drivers often use their own vehicles and pay for their own gas.' },
        { q: 'Is it okay to not tip?', a: 'In countries where tipping is customary (like the US), not tipping is generally considered poor etiquette, as many service workers earn a lower base wage with the expectation of receiving tips. If you received truly unacceptable service, speak to a manager. In countries where tipping is not expected, leaving a tip is a kind but optional gesture.' },
        { q: 'What is the easiest way to calculate a 20% tip?', a: 'To calculate a 20% tip mentally, move the decimal point one place to the left (to get 10%) and then double it. For example, on a $45.00 bill, 10% is $4.50, so 20% is $9.00. For 15%, calculate 10% and add half of that amount.' },
      ],
    },
    'discount-calculator': {
      heading: 'Understanding Discounts and Sale Prices',
      paragraphs: [
        'A discount calculator is a practical tool that helps you determine the final price of an item after a percentage discount is applied. It shows you both the amount you save and the price you actually pay, making it easy to evaluate whether a sale is genuinely a good deal.',
        'Discounts are one of the most common pricing strategies in retail. Stores use percentage-off sales, buy-one-get-one offers, and clearance markdowns to attract customers and move inventory. Understanding how to quickly calculate discounts empowers you to make better purchasing decisions and avoid overpaying.',
        'When evaluating discounts, it is important to consider the original price carefully. Some retailers inflate the original price before applying a discount, making the deal appear better than it is. This practice, known as "anchor pricing," is common during major sales events. Always compare the discounted price to what you would typically pay for a similar item.',
        'Stacking discounts can lead to significant savings. For example, a 20% store-wide sale combined with a 10% loyalty discount does not equal 30% off. Instead, the second discount applies to the already-reduced price. A $100 item at 20% off becomes $80, and then 10% off $80 is $72, for a total discount of 28%, not 30%. Our calculator helps you understand single-discount scenarios clearly.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Shopping: calculate the final price during sales and promotions',
        'Price comparison: compare discounted prices across different stores',
        'Budgeting: determine if a sale price fits within your budget before purchasing',
        'Business pricing: calculate wholesale or bulk discount pricing for products',
        'Coupons: figure out the savings from percentage-off coupons and promo codes',
      ],
      tipsTitle: 'Smart Shopping Tips',
      tips: [
        'Always compare the sale price to the regular price at other retailers, not just the listed original price',
        'A 50% discount means you pay half; a 75% discount means you pay one quarter of the original price',
        'Be wary of "up to X% off" promotions, as only select items may receive the maximum discount',
        'Calculate the cost per unit or per use to determine if a discounted item is truly a good value',
        'Set a budget before shopping sales to avoid impulse purchases on items you do not need',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How do I calculate a percentage discount?', a: 'Multiply the original price by the discount percentage and divide by 100 to get the discount amount. Subtract the discount from the original price to get the final price. For example, 25% off $200: discount = ($200 x 25) / 100 = $50, final price = $200 - $50 = $150.' },
        { q: 'How do stacked discounts work?', a: 'When two discounts are stacked, the second discount is applied to the already-reduced price, not the original. For example, 20% off then 10% off a $100 item: first discount gives $80, second discount gives $72. The total discount is 28%, not 30%.' },
        { q: 'Is a bigger discount always a better deal?', a: 'Not necessarily. A 50% discount on an overpriced item may still result in a higher price than a 20% discount on a competitively priced alternative. Always compare the final price to similar products from different brands or retailers.' },
        { q: 'How do I reverse-calculate the original price from a sale price?', a: 'To find the original price, divide the sale price by (1 - discount/100). For example, if an item costs $75 after a 25% discount: original price = $75 / (1 - 0.25) = $75 / 0.75 = $100.' },
      ],
    },
    'unit-converter': {
      heading: 'Understanding Unit Conversions',
      paragraphs: [
        'Unit conversion is a fundamental skill used across science, engineering, cooking, travel, and daily life. Our unit converter supports three major categories: length, weight, and temperature. It handles conversions between metric (SI) and imperial systems, making it invaluable for international communication and commerce.',
        'The metric system, used by the vast majority of countries worldwide, is based on powers of 10, making conversions within the system straightforward. The imperial system, primarily used in the United States, uses less intuitive relationships between units (12 inches in a foot, 3 feet in a yard, 5,280 feet in a mile). Converting between these systems requires specific conversion factors.',
        'Temperature conversion is unique because the scales do not share a common zero point. The Celsius scale sets 0 at the freezing point of water and 100 at the boiling point. Fahrenheit sets 32 at freezing and 212 at boiling. Kelvin starts at absolute zero (-273.15 C), which is the lowest possible temperature. The formulas are: F = C x 9/5 + 32 and K = C + 273.15.',
        'Accurate unit conversion is critical in fields like science, medicine, and engineering where errors can have serious consequences. Even in everyday life, cooking with international recipes, understanding weather forecasts in different countries, or buying products sold in unfamiliar units all require reliable conversion tools.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Cooking: convert recipe measurements between metric and imperial units',
        'Travel: understand distances, weights, and temperatures in foreign countries',
        'Science and engineering: convert between measurement systems for calculations',
        'Shopping: compare product sizes and weights when buying internationally',
        'Health and fitness: convert body weight and measurements between systems',
      ],
      tipsTitle: 'Quick Conversion Tips',
      tips: [
        '1 inch equals exactly 2.54 cm; 1 foot equals 30.48 cm',
        '1 kg equals approximately 2.2 pounds; 1 pound is about 453.6 grams',
        'To roughly convert Celsius to Fahrenheit, double the value and add 30',
        '1 mile equals approximately 1.6 km; 1 km is about 0.62 miles',
        '1 ounce equals approximately 28.35 grams',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How do I convert Celsius to Fahrenheit?', a: 'Multiply the Celsius temperature by 9/5 (or 1.8) and add 32. For example, 25C = (25 x 1.8) + 32 = 77F. For a quick estimate, double the Celsius value and add 30.' },
        { q: 'What is the difference between metric and imperial?', a: 'The metric system (used by most countries) is based on powers of 10 with units like meters, grams, and liters. The imperial system (used mainly in the US) uses units like feet, pounds, and gallons. The metric system is generally easier for calculations due to its decimal base.' },
        { q: 'Why does the US use the imperial system?', a: 'The US adopted the British imperial system during colonial times and has maintained it due to the high cost of conversion and public resistance to change. The US is one of only three countries that have not officially adopted the metric system, along with Myanmar and Liberia.' },
        { q: 'How accurate are these conversions?', a: 'Our conversions use standard conversion factors and are accurate to at least 4 decimal places. For most practical purposes, this level of precision is more than sufficient. Scientific or engineering applications may require additional significant figures.' },
      ],
    },
    'fuel-cost': {
      heading: 'Understanding Fuel Cost Calculations',
      paragraphs: [
        'A fuel cost calculator helps you estimate the total fuel expense for any trip based on three key factors: the distance you plan to travel, your vehicle\'s fuel efficiency, and the current price of fuel. This information is essential for budgeting road trips, comparing transportation options, and understanding the true cost of car ownership.',
        'Fuel efficiency is measured differently around the world. In the United States, it is expressed as miles per gallon (MPG), where higher numbers are better. In most other countries, it is expressed as liters per 100 kilometers (L/100km), where lower numbers are better. This calculator uses the system appropriate to your locale for the most intuitive experience.',
        'The cost of fuel can vary significantly based on location, fuel type, and market conditions. Gas prices can differ by 20-50 cents per gallon between stations in the same city, and by even more between states or countries. Using a fuel cost calculator before your trip helps you budget accurately and plan fuel stops strategically.',
        'Beyond trip planning, understanding fuel costs is important for financial decisions like choosing between vehicles, evaluating hybrid or electric alternatives, and calculating the true cost of a daily commute. A vehicle that costs $5,000 less to purchase but has poor fuel efficiency may actually cost more over its lifetime.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Road trip budgeting: estimate the fuel cost before a long-distance drive',
        'Commute costs: calculate your monthly and annual fuel spending for your daily commute',
        'Vehicle comparison: compare fuel costs between different vehicles to inform a purchase decision',
        'Rideshare drivers: estimate fuel expenses to calculate net earnings',
        'Business travel: calculate reimbursable fuel costs for work-related driving',
      ],
      tipsTitle: 'Fuel-Saving Tips',
      tips: [
        'Maintain proper tire pressure; underinflated tires can reduce fuel efficiency by 3% or more',
        'Avoid aggressive driving; rapid acceleration and hard braking can lower MPG by 15-30% on highways',
        'Remove excess weight from your vehicle; every 100 pounds reduces efficiency by about 1%',
        'Use cruise control on highways to maintain a steady speed and save fuel',
        'Plan your route to avoid traffic congestion, which significantly increases fuel consumption',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How do I find my car\'s fuel efficiency?', a: 'Check your vehicle\'s owner\'s manual or look up the EPA fuel economy rating at fueleconomy.gov (for US vehicles). For a real-world estimate, fill your tank, reset the trip odometer, drive normally, then divide miles driven by gallons used at the next fill-up.' },
        { q: 'Why does my actual fuel consumption differ from the EPA rating?', a: 'EPA ratings are measured under controlled laboratory conditions. Real-world consumption varies based on driving style, traffic conditions, terrain, weather, tire pressure, vehicle maintenance, and use of accessories like air conditioning. City driving typically uses more fuel than highway driving.' },
        { q: 'Is it cheaper to drive or fly?', a: 'For solo travelers on trips over 300 miles, flying is often cheaper and faster. For families or groups, driving becomes more economical because the fuel cost is shared. Factor in time, tolls, parking, meals, and hotel stays for a complete comparison.' },
        { q: 'How does speed affect fuel consumption?', a: 'Most vehicles achieve optimal fuel efficiency between 45-65 mph. Above 50 mph, each 5 mph increase is like paying an additional $0.15-0.30 per gallon. At 80 mph, your vehicle may use 10-25% more fuel than at 60 mph, depending on the vehicle\'s aerodynamics.' },
      ],
    },
    'currency-converter': {
      heading: 'Understanding Currency Conversion',
      paragraphs: [
        'A currency converter is an essential tool for international travelers, online shoppers, business professionals, and anyone who deals with multiple currencies. This calculator uses reference exchange rates from the European Central Bank and market data feeds, updated regularly, to give you a quick reference for converting between 20 major world currencies.',
        'Exchange rates are determined by the foreign exchange market (forex), the largest financial market in the world with over $6 trillion in daily trading volume. Rates fluctuate constantly based on economic indicators, interest rate policies, geopolitical events, and market sentiment. The rates used in this calculator are approximate and intended for reference purposes only.',
        'When exchanging currency, it is important to understand that you will rarely get the mid-market rate (the rate you see on news websites and in this converter). Banks, exchange bureaus, and credit card companies add a markup, typically ranging from 1-5%. Some services also charge flat fees. To minimize costs, compare exchange services and consider using online transfer services that offer rates closer to the mid-market rate.',
        'Major world currencies include the US Dollar (USD), Euro (EUR), British Pound (GBP), Japanese Yen (JPY), and Swiss Franc (CHF). The US Dollar is the world\'s primary reserve currency, used in about 88% of all international transactions. The Euro is the second most traded currency, used by 20 European Union member states.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Travel planning: estimate costs in your home currency when budgeting for international trips',
        'Online shopping: convert prices on international e-commerce sites to your local currency',
        'Business invoicing: convert amounts between currencies for international clients',
        'Investment analysis: compare investment returns across different currency markets',
        'Remittances: estimate the amount received when sending money to family abroad',
      ],
      tipsTitle: 'Currency Exchange Tips',
      tips: [
        'Avoid exchanging currency at airports; their rates are typically 5-10% worse than banks or online services',
        'Use credit cards with no foreign transaction fees for the best exchange rates when traveling',
        'Monitor exchange rates before a trip and exchange when rates are favorable',
        'Be aware of dynamic currency conversion (DCC) at foreign ATMs and stores; always choose to pay in the local currency',
        'For large transfers, online services like Wise (TransferWise) often offer better rates than traditional banks',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'Are the exchange rates in this calculator accurate?', a: 'The rates in this calculator are approximate and intended for quick reference only. Real-time exchange rates fluctuate constantly. For actual transactions, always check the current rate with your bank, exchange service, or a live rate provider.' },
        { q: 'What is the mid-market exchange rate?', a: 'The mid-market rate (also called the interbank rate) is the midpoint between the buy and sell prices of two currencies on the global market. It is the fairest rate available but is typically only accessible to large financial institutions. Consumer exchange services add a markup to this rate.' },
        { q: 'Why do I get a different rate at the bank?', a: 'Banks add a spread (markup) to the mid-market rate to make a profit on currency exchange. This spread can range from 1-5% depending on the bank, the currencies involved, and the amount. Additionally, many banks charge flat fees or commissions on top of the spread.' },
        { q: 'What is the strongest currency in the world?', a: 'The Kuwaiti Dinar (KWD) is typically the highest-valued currency by exchange rate to USD. However, "strongest" can also refer to the most widely traded (USD), most stable (CHF), or most influential (USD and EUR). Currency strength is relative and changes over time.' },
      ],
    },
    'timezone-converter': {
      heading: 'Understanding Time Zones',
      paragraphs: [
        'Time zones are regions of the earth that observe the same standard time. The world is divided into 24 primary time zones, each approximately 15 degrees of longitude wide, corresponding to one hour of time difference. However, the actual boundaries follow political and geographic lines, resulting in some irregularities and half-hour or quarter-hour offsets.',
        'The modern time zone system was established in the late 19th century to standardize timekeeping for railroad schedules. Before that, each city set its own local time based on the position of the sun. The International Meridian Conference of 1884 established the Greenwich meridian as the prime meridian and the basis for the Universal Time system.',
        'Daylight Saving Time (DST) adds complexity to time zone conversions. Most of North America and Europe adjust clocks forward by one hour in spring and back in fall. However, the dates of these changes differ between regions. Some places, like Arizona, Hawaii, and most of Asia and Africa, do not observe DST at all. This means the time difference between two cities can change throughout the year.',
        'This converter uses the IANA time zone database (also known as the Olson database) through the browser\'s Intl API to handle DST transitions and historical time zone changes accurately. Simply select the source and destination time zones, enter the time you want to convert, and get instant results.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Remote work: schedule meetings across time zones with colleagues worldwide',
        'Travel: plan your schedule when visiting a different time zone',
        'International calls: find the right time to call friends or family abroad',
        'Live events: determine when a broadcast, concert, or sports event airs in your local time',
        'Business: coordinate deadlines and deliveries across global offices',
      ],
      tipsTitle: 'Time Zone Tips',
      tips: [
        'UTC (Coordinated Universal Time) is the global time standard; it does not change with DST',
        'The International Date Line roughly follows the 180th meridian and separates calendar dates',
        'India uses a single time zone (UTC+5:30) despite spanning a wide longitude',
        'China uses a single time zone (UTC+8) for the entire country, despite its vast east-west span',
        'When scheduling international meetings, try to find hours that fall within business hours for all participants',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What is UTC?', a: 'UTC (Coordinated Universal Time) is the primary time standard by which the world regulates clocks and time. It is essentially the successor to Greenwich Mean Time (GMT). UTC does not change with daylight saving time and serves as the reference point for all time zones.' },
        { q: 'What is daylight saving time?', a: 'Daylight Saving Time (DST) is the practice of advancing clocks by one hour during warmer months so that darkness falls at a later clock time. It was originally adopted to make better use of natural daylight. Not all countries observe DST, and the dates of change vary by region.' },
        { q: 'Why do some time zones have 30-minute offsets?', a: 'Several regions use 30-minute or 45-minute offsets from UTC to better align their clocks with solar time. India (UTC+5:30), Iran (UTC+3:30), Nepal (UTC+5:45), and parts of Australia (UTC+9:30) are examples. These offsets reflect historical, political, and geographic considerations.' },
        { q: 'How many time zones are there?', a: 'While there are 24 standard hourly time zones, the actual number is closer to 40 when you include half-hour and quarter-hour offsets. The IANA time zone database tracks over 400 time zones to account for historical changes, DST rules, and regional differences.' },
      ],
    },
    'retirement-calculator': {
      heading: 'Understanding Retirement Planning',
      paragraphs: [
        'Retirement planning is one of the most important financial activities you can undertake. This calculator projects the future value of your retirement savings based on your current savings, monthly contributions, expected investment returns, and the time until retirement. It also adjusts for inflation to show you the real purchasing power of your projected savings.',
        'The power of compound interest is the engine behind retirement savings growth. By starting early and contributing consistently, even modest amounts can grow into substantial nest eggs over decades. A 25-year-old who saves $300 per month at a 7% annual return will have over $700,000 by age 65. Starting just 10 years later with the same contributions yields less than $350,000.',
        'The 4% rule is a widely cited retirement planning guideline suggesting that you can withdraw 4% of your savings in the first year of retirement and adjust that amount for inflation each subsequent year. According to historical analysis, this strategy has a high probability of sustaining your savings for at least 30 years. However, it is a general guideline, not a guarantee.',
        'Inflation is the silent eroder of purchasing power. Even at a moderate 3% annual inflation rate, $1,000,000 in 30 years will have the purchasing power of only about $412,000 in today\'s dollars. This calculator shows both the nominal (future) value and the inflation-adjusted (real) value of your savings, helping you set realistic retirement goals.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Retirement goal setting: determine how much you need to save to maintain your lifestyle',
        'Contribution planning: find the optimal monthly savings amount to reach your target',
        'Employer matching: factor in 401(k) employer matches as part of your total monthly contribution',
        'Early retirement: calculate if your savings allow for early retirement (FIRE movement)',
        'Scenario analysis: compare different return rates, contribution levels, and retirement ages',
      ],
      tipsTitle: 'Retirement Planning Tips',
      tips: [
        'Start saving as early as possible; time is the most powerful factor in compound growth',
        'Aim to save at least 15% of your gross income for retirement',
        'Take full advantage of employer matching in 401(k) or similar plans; it is essentially free money',
        'Diversify your investments across stocks, bonds, and other asset classes to manage risk',
        'Increase your contributions by at least 1% each year or whenever you receive a raise',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How much do I need to save for retirement?', a: 'A common rule of thumb is to have 25 times your annual expenses saved by retirement. For example, if you spend $50,000 per year, you would need approximately $1,250,000. This aligns with the 4% withdrawal rule. However, individual needs vary based on lifestyle, health care costs, and other factors.' },
        { q: 'What is a realistic annual return rate?', a: 'Historically, a diversified portfolio of stocks has returned about 7-10% annually before inflation (roughly 4-7% after inflation). A balanced portfolio of stocks and bonds has returned about 5-8%. For conservative projections, use 5-7%. Past performance does not guarantee future results.' },
        { q: 'What is the 4% rule?', a: 'The 4% rule suggests withdrawing 4% of your retirement savings in the first year and adjusting that amount for inflation each subsequent year. Based on historical market data, this strategy has a high probability of lasting at least 30 years. Some financial planners now suggest a more conservative 3-3.5% rate given current market conditions.' },
        { q: 'Should I save for retirement or pay off debt first?', a: 'This depends on the interest rates. If your debt has a high interest rate (above 6-8%), paying it off first may be better. However, always contribute enough to get your full employer match, as that is an immediate 50-100% return. A balanced approach of paying down debt while still saving is often recommended.' },
      ],
    },
    'calorie-calculator': {
      heading: 'Understanding Calorie Needs and the Mifflin-St Jeor Equation',
      paragraphs: [
        'Calories are the unit of energy that our bodies use to function, from basic biological processes like breathing and circulating blood to physical activities like walking and exercising. Understanding your daily calorie needs is fundamental to managing your weight, whether your goal is to lose, maintain, or gain weight.',
        'This calculator uses the Mifflin-St Jeor equation, which is considered the most accurate formula for estimating Basal Metabolic Rate (BMR) by the American Dietetic Association. The formula accounts for gender, age, weight, and height. For men: BMR = 10 x weight(kg) + 6.25 x height(cm) - 5 x age - 5. For women: BMR = 10 x weight(kg) + 6.25 x height(cm) - 5 x age - 161.',
        'Your Total Daily Energy Expenditure (TDEE) is your BMR multiplied by an activity factor that accounts for your typical daily physical activity. The activity multipliers range from 1.2 for sedentary individuals to 1.9 for extremely active people. Your TDEE represents the total calories you need to maintain your current weight.',
        'To lose weight, you need to create a calorie deficit by consuming fewer calories than your TDEE. A deficit of 500 calories per day results in approximately 1 pound (0.45 kg) of weight loss per week. To gain weight, you need a calorie surplus. Extreme deficits or surpluses are not recommended and should only be undertaken under medical supervision.',
      ],
      useCasesTitle: 'Common Use Cases',
      useCases: [
        'Weight loss: determine your calorie target for a sustainable deficit',
        'Muscle building: calculate your calorie surplus for lean muscle gain',
        'Maintenance: find out how many calories you need to maintain your current weight',
        'Meal planning: use your daily target to plan balanced meals and snacks',
        'Fitness tracking: combine calorie awareness with exercise tracking for better results',
      ],
      tipsTitle: 'Nutrition Tips',
      tips: [
        'A moderate calorie deficit of 250-500 kcal per day is more sustainable than extreme restriction',
        'Protein intake of 1.6-2.2g per kg of body weight supports muscle maintenance during weight loss',
        'Do not go below 1,200 kcal/day (women) or 1,500 kcal/day (men) without medical supervision',
        'Track your food intake for at least 2 weeks to get an accurate picture of your eating habits',
        'Focus on nutrient-dense foods rather than just calorie counting for overall health',
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What is the difference between BMR and TDEE?', a: 'BMR (Basal Metabolic Rate) is the number of calories your body needs to perform basic life-sustaining functions like breathing, circulation, and cell production while at complete rest. TDEE (Total Daily Energy Expenditure) includes your BMR plus the calories burned through daily activities and exercise. TDEE is always higher than BMR.' },
        { q: 'How accurate is this calculator?', a: 'The Mifflin-St Jeor equation is considered the most accurate formula for estimating BMR, typically within 10% of actual values. However, individual metabolism varies based on genetics, body composition, hormonal factors, and other variables. Use this as a starting point and adjust based on your actual results.' },
        { q: 'Should I eat back the calories I burn from exercise?', a: 'If you have already accounted for your activity level in the calculator, your TDEE includes exercise. If you use the sedentary setting and exercise separately, you may eat back some (but typically not all) exercise calories, as calorie burn from exercise is often overestimated by fitness trackers.' },
        { q: 'Why do calorie needs decrease with age?', a: 'Calorie needs decrease with age primarily because of the natural loss of muscle mass (sarcopenia), which reduces BMR. Starting around age 30, adults lose approximately 3-8% of muscle mass per decade. Regular strength training can slow this decline and help maintain a higher metabolic rate.' },
      ],
    },
  },
  cards: [
    { id: 'compound-interest', title: 'Compound Interest', description: 'Calculate how your investments grow over time with compound interest.' },
    { id: 'loan', title: 'Loan Calculator', description: 'Estimate monthly payments, total interest, and view amortization schedules.' },
    { id: 'percentage', title: 'Percentage Calculator', description: 'Find percentages, percentage of a number, and percentage changes.' },
    { id: 'salary', title: 'Salary Calculator', description: 'Convert between hourly, daily, weekly, biweekly, monthly, and annual salary.' },
    { id: 'bmi', title: 'BMI Calculator', description: 'Calculate your Body Mass Index and see where you fall on the BMI scale.' },
    { id: 'age-calculator', title: 'Age Calculator', description: 'Calculate your exact age in years, months, and days from your birth date.' },
    { id: 'date-difference', title: 'Date Difference', description: 'Find the exact number of days, weeks, and months between two dates.' },
    { id: 'tip-calculator', title: 'Tip Calculator', description: 'Calculate the tip amount and split the bill between multiple people.' },
    { id: 'discount-calculator', title: 'Discount Calculator', description: 'Calculate the final price after a discount and see how much you save.' },
    { id: 'unit-converter', title: 'Unit Converter', description: 'Convert between length, weight, and temperature units instantly.' },
    { id: 'fuel-cost', title: 'Fuel Cost Calculator', description: 'Estimate the total fuel cost for your trip based on distance and efficiency.' },
    { id: 'currency-converter', title: 'Currency Converter', description: 'Convert between 20 major world currencies with approximate exchange rates.' },
    { id: 'timezone-converter', title: 'Time Zone Converter', description: 'Convert time between major time zones around the world.' },
    { id: 'retirement-calculator', title: 'Retirement Calculator', description: 'Project your retirement savings with compound growth and inflation adjustment.' },
    { id: 'calorie-calculator', title: 'Calorie Calculator', description: 'Calculate your daily calorie needs based on age, weight, height, and activity.' },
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
    // CTR tuning (GSC: ~5.9k impressions, 0.2% CTR at pos. 8): clearer intent + benefits in snippet
    seoTitle: 'BMI Calculator \u2014 Check Your BMI Instantly (kg & lbs)',
    seoDescription: 'Free BMI calculator for adults: enter your height and weight in cm/kg or ft/lbs to see your Body Mass Index and WHO category (healthy, overweight, obese) instantly.',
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
  ageCalculator: {
    seoTitle: 'Age Calculator — How Old Am I?',
    seoDescription: 'Calculate your exact age in years, months, and days. Find out how many days old you are and when your next birthday is.',
    seoKeywords: ['age calculator', 'how old am I', 'birthday calculator', 'age in days', 'date of birth calculator'],
    title: 'Age Calculator',
    subtitle: 'Enter your birth date to calculate your exact age in years, months, and days.',
    birthDate: 'Date of Birth',
    yourAge: 'Your Age',
    years: 'years',
    months: 'months',
    days: 'days',
    totalMonths: 'Total Months',
    totalWeeks: 'Total Weeks',
    totalDays: 'Total Days',
    nextBirthday: 'Days to Birthday',
  },
  dateDifference: {
    // CTR tuning (GSC: ~1.2k impressions, 0 clicks at pos. 8.8): match "how many days between" intent
    seoTitle: 'Date Difference Calculator \u2014 How Many Days Between Two Dates?',
    seoDescription: 'Count exactly how many days, weeks, months and years are between two dates. Free date difference calculator with instant results \u2014 leap years included.',
    seoKeywords: ['date difference calculator', 'days between dates', 'date calculator', 'how many days between', 'date duration'],
    title: 'Date Difference Calculator',
    subtitle: 'Calculate the exact number of days, weeks, months, and years between any two dates.',
    startDate: 'Start Date',
    endDate: 'End Date',
    difference: 'Difference',
    years: 'years',
    months: 'months',
    days: 'days',
    totalDays: 'Total Days',
    totalWeeks: 'Total Weeks',
    totalMonths: 'Total Months',
    weeksAnd: 'and',
    weeksAndDays: 'Weeks & Days',
  },
  tipCalculator: {
    seoTitle: 'Tip Calculator — Calculate Gratuity & Split the Bill',
    seoDescription: 'Calculate the tip amount and split the bill between multiple people. Free online tip calculator with preset percentages.',
    seoKeywords: ['tip calculator', 'gratuity calculator', 'bill splitter', 'restaurant tip', 'how much to tip'],
    title: 'Tip Calculator',
    subtitle: 'Calculate the tip, total bill, and split it between any number of people.',
    billAmount: 'Bill Amount ($)',
    tipPercentage: 'Tip Percentage (%)',
    splitBetween: 'Split Between (people)',
    tipAmount: 'Tip Amount',
    totalAmount: 'Total Amount',
    perPerson: 'Per Person',
    tipPerPerson: 'Tip Per Person',
  },
  discountCalculator: {
    seoTitle: 'Discount Calculator — Calculate Sale Price & Savings',
    seoDescription: 'Calculate the final price after a discount and see how much you save. Free online discount calculator with preset percentages.',
    seoKeywords: ['discount calculator', 'sale price calculator', 'percentage off calculator', 'savings calculator', 'price after discount'],
    title: 'Discount Calculator',
    subtitle: 'Calculate the final price after a discount and see how much you save.',
    originalPrice: 'Original Price ($)',
    discountPercent: 'Discount (%)',
    originalPriceLabel: 'Original Price',
    youSave: 'You Save',
    finalPrice: 'Final Price',
  },
  unitConverter: {
    seoTitle: 'Unit Converter — Length, Weight & Temperature',
    seoDescription: 'Convert between metric and imperial units for length, weight, and temperature. Free online unit converter.',
    seoKeywords: ['unit converter', 'length converter', 'weight converter', 'temperature converter', 'metric to imperial', 'cm to inches'],
    title: 'Unit Converter',
    subtitle: 'Convert between length, weight, and temperature units instantly.',
    length: 'Length',
    weight: 'Weight',
    temperature: 'Temperature',
    value: 'Value',
    from: 'From',
    to: 'To',
    swap: 'Swap',
    result: 'Result',
  },
  fuelCost: {
    seoTitle: 'Fuel Cost Calculator — Trip Gas Cost Estimator',
    seoDescription: 'Calculate the fuel cost for any trip based on distance, fuel efficiency, and gas price. Free online fuel cost calculator.',
    seoKeywords: ['fuel cost calculator', 'gas cost calculator', 'trip fuel cost', 'fuel consumption calculator', 'gas mileage calculator'],
    title: 'Fuel Cost Calculator',
    subtitle: 'Estimate the total fuel cost for your trip based on distance, efficiency, and fuel price.',
    distance: 'Distance (miles)',
    fuelEfficiency: 'Fuel Efficiency (MPG)',
    fuelPrice: 'Fuel Price ($/gallon)',
    fuelNeeded: 'Fuel Needed',
    fuelUnit: 'gallons',
    costPerUnit: 'Cost per Mile',
    totalCost: 'Total Fuel Cost',
  },
  currencyConverter: {
    seoTitle: 'Currency Converter — Exchange Rate Calculator',
    seoDescription: 'Convert between 20 major world currencies with our free currency converter. Approximate exchange rates for quick reference.',
    seoKeywords: ['currency converter', 'exchange rate calculator', 'money converter', 'forex calculator', 'USD to EUR'],
    title: 'Currency Converter',
    subtitle: 'Convert between major world currencies using approximate exchange rates.',
    amount: 'Amount',
    from: 'From',
    to: 'To',
    swap: 'Swap currencies',
    result: 'Converted Amount',
    disclaimer: 'Exchange rates are approximate and for reference only. They are updated regularly but may differ from the rate your bank or card provider applies. Do not use for financial transactions.',
  },
  timezoneConverter: {
    seoTitle: 'Time Zone Converter — World Clock',
    seoDescription: 'Convert time between time zones worldwide. Free online time zone converter with 20 major cities.',
    seoKeywords: ['time zone converter', 'world clock', 'time difference calculator', 'timezone calculator', 'convert time zones'],
    title: 'Time Zone Converter',
    subtitle: 'Convert time between major time zones around the world.',
    date: 'Date',
    hour: 'Hour (0-23)',
    minute: 'Minute (0-59)',
    from: 'From Time Zone',
    to: 'To Time Zone',
    swap: 'Swap time zones',
    convertedTime: 'Converted Time',
    timeDifference: 'Time difference',
  },
  retirementCalculator: {
    seoTitle: 'Retirement Calculator — Savings Projection Tool',
    seoDescription: 'Project your retirement savings with compound growth. See how your current savings and monthly contributions grow over time.',
    seoKeywords: ['retirement calculator', 'retirement savings calculator', 'retirement planning', '401k calculator', 'pension calculator'],
    title: 'Retirement Calculator',
    subtitle: 'Project your retirement savings based on current savings, contributions, and expected returns.',
    currentSavings: 'Current Savings ($)',
    monthlyContribution: 'Monthly Contribution ($)',
    yearsToRetirement: 'Years to Retirement',
    annualReturn: 'Expected Annual Return (%)',
    inflationRate: 'Inflation Rate (%)',
    projectedSavings: 'Projected Savings at Retirement',
    inflationAdjusted: 'Inflation-adjusted (today\'s dollars)',
    totalContributed: 'Total Contributed',
    totalInterest: 'Investment Growth',
    monthlyWithdrawal: 'Monthly Withdrawal (4% Rule)',
    realMonthlyWithdrawal: 'Real Monthly Withdrawal',
    withdrawalNote: 'The 4% rule is a guideline suggesting you can withdraw 4% of your savings annually in retirement. This is a simplified estimate; consult a financial advisor for personalized advice.',
  },
  calorieCalculator: {
    seoTitle: 'Calorie Calculator — Daily Calorie Needs (TDEE)',
    seoDescription: 'Calculate your daily calorie needs using the Mifflin-St Jeor equation. Find your BMR and TDEE based on age, weight, height, and activity level.',
    seoKeywords: ['calorie calculator', 'TDEE calculator', 'BMR calculator', 'daily calorie needs', 'Mifflin-St Jeor', 'calorie intake'],
    title: 'Calorie Calculator',
    subtitle: 'Calculate your daily calorie needs based on age, weight, height, and activity level.',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    age: 'Age (years)',
    weight: 'Weight (kg)',
    height: 'Height (cm)',
    activityLevel: 'Activity Level',
    sedentary: 'Sedentary (office job, little exercise)',
    light: 'Lightly Active (light exercise 1-3 days/week)',
    moderate: 'Moderately Active (moderate exercise 3-5 days/week)',
    active: 'Very Active (hard exercise 6-7 days/week)',
    veryActive: 'Extra Active (very hard exercise, physical job)',
    dailyCalories: 'Daily Calorie Needs',
    kcalPerDay: 'kcal/day',
    bmrLabel: 'Basal Metabolic Rate (BMR)',
    loseFast: 'Lose weight fast (-500 kcal)',
    loseSlow: 'Lose weight slowly (-250 kcal)',
    gainSlow: 'Gain weight slowly (+250 kcal)',
    gainFast: 'Gain weight fast (+500 kcal)',
    disclaimer: 'This calculator uses the Mifflin-St Jeor equation for estimating calorie needs. Results are approximate and should not replace professional medical or nutritional advice.',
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
    editorialTitle: 'Tu suite de calculadoras gratuitas',
    editorialText: 'CalcFree es una colecci\u00f3n de calculadoras gratuitas que funcionan directamente en tu navegador. Ya sea que necesites calcular inter\u00e9s compuesto, simular un pr\u00e9stamo, convertir tu salario entre diferentes per\u00edodos de pago o verificar tu IMC, CalcFree tiene lo que necesitas. Todas las herramientas se ejecutan completamente en tu navegador, lo que significa que tus datos nunca salen de tu dispositivo.',
    whyFreeTitle: '\u00bfPor qu\u00e9 es gratis CalcFree?',
    whyFreeText: 'Creemos que las herramientas de c\u00e1lculo esenciales deben ser accesibles para todos. CalcFree se mantiene gracias a publicidad no intrusiva, lo que nos permite ofrecer cada calculadora de forma gratuita, sin registro, sin suscripciones y sin costes ocultos.',
    whoTitle: '\u00bfPara qui\u00e9n es CalcFree?',
    whoText: 'CalcFree es para cualquier persona que necesite c\u00e1lculos r\u00e1pidos y fiables. Estudiantes, profesionales, inversores y cualquiera que busque resultados precisos al instante.',
    privacyBannerTitle: 'Tu privacidad importa',
    privacyBannerText: 'Todos los c\u00e1lculos se realizan en tu navegador. Nunca recopilamos, almacenamos ni transmitimos tus datos personales.',
    howItWorksTitle: 'C\u00f3mo Funciona',
    howItWorksSteps: [
      { title: 'Elige una calculadora', description: 'Explora nuestra colecci\u00f3n de calculadoras gratuitas y selecciona la que se adapte a tus necesidades.' },
      { title: 'Introduce tus valores', description: 'Completa los campos requeridos con tus n\u00fameros. Cada calculadora ofrece etiquetas claras y orientaci\u00f3n.' },
      { title: 'Obt\u00e9n resultados al instante', description: 'Los resultados se calculan instant\u00e1neamente en tu navegador. Copia, comparte o ajusta tus datos para explorar diferentes escenarios.' },
    ],
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      { q: '\u00bfCalcFree es realmente gratis?', a: 'S\u00ed, CalcFree es 100% gratuito. Nos financiamos con publicidad no intrusiva, as\u00ed que nunca tienes que pagar, registrarte ni crear una cuenta.' },
      { q: '\u00bfLos c\u00e1lculos son precisos?', a: 'S\u00ed. Nuestras calculadoras utilizan f\u00f3rmulas matem\u00e1ticas est\u00e1ndar y se prueban regularmente para garantizar la precisi\u00f3n. Sin embargo, los resultados son informativos y no sustituyen el asesoramiento financiero o m\u00e9dico profesional.' },
      { q: '\u00bfAlmacenan mis datos?', a: 'No. Todos los c\u00e1lculos se realizan completamente en tu navegador. Nunca recopilamos, almacenamos ni transmitimos tus datos personales ni tus entradas de c\u00e1lculo.' },
      { q: '\u00bfQu\u00e9 calculadoras est\u00e1n disponibles?', a: 'CalcFree ofrece calculadoras de inter\u00e9s compuesto, pr\u00e9stamos, porcentajes, conversiones salariales, IMC y m\u00e1s. A\u00f1adimos constantemente nuevas herramientas.' },
      { q: '\u00bfNecesito instalar algo?', a: 'No. CalcFree funciona directamente en tu navegador web en cualquier dispositivo. No hay nada que descargar ni instalar.' },
    ],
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
    privacyPolicy: 'Pol\u00edtica de Privacidad',
    termsOfUse: 'T\u00e9rminos de Uso',
    aboutUs: 'Sobre Nosotros',
  },
  pages: {
    about: {
      metaTitle: 'Sobre CalcFree',
      metaDescription: 'Conoce CalcFree, una suite gratuita de calculadoras online para finanzas, salud y matem\u00e1ticas.',
      title: 'Sobre CalcFree',
      intro: 'CalcFree es una plataforma gratuita y de acceso abierto que ofrece calculadoras online de alta calidad para finanzas, salud y matem\u00e1ticas cotidianas. Nuestra misi\u00f3n es hacer que las herramientas de c\u00e1lculo esenciales sean accesibles para todos, sin registro y sin costes ocultos.',
      missionTitle: 'Nuestra Misi\u00f3n',
      missionText: 'Creemos que todos merecen acceso a herramientas de c\u00e1lculo precisas y fiables. Nuestras calculadoras est\u00e1n dise\u00f1adas para ser intuitivas, r\u00e1pidas y confiables.',
      whatWeOfferTitle: 'Qu\u00e9 Ofrecemos',
      whatWeOfferText: 'CalcFree ofrece una colecci\u00f3n creciente de calculadoras en m\u00faltiples categor\u00edas:',
      features: [
        'Calculadoras financieras: inter\u00e9s compuesto, pr\u00e9stamos, conversiones de salario',
        'Calculadoras de salud: IMC (\u00cdndice de Masa Corporal)',
        'Herramientas matem\u00e1ticas: c\u00e1lculos de porcentaje con m\u00faltiples modos',
        'Soporte multi-idioma: disponible en ingl\u00e9s, portugu\u00e9s, espa\u00f1ol, alem\u00e1n y franc\u00e9s',
        'Dise\u00f1o adaptable para m\u00f3viles y cualquier dispositivo',
        'Modo oscuro para uso c\u00f3modo en cualquier condici\u00f3n de luz',
      ],
      privacyTitle: 'Privacidad Primero',
      privacyText: 'Todos los c\u00e1lculos se realizan completamente en tu navegador. Nunca recopilamos, almacenamos ni transmitimos tus datos personales ni tus entradas de c\u00e1lculo.',
      contactTitle: 'Cont\u00e1ctanos',
      contactText: '\u00bfTienes una pregunta, sugerencia o encontraste un error? Nos encantar\u00eda saber de ti.',
    },
    privacy: {
      metaTitle: 'Pol\u00edtica de Privacidad',
      metaDescription: 'Pol\u00edtica de privacidad de CalcFree. Conoce c\u00f3mo protegemos tus datos.',
      title: 'Pol\u00edtica de Privacidad',
      lastUpdated: '\u00daltima actualizaci\u00f3n: marzo de 2026',
      intro: 'Esta Pol\u00edtica de Privacidad describe c\u00f3mo CalcFree maneja la informaci\u00f3n cuando utilizas nuestro sitio web calcfree.org. Estamos comprometidos con la protecci\u00f3n de tu privacidad.',
      dataCollectionTitle: 'Informaci\u00f3n que No Recopilamos',
      dataCollectionText: 'CalcFree no recopila, almacena ni procesa ning\u00fan dato personal que introduzcas en nuestras calculadoras. No requerimos creaci\u00f3n de cuentas, direcciones de correo electr\u00f3nico ni ninguna otra informaci\u00f3n personal identificable.',
      clientSideTitle: 'Procesamiento en el Navegador',
      clientSideText: 'Todos los c\u00e1lculos en CalcFree se realizan completamente dentro de tu navegador web mediante JavaScript. Tus datos nunca salen de tu dispositivo.',
      cookiesTitle: 'Cookies y Almacenamiento Local',
      cookiesText: 'CalcFree utiliza almacenamiento m\u00ednimo del navegador:',
      cookiesList: [
        'Preferencia de tema (modo oscuro/claro): almacenada en localStorage para recordar tu preferencia entre visitas.',
        'Cookies de Google AdSense: nuestro socio publicitario Google puede establecer cookies para ofrecer anuncios relevantes.',
      ],
      adsenseTitle: 'Google AdSense y Publicidad',
      adsenseText: 'CalcFree muestra anuncios a trav\u00e9s de Google AdSense para mantener la disponibilidad gratuita de nuestras herramientas. Google puede usar cookies para ofrecer anuncios basados en tus visitas previas.',
      adsenseOptOut: 'Puedes desactivar la publicidad personalizada visitando',
      thirdPartyTitle: 'Servicios de Terceros',
      thirdPartyText: 'Adem\u00e1s de Google AdSense, CalcFree utiliza Cloudflare para la entrega de contenido y protecci\u00f3n DDoS.',
      childrenTitle: 'Privacidad de los Ni\u00f1os',
      childrenText: 'CalcFree no recopila a sabiendas informaci\u00f3n personal de ni\u00f1os menores de 13 a\u00f1os.',
      changesTitle: 'Cambios en Esta Pol\u00edtica',
      changesText: 'Podemos actualizar esta Pol\u00edtica de Privacidad peri\u00f3dicamente. Los cambios se publicar\u00e1n en esta p\u00e1gina.',
      contactTitle: 'Cont\u00e1ctanos',
      contactText: 'Si tienes preguntas sobre esta Pol\u00edtica de Privacidad, cont\u00e1ctanos en:',
    },
    terms: {
      metaTitle: 'T\u00e9rminos de Uso',
      metaDescription: 'T\u00e9rminos de uso de CalcFree. Condiciones para el uso de nuestras calculadoras gratuitas.',
      title: 'T\u00e9rminos de Uso',
      lastUpdated: '\u00daltima actualizaci\u00f3n: marzo de 2026',
      intro: 'Al acceder y utilizar CalcFree (calcfree.org), aceptas los siguientes t\u00e9rminos y condiciones.',
      useTitle: 'Uso Aceptable',
      useText: 'CalcFree proporciona calculadoras online gratuitas para uso personal, educativo y profesional. Puedes utilizar nuestras herramientas para cualquier prop\u00f3sito l\u00edcito.',
      accuracyTitle: 'Precisi\u00f3n de los C\u00e1lculos',
      accuracyText: 'Aunque nos esforzamos por garantizar que todas nuestras calculadoras proporcionen resultados precisos, CalcFree se ofrece \u00fanicamente con fines informativos y educativos. Los resultados no deben considerarse como asesoramiento financiero, m\u00e9dico o legal profesional.',
      disclaimerTitle: 'Exenci\u00f3n de Responsabilidad',
      disclaimerText: 'CalcFree se proporciona "tal cual" sin garant\u00edas de ning\u00fan tipo, expresas o impl\u00edcitas.',
      ipTitle: 'Propiedad Intelectual',
      ipText: 'Todo el contenido de CalcFree es propiedad de CalcFree y est\u00e1 protegido por leyes de derechos de autor.',
      limitationTitle: 'Limitaci\u00f3n de Responsabilidad',
      limitationText: 'CalcFree y sus operadores no ser\u00e1n responsables de ning\u00fan da\u00f1o directo, indirecto, incidental o consecuente derivado del uso de nuestros servicios.',
      changesTitle: 'Cambios en Estos T\u00e9rminos',
      changesText: 'Nos reservamos el derecho de modificar estos T\u00e9rminos de Uso en cualquier momento.',
      contactTitle: 'Cont\u00e1ctanos',
      contactText: 'Si tienes preguntas sobre estos T\u00e9rminos de Uso, cont\u00e1ctanos en:',
    },
  },
seoContent: {
    'compound-interest': {
      heading: 'Comprender el Inter\u00e9s Compuesto',
      paragraphs: [
        'El inter\u00e9s compuesto es uno de los conceptos m\u00e1s poderosos en las finanzas personales. A diferencia del inter\u00e9s simple, que se calcula \u00fanicamente sobre el capital inicial, el inter\u00e9s compuesto se calcula sobre el capital m\u00e1s los intereses acumulados de per\u00edodos anteriores. Este efecto de "bola de nieve" hace que tu dinero crezca de manera exponencial con el tiempo, convirti\u00e9ndose en la piedra angular de la inversi\u00f3n a largo plazo y la creaci\u00f3n de patrimonio.',
        'La f\u00f3rmula del inter\u00e9s compuesto utilizada por esta calculadora es: VF = P(1 + r/n)^(nt) + PMT[((1 + r/n)^(nt) - 1) / (r/n)], donde P es el capital, r es la tasa de inter\u00e9s anual, n es el n\u00famero de per\u00edodos de capitalizaci\u00f3n por a\u00f1o, t es el n\u00famero de a\u00f1os y PMT es la contribuci\u00f3n regular. Nuestra calculadora usa capitalizaci\u00f3n mensual (n=12) para las proyecciones m\u00e1s realistas.',
        'La clave para maximizar el inter\u00e9s compuesto es el tiempo. Incluso cantidades peque\u00f1as invertidas de forma constante durante largos per\u00edodos pueden convertirse en sumas sustanciales. Por eso los asesores financieros enfatizan la importancia de empezar a ahorrar e invertir lo antes posible. Una persona de 25 a\u00f1os que invierte 200 \u20ac al mes al 7% anual tendr\u00e1 significativamente m\u00e1s al jubilarse que alguien que empieza a los 35.',
        'Se dice que Albert Einstein llam\u00f3 al inter\u00e9s compuesto la "octava maravilla del mundo". El inter\u00e9s compuesto recompensa la paciencia y la constancia, siendo la base de la mayor\u00eda de las estrategias de planificaci\u00f3n para la jubilaci\u00f3n, ahorro para la educaci\u00f3n e inversi\u00f3n a largo plazo.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Planificaci\u00f3n de la jubilaci\u00f3n: proyecta c\u00f3mo crecer\u00e1n tus aportaciones a un plan de pensiones durante d\u00e9cadas',
        'Metas de ahorro: calcula cu\u00e1nto tiempo tardar\u00e1s en ahorrar para la entrada de una vivienda, un coche o unas vacaciones',
        'Comparaci\u00f3n de inversiones: compara diferentes tasas de inter\u00e9s o importes de aportaci\u00f3n para encontrar la mejor estrategia',
        'Pr\u00e9stamos estudiantiles: entiende c\u00f3mo se acumulan los intereses en pr\u00e9stamos con per\u00edodo de carencia',
        'Fondo de emergencia: estima cu\u00e1nto tardar\u00e1 tu fondo de ahorro en alcanzar el objetivo deseado',
      ],
      tipsTitle: 'Consejos para Maximizar el Inter\u00e9s Compuesto',
      tips: [
        'Empieza pronto: cuanto m\u00e1s tiempo tenga tu dinero para capitalizarse, mayores ser\u00e1n tus rendimientos',
        'Aporta regularmente: las contribuciones mensuales constantes amplifican el efecto del inter\u00e9s compuesto',
        'Reinvierte dividendos e intereses: dejar que los rendimientos se capitalicen acelera el crecimiento',
        'Minimiza comisiones: las comisiones altas pueden reducir significativamente tus rendimientos compuestos con el tiempo',
        'Ten paciencia: el inter\u00e9s compuesto funciona mejor a largo plazo; evita retirar fondos antes de tiempo',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfQu\u00e9 es el inter\u00e9s compuesto?', a: 'El inter\u00e9s compuesto es el inter\u00e9s calculado tanto sobre el capital inicial como sobre los intereses acumulados de per\u00edodos anteriores. Esto hace que tu dinero crezca m\u00e1s r\u00e1pido con el tiempo en comparaci\u00f3n con el inter\u00e9s simple, donde solo se calcula sobre el monto original.' },
        { q: '\u00bfEn qu\u00e9 se diferencia del inter\u00e9s simple?', a: 'El inter\u00e9s simple se calcula solo sobre el capital original. Por ejemplo, 1.000 \u20ac al 5% de inter\u00e9s simple generan 50 \u20ac al a\u00f1o siempre. Con inter\u00e9s compuesto, los 50 \u20ac ganados en el primer a\u00f1o se suman al capital, as\u00ed que en el segundo a\u00f1o ganas intereses sobre 1.050 \u20ac.' },
        { q: '\u00bfCon qu\u00e9 frecuencia se calcula el inter\u00e9s compuesto?', a: 'El inter\u00e9s compuesto puede calcularse con diferentes frecuencias: diaria, mensual, trimestral o anual. Cuanto m\u00e1s frecuente sea la capitalizaci\u00f3n, m\u00e1s r\u00e1pido crece tu inversi\u00f3n. Esta calculadora utiliza capitalizaci\u00f3n mensual, la frecuencia m\u00e1s com\u00fan para cuentas de ahorro e inversiones.' },
        { q: '\u00bfQu\u00e9 es la regla del 72?', a: 'La regla del 72 es una forma r\u00e1pida de estimar cu\u00e1nto tiempo tarda tu dinero en duplicarse. Divide 72 entre la tasa de inter\u00e9s anual para obtener los a\u00f1os aproximados. Por ejemplo, al 8% de inter\u00e9s, tu dinero se duplica en unos 9 a\u00f1os (72 / 8 = 9).' },
        { q: '\u00bfEsta calculadora tiene en cuenta impuestos e inflaci\u00f3n?', a: 'Esta calculadora muestra el crecimiento nominal de tu inversi\u00f3n antes de impuestos e inflaci\u00f3n. En la pr\u00e1ctica, tus rendimientos reales ser\u00e1n menores tras considerar el impuesto sobre las ganancias y la erosi\u00f3n del poder adquisitivo por la inflaci\u00f3n.' },
      ],
    },
    'loan': {
      heading: 'C\u00f3mo Funcionan los Pr\u00e9stamos y la Amortizaci\u00f3n',
      paragraphs: [
        'Una calculadora de pr\u00e9stamos es una herramienta esencial para cualquiera que est\u00e9 considerando pedir dinero prestado, ya sea para una vivienda, un coche, gastos personales o necesidades empresariales. Comprender tus obligaciones de pago mensual antes de asumir una deuda te ayuda a tomar decisiones financieras informadas y a presupuestar de manera efectiva.',
        'La f\u00f3rmula de amortizaci\u00f3n divide cada cuota mensual en dos partes: capital (la cantidad que reduce tu saldo pendiente) e intereses (el coste del pr\u00e9stamo). En los primeros a\u00f1os, una proporci\u00f3n mayor de cada pago se destina a intereses. A medida que el pr\u00e9stamo madura, m\u00e1s de cada cuota se destina a reducir el capital.',
        'Las tasas de inter\u00e9s tienen un efecto dram\u00e1tico en el coste total de un pr\u00e9stamo. Por ejemplo, en un pr\u00e9stamo hipotecario de 200.000 \u20ac a 25 a\u00f1os, la diferencia entre un 3% y un 4% de inter\u00e9s supone m\u00e1s de 30.000 \u20ac en intereses totales pagados. Incluso una fracci\u00f3n de punto porcentual importa cuando se piden grandes cantidades a largo plazo.',
        'Al comparar opciones de pr\u00e9stamo, mira siempre m\u00e1s all\u00e1 de la cuota mensual. Un plazo m\u00e1s largo significa cuotas mensuales m\u00e1s bajas pero un coste total de intereses significativamente mayor. Usa esta calculadora para comparar diferentes escenarios: ajusta el plazo, la tasa y el importe para ver c\u00f3mo cada variable afecta al coste total.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Planificaci\u00f3n hipotecaria: estima las cuotas antes de solicitar un pr\u00e9stamo hipotecario',
        'Pr\u00e9stamos para autom\u00f3vil: compara opciones de financiaci\u00f3n de diferentes entidades',
        'Pr\u00e9stamos personales: comprende el coste real de pedir prestado para compras importantes',
        'Decisiones de refinanciaci\u00f3n: compara las condiciones actuales con nuevas ofertas',
        'Consolidaci\u00f3n de deudas: calcula las cuotas al unificar varias deudas en un solo pr\u00e9stamo',
      ],
      tipsTitle: 'Consejos para Gestionar Pr\u00e9stamos',
      tips: [
        'Haz pagos extra cuando sea posible: incluso peque\u00f1as aportaciones adicionales al capital pueden ahorrarte miles en intereses',
        'Elige el plazo m\u00e1s corto que puedas permitirte: esto minimiza los intereses totales manteniendo cuotas asumibles',
        'Compara ofertas de varias entidades: las tasas y condiciones pueden variar significativamente entre bancos',
        'Atenci\u00f3n a las comisiones por amortizaci\u00f3n anticipada: algunos pr\u00e9stamos cobran penalizaciones por pagar antes de tiempo',
        'Considera pagos quincenales: esto supone un pago extra al a\u00f1o, reduciendo el plazo del pr\u00e9stamo',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo se calcula la cuota mensual de un pr\u00e9stamo?', a: 'La cuota mensual se calcula con la f\u00f3rmula de amortizaci\u00f3n: M = P[r(1+r)^n] / [(1+r)^n - 1], donde P es el importe del pr\u00e9stamo, r es la tasa de inter\u00e9s mensual (tasa anual / 12) y n es el n\u00famero total de cuotas. Esta f\u00f3rmula asegura pagos mensuales iguales que cubren capital e intereses.' },
        { q: '\u00bfQu\u00e9 es una tabla de amortizaci\u00f3n?', a: 'Una tabla de amortizaci\u00f3n es un desglose detallado de cada cuota mensual dividida en capital e intereses. Tambi\u00e9n muestra el saldo pendiente tras cada pago. Las primeras cuotas consisten mayormente en intereses, mientras que las \u00faltimas consisten mayormente en capital.' },
        { q: '\u00bfC\u00f3mo afecta la tasa de inter\u00e9s al coste total?', a: 'Diferencias peque\u00f1as en las tasas de inter\u00e9s pueden impactar significativamente el coste total. En un pr\u00e9stamo de 200.000 \u20ac a 25 a\u00f1os, la diferencia entre el 3% y el 4% supone unos 30.000 \u20ac adicionales en intereses. Compara siempre las tasas antes de comprometerte.' },
        { q: '\u00bfDebo elegir un plazo corto o largo?', a: 'Plazos m\u00e1s cortos tienen cuotas mensuales m\u00e1s altas pero menores costes totales de intereses. Un pr\u00e9stamo a 15 a\u00f1os tiene cuotas m\u00e1s altas que uno a 25 a\u00f1os, pero pagar\u00e1s mucho menos en intereses. Elige un plazo que equilibre cuotas asequibles con la minimizaci\u00f3n de intereses totales.' },
      ],
    },
    'percentage': {
      heading: 'Comprender los Porcentajes',
      paragraphs: [
        'Los porcentajes son uno de los conceptos matem\u00e1ticos m\u00e1s utilizados en la vida cotidiana. Desde calcular impuestos y descuentos hasta entender estad\u00edsticas, rendimientos de inversiones y notas escolares, los porcentajes proporcionan una forma estandarizada de expresar proporciones y cambios. La palabra "porcentaje" literalmente significa "por cada cien", representando una fracci\u00f3n de 100.',
        'Esta calculadora de porcentajes ofrece tres modos esenciales: encontrar un porcentaje de un n\u00famero (por ejemplo, "\u00bfCu\u00e1nto es el 25% de 200?"), determinar qu\u00e9 porcentaje es un n\u00famero de otro (por ejemplo, "\u00bf50 es qu\u00e9 porcentaje de 200?") y calcular el cambio porcentual entre dos valores (por ejemplo, "\u00bfCu\u00e1l es el cambio porcentual de 80 a 100?").',
        'Comprender el cambio porcentual es especialmente importante en finanzas y negocios. Al analizar rendimientos de inversiones, crecimiento de ventas, cambios de precios o indicadores econ\u00f3micos, el cambio porcentual proporciona una forma normalizada de comparar valores independientemente de su tama\u00f1o absoluto.',
        'Los porcentajes tambi\u00e9n juegan un papel crucial en la interpretaci\u00f3n de datos y la alfabetizaci\u00f3n medi\u00e1tica. Los informes de noticias citan frecuentemente porcentajes al hablar de tendencias econ\u00f3micas, resultados de encuestas y hallazgos cient\u00edficos. Sentirte c\u00f3modo con los c\u00e1lculos de porcentajes te ayuda a evaluar afirmaciones cr\u00edticamente.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Compras: calcula precios de oferta, descuentos y cu\u00e1nto ahorras',
        'Propinas: calcula r\u00e1pidamente propinas en restaurantes con diferentes porcentajes',
        'Finanzas: determina rendimientos de inversiones, tasas de inter\u00e9s y distribuci\u00f3n de cartera',
        'Estudios y trabajo: calcula notas, m\u00e9tricas de rendimiento y estad\u00edsticas',
        'Cocina: escala recetas aumentando o reduciendo en un porcentaje dado',
      ],
      tipsTitle: 'Trucos R\u00e1pidos con Porcentajes',
      tips: [
        'Para encontrar el 10% de cualquier n\u00famero, simplemente mueve el punto decimal un lugar a la izquierda',
        'Para encontrar el 5%, calcula el 10% y divide entre 2',
        'Para encontrar el 1%, mueve el punto decimal dos lugares a la izquierda',
        'Para el cambio porcentual, recuerda: (Nuevo - Antiguo) / |Antiguo| x 100',
        'Un aumento del 50% seguido de una disminuci\u00f3n del 50% NO vuelve al valor original; resulta en el 75% del original',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo calculo un porcentaje de un n\u00famero?', a: 'Multiplica el n\u00famero por el porcentaje y divide entre 100. Por ejemplo, el 25% de 200 es (25 x 200) / 100 = 50. Tambi\u00e9n puedes convertir el porcentaje a decimal (25% = 0,25) y multiplicar: 0,25 x 200 = 50.' },
        { q: '\u00bfC\u00f3mo determino qu\u00e9 porcentaje es un n\u00famero de otro?', a: 'Divide la parte entre el total y multiplica por 100. Por ejemplo, para saber qu\u00e9 porcentaje es 50 de 200: (50 / 200) x 100 = 25%. Esto te indica que 50 es el 25% de 200.' },
        { q: '\u00bfC\u00f3mo calculo el cambio porcentual?', a: 'Resta el valor antiguo del nuevo, divide entre el valor absoluto del antiguo y multiplica por 100. Por ejemplo, de 80 a 100: (100 - 80) / 80 x 100 = 25% de aumento. Un resultado negativo indica una disminuci\u00f3n.' },
        { q: '\u00bfCu\u00e1l es la diferencia entre puntos porcentuales y porcentaje?', a: 'Un punto porcentual es una diferencia absoluta entre dos porcentajes. Si una tasa de inter\u00e9s pasa del 5% al 7%, es un aumento de 2 puntos porcentuales, pero un aumento relativo del 40%. Esta distinci\u00f3n es importante en finanzas y estad\u00edstica.' },
      ],
    },
    'salary': {
      heading: 'Comprender las Conversiones Salariales',
      paragraphs: [
        'Ya sea que est\u00e9s evaluando una oferta de trabajo, negociando un aumento o comparando puestos con diferentes estructuras de pago, poder convertir entre frecuencias salariales es esencial. Esta calculadora convierte instant\u00e1neamente entre salario por hora, diario, semanal, quincenal, mensual y anual, d\u00e1ndote una imagen completa de tu potencial de ingresos.',
        'La conversi\u00f3n entre per\u00edodos de pago depende de supuestos clave: el n\u00famero de horas que trabajas por semana y el n\u00famero de semanas que trabajas al a\u00f1o. El supuesto est\u00e1ndar es 40 horas por semana y 52 semanas al a\u00f1o, lo que da 2.080 horas laborales anuales. Sin embargo, estos n\u00fameros var\u00edan seg\u00fan tu situaci\u00f3n espec\u00edfica.',
        'Comprender tu tarifa por hora es especialmente valioso al evaluar el verdadero coste de tu tiempo. Si ganas 30.000 \u20ac al a\u00f1o y trabajas 40 horas por semana durante 52 semanas, tu tarifa por hora es aproximadamente 14,42 \u20ac. Esta perspectiva te ayuda a tomar mejores decisiones sobre horas extra u oportunidades freelance.',
        'Al comparar ofertas de trabajo, es importante mirar m\u00e1s all\u00e1 del n\u00famero del salario. Dos empleos pueden ofrecer salarios anuales similares pero diferir significativamente en horas, beneficios, costes de desplazamiento y equilibrio entre vida personal y profesional.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Comparaci\u00f3n de ofertas: convierte diferentes estructuras de pago a una frecuencia com\u00fan para una comparaci\u00f3n justa',
        'Trabajo aut\u00f3nomo: determina tu tarifa por hora bas\u00e1ndote en tus ingresos anuales deseados',
        'Presupuesto: comprende tu ingreso mensual para la planificaci\u00f3n de gastos',
        'Horas extra: conoce tu tarifa por hora para verificar la precisi\u00f3n del pago de horas extra',
        'Evaluaci\u00f3n de trabajo parcial: compara salarios por hora de jornada parcial con equivalentes de jornada completa',
      ],
      tipsTitle: 'Consejos para la Negociaci\u00f3n Salarial',
      tips: [
        'Conoce siempre tu tarifa por hora, incluso si eres asalariado, para entender tus ganancias reales por hora de trabajo',
        'Al comparar ofertas, convierte todo a salario anual para una comparaci\u00f3n directa',
        'Recuerda que el pago quincenal (26 per\u00edodos de pago) es ligeramente diferente del pago bimensual (24 per\u00edodos)',
        'Considera el tiempo no remunerado al ajustar las semanas por a\u00f1o para conversiones precisas',
        'Incluye el valor de los beneficios (seguro m\u00e9dico, aportaciones a pensiones) al comparar la compensaci\u00f3n total',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo convierto un salario anual a tarifa por hora?', a: 'Divide tu salario anual entre el n\u00famero de semanas laborales al a\u00f1o (normalmente 52), luego divide entre las horas que trabajas por semana (normalmente 40). Por ejemplo, un salario de 30.000 \u20ac anuales equivale a aproximadamente 14,42 \u20ac por hora (30.000 / 52 / 40).' },
        { q: '\u00bfC\u00f3mo convierto una tarifa por hora a salario anual?', a: 'Multiplica tu tarifa por hora por las horas que trabajas por semana, luego multiplica por las semanas que trabajas al a\u00f1o. Por ejemplo, 15 \u20ac/hora x 40 horas x 52 semanas = 31.200 \u20ac al a\u00f1o.' },
        { q: '\u00bfQu\u00e9 es un salario quincenal?', a: 'Un salario quincenal es la cantidad que ganas cada dos semanas. Hay 26 per\u00edodos de pago quincenales en un a\u00f1o. Para convertir el salario anual a quincenal, divide entre 26. Esto es diferente del pago bimensual, que tiene 24 per\u00edodos al a\u00f1o.' },
        { q: '\u00bfCu\u00e1ntas horas laborales hay en un a\u00f1o?', a: 'Un a\u00f1o laboral est\u00e1ndar tiene 2.080 horas (40 horas por semana x 52 semanas). Sin embargo, esto no cuenta vacaciones, festivos ni bajas. Las horas laborales reales var\u00edan seg\u00fan el pa\u00eds y el empleador. En Espa\u00f1a, considerando festivos y vacaciones t\u00edpicas, el n\u00famero efectivo es cercano a 1.750-1.800 horas.' },
      ],
    },
    'bmi': {
      heading: 'Comprender el \u00cdndice de Masa Corporal (IMC)',
      paragraphs: [
        'El \u00cdndice de Masa Corporal (IMC) es una herramienta de cribado sencilla que estima la grasa corporal bas\u00e1ndose en el peso y la altura de una persona. Fue desarrollado por el matem\u00e1tico belga Adolphe Quetelet en la d\u00e9cada de 1830 y sigue siendo uno de los m\u00e9todos m\u00e1s utilizados para categorizar el estado ponderal en adultos. La f\u00f3rmula divide el peso en kilogramos entre la altura en metros al cuadrado (kg/m\u00b2).',
        'El IMC es utilizado por profesionales de la salud en todo el mundo como una herramienta r\u00e1pida de cribado para identificar posibles problemas de peso en adultos. La Organizaci\u00f3n Mundial de la Salud (OMS) define cuatro categor\u00edas principales: bajo peso (IMC inferior a 18,5), peso normal (18,5 a 24,9), sobrepeso (25 a 29,9) y obesidad (30 o m\u00e1s).',
        'Aunque el IMC es un punto de partida \u00fatil, tiene limitaciones importantes. No distingue entre masa muscular y masa grasa, lo que significa que deportistas y personas muy musculosas pueden tener un IMC alto a pesar de tener poca grasa corporal. Tampoco tiene en cuenta la distribuci\u00f3n de la grasa; la grasa abdominal conlleva m\u00e1s riesgo para la salud.',
        'A pesar de sus limitaciones, el IMC sigue siendo valioso como indicador de salud poblacional y herramienta de cribado personal. Para la mayor\u00eda de los adultos, el IMC proporciona una estimaci\u00f3n razonable del estado ponderal y los riesgos asociados. Para una imagen m\u00e1s completa, los profesionales sanitarios a menudo combinan el IMC con otras medidas.',
      ],
      useCasesTitle: 'Cu\u00e1ndo Usar Esta Calculadora',
      useCases: [
        'Cribado de salud general: obt\u00e9n una estimaci\u00f3n r\u00e1pida de tu categor\u00eda de peso',
        'Seguimiento fitness: monitoriza cambios en tu IMC como parte de un plan de salud',
        'Preparaci\u00f3n m\u00e9dica: conoce tu IMC antes de una cita m\u00e9dica o reconocimiento',
        'Investigaci\u00f3n: comprende los rangos de IMC para educaci\u00f3n sanitaria y programas de bienestar',
        'Establecimiento de metas: usa las categor\u00edas de IMC como referencia para objetivos de control de peso',
      ],
      tipsTitle: 'Consejos de Salud',
      tips: [
        'El IMC es una herramienta de cribado, no un diagn\u00f3stico; consulta siempre a un profesional de la salud',
        'Haz seguimiento de tu IMC a lo largo del tiempo en lugar de centrarte en una sola medici\u00f3n',
        'Combina el IMC con la medida de la cintura para una mejor imagen del riesgo para la salud',
        'Recuerda que el IMC no tiene en cuenta la masa muscular; los deportistas pueden tener un IMC m\u00e1s alto sin exceso de grasa',
        'C\u00e9ntrate en h\u00e1bitos saludables generales (nutrici\u00f3n, ejercicio, sue\u00f1o) en lugar de solo un n\u00famero en la b\u00e1scula',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfQu\u00e9 es el IMC y c\u00f3mo se calcula?', a: 'El IMC (\u00cdndice de Masa Corporal) es una medida de la grasa corporal basada en la altura y el peso. Se calcula dividiendo tu peso en kilogramos entre tu altura en metros al cuadrado (kg/m\u00b2). Por ejemplo, una persona de 1,75 m y 70 kg tiene un IMC de 22,9 (70 / 1,75\u00b2).' },
        { q: '\u00bfCu\u00e1les son las categor\u00edas del IMC?', a: 'Las categor\u00edas est\u00e1ndar del IMC definidas por la OMS son: Bajo peso (inferior a 18,5), Peso normal (18,5 a 24,9), Sobrepeso (25 a 29,9) y Obesidad (30 o m\u00e1s). Estos rangos se aplican a adultos de 20 a\u00f1os o m\u00e1s.' },
        { q: '\u00bfEs el IMC una medida precisa de la salud?', a: 'El IMC es una herramienta de cribado \u00fatil pero tiene limitaciones. No distingue entre m\u00fasculo y grasa, as\u00ed que los deportistas pueden tener un IMC alto estando sanos. Tampoco tiene en cuenta la edad, el sexo, la densidad \u00f3sea ni la distribuci\u00f3n de la grasa. Consulta a un profesional sanitario.' },
        { q: '\u00bfCu\u00e1l es un rango de IMC saludable?', a: 'Un IMC saludable generalmente est\u00e1 entre 18,5 y 24,9. Este rango se asocia con el menor riesgo de problemas de salud relacionados con el peso. Sin embargo, el IMC \u00f3ptimo puede variar seg\u00fan factores individuales como la edad, el sexo, la etnia y la masa muscular.' },
      ],
    },
    'mortgage': {
      heading: 'Comprender las Hipotecas',
      paragraphs: [
        'Una hipoteca es un pr\u00e9stamo a largo plazo destinado a la compra de una vivienda. Es probablemente el compromiso financiero m\u00e1s importante que la mayor\u00eda de las personas asumen en su vida. Comprender c\u00f3mo funcionan las cuotas hipotecarias, los tipos de inter\u00e9s y la amortizaci\u00f3n es fundamental para tomar decisiones inmobiliarias informadas.',
        'La cuota hipotecaria mensual se compone de dos elementos principales: el capital (que reduce el importe pendiente del pr\u00e9stamo) y los intereses (el coste que cobra el banco por prestarte el dinero). En los primeros a\u00f1os de la hipoteca, la mayor parte de cada cuota se destina a intereses. Con el tiempo, la proporci\u00f3n se invierte y m\u00e1s dinero se destina a reducir el capital.',
        'La entrada o enganche es un factor crucial en cualquier hipoteca. Una entrada mayor reduce el importe del pr\u00e9stamo, lo que significa cuotas mensuales m\u00e1s bajas y menos intereses pagados a lo largo del tiempo. Adem\u00e1s, muchos bancos ofrecen mejores tipos de inter\u00e9s cuando la entrada supera el 20% del valor de la vivienda.',
        'En Espa\u00f1a y Latinoam\u00e9rica, los tipos de inter\u00e9s pueden ser fijos, variables o mixtos. Un tipo fijo mantiene la misma cuota durante toda la vida del pr\u00e9stamo, proporcionando previsibilidad. Un tipo variable est\u00e1 vinculado a un \u00edndice de referencia como el Eur\u00edbor y puede subir o bajar. Usa esta calculadora para comparar diferentes escenarios.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Compra de primera vivienda: estima las cuotas mensuales antes de buscar casa',
        'Comparaci\u00f3n de ofertas: compara condiciones de diferentes bancos y entidades financieras',
        'Planificaci\u00f3n de la entrada: calcula cu\u00e1nto necesitas ahorrar para la entrada',
        'Refinanciaci\u00f3n: eval\u00faa si te conviene cambiar las condiciones de tu hipoteca actual',
        'Inversi\u00f3n inmobiliaria: analiza la rentabilidad de comprar un inmueble para alquilar',
      ],
      tipsTitle: 'Consejos para tu Hipoteca',
      tips: [
        'Ahorra al menos un 20% para la entrada: as\u00ed evitar\u00e1s seguros adicionales y obtendr\u00e1s mejores condiciones',
        'Compara ofertas de al menos tres entidades bancarias antes de decidir',
        'Ten en cuenta los gastos adicionales: impuestos, notar\u00eda, registro y gestor\u00eda pueden sumar un 10-15% extra',
        'Considera hacer amortizaciones anticipadas cuando sea posible para reducir el plazo o la cuota',
        'No destines m\u00e1s del 30-35% de tus ingresos mensuales netos a la cuota hipotecaria',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfQu\u00e9 es una hipoteca?', a: 'Una hipoteca es un pr\u00e9stamo a largo plazo garantizado por un bien inmueble. El banco presta el dinero necesario y el comprador se compromete a devolverlo en cuotas mensuales durante un plazo determinado, generalmente entre 15 y 30 a\u00f1os.' },
        { q: '\u00bfCu\u00e1nta entrada necesito para comprar una vivienda?', a: 'Los bancos suelen financiar hasta el 80% del valor de tasaci\u00f3n, por lo que necesitar\u00e1s al menos un 20% de entrada. Adem\u00e1s, deber\u00e1s contar con un 10-15% adicional para gastos de compraventa (impuestos, notar\u00eda, registro y gestor\u00eda).' },
        { q: '\u00bfQu\u00e9 diferencia hay entre tipo fijo y variable?', a: 'Con un tipo fijo, la cuota mensual se mantiene igual durante toda la vida del pr\u00e9stamo. Con un tipo variable, la cuota se revisa peri\u00f3dicamente seg\u00fan un \u00edndice de referencia como el Eur\u00edbor, pudiendo subir o bajar. El tipo mixto combina ambos durante diferentes per\u00edodos.' },
        { q: '\u00bfMerece la pena amortizar anticipadamente?', a: 'La amortizaci\u00f3n anticipada puede ahorrarte miles de euros en intereses. Puedes optar por reducir el plazo o reducir la cuota. Reducir el plazo suele generar mayor ahorro en intereses. Verifica que tu hipoteca no tenga comisiones por amortizaci\u00f3n anticipada.' },
      ],
    },
    'age-calculator': {
      heading: 'Comprender el C\u00e1lculo de la Edad',
      paragraphs: [
        'Una calculadora de edad es una herramienta sencilla pero sorprendentemente \u00fatil que calcula tu edad exacta a partir de tu fecha de nacimiento. Mientras que conocer tu edad en a\u00f1os es directo, entender tu edad desglosada en meses, semanas y d\u00edas proporciona una perspectiva m\u00e1s granular del tiempo.',
        'El c\u00e1lculo implica m\u00e1s complejidad de lo que podr\u00edas esperar. Los meses tienen diferente n\u00famero de d\u00edas y los a\u00f1os bisiestos a\u00f1aden un d\u00eda extra cada cuatro a\u00f1os. Nuestra calculadora maneja todos estos casos especiales con precisi\u00f3n.',
        'M\u00e1s all\u00e1 de la simple curiosidad, conocer tu edad exacta tiene aplicaciones pr\u00e1cticas. Las compa\u00f1\u00edas de seguros, agencias gubernamentales y proveedores de salud a menudo necesitan c\u00e1lculos precisos de edad.',
        'Esta calculadora tambi\u00e9n muestra cu\u00e1ntos d\u00edas faltan para tu pr\u00f3ximo cumplea\u00f1os, convirti\u00e9ndola en una herramienta \u00fatil para planificar celebraciones.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Verificaci\u00f3n legal: determinar la edad exacta para elegibilidad legal',
        'Registros m\u00e9dicos: calcular la edad precisa para ex\u00e1menes de salud',
        'Planificaci\u00f3n de cumplea\u00f1os: saber exactamente cu\u00e1ntos d\u00edas faltan',
        'Seguimiento de hitos: celebrar hitos \u00fanicos como tu d\u00eda 10,000',
        'Verificaci\u00f3n de edad: confirmar requisitos de edad para programas',
      ],
      tipsTitle: 'Datos Interesantes sobre la Edad',
      tips: [
        'Una persona nacida el 29 de febrero solo tiene su cumplea\u00f1os real una vez cada 4 a\u00f1os',
        'A los 30 a\u00f1os, has vivido aproximadamente 10,950 d\u00edas',
        'El coraz\u00f3n humano promedio late unos 2,500 millones de veces en 70 a\u00f1os',
        'Tu edad exacta en meses es \u00fatil para hitos pedi\u00e1tricos de salud',
        'Algunas culturas calculan la edad de forma diferente',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo se calcula la edad exactamente?', a: 'La edad se calcula encontrando la diferencia entre la fecha actual y tu fecha de nacimiento. La calculadora tiene en cuenta la longitud variable de los meses y los a\u00f1os bisiestos.' },
        { q: '\u00bfEsta calculadora tiene en cuenta los a\u00f1os bisiestos?', a: 'S\u00ed, la calculadora tiene en cuenta completamente los a\u00f1os bisiestos que ocurren cada 4 a\u00f1os.' },
        { q: '\u00bfQu\u00e9 tan precisa es esta calculadora?', a: 'La calculadora es precisa al d\u00eda. Utiliza aritm\u00e9tica de fechas est\u00e1ndar para calcular la diferencia exacta.' },
      ],
    },
    'date-difference': {
      heading: 'Calcular la Diferencia entre Fechas',
      paragraphs: [
        'Una calculadora de diferencia de fechas determina la duraci\u00f3n exacta entre dos fechas, expresada en d\u00edas, semanas, meses y a\u00f1os. Esta herramienta es esencial para la gesti\u00f3n de proyectos, plazos legales y planificaci\u00f3n de eventos.',
        'Calcular diferencias de fechas es m\u00e1s complejo que una simple resta debido a la estructura irregular del calendario. Los meses var\u00edan de 28 a 31 d\u00edas y los a\u00f1os bisiestos a\u00f1aden un d\u00eda extra.',
        'En los negocios, los c\u00e1lculos de fechas son cr\u00edticos para la gesti\u00f3n de contratos, plazos de pago y cronogramas de proyectos.',
        'Esta herramienta proporciona la diferencia en m\u00faltiples formatos: d\u00edas totales, semanas totales, meses totales y un desglose combinado de a\u00f1os-meses-d\u00edas.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Gesti\u00f3n de proyectos: calcular la duraci\u00f3n de un proyecto',
        'Plazos legales: determinar el n\u00famero exacto de d\u00edas para prescripciones',
        'Seguimiento del embarazo: calcular semanas de embarazo',
        'Planificaci\u00f3n de viajes: saber cu\u00e1ntos d\u00edas durar\u00e1 tu viaje',
        'Gesti\u00f3n de contratos: calcular la duraci\u00f3n de acuerdos',
      ],
      tipsTitle: 'Consejos para C\u00e1lculos de Fechas',
      tips: [
        'Recuerda que la fecha final normalmente no se incluye en el c\u00e1lculo',
        'Para d\u00edas h\u00e1biles, resta los fines de semana y festivos del total',
        'Un "mes" puede significar de 28 a 31 d\u00edas seg\u00fan los meses involucrados',
        'Los a\u00f1os bisiestos ocurren en a\u00f1os divisibles por 4',
        'Para eventos recurrentes, conocer el conteo exacto de d\u00edas ayuda en la planificaci\u00f3n',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo se calculan los meses en una diferencia de fechas?', a: 'Los meses se calculan basados en meses calendario, no en un per\u00edodo fijo de 30 d\u00edas.' },
        { q: '\u00bfIncluye o excluye la fecha final?', a: 'Esta calculadora cuenta los d\u00edas entre las fechas de inicio y fin, sin incluir la fecha final.' },
        { q: '\u00bfC\u00f3mo maneja los a\u00f1os bisiestos?', a: 'La calculadora tiene en cuenta correctamente los a\u00f1os bisiestos.' },
      ],
    },
    'tip-calculator': {
      heading: 'Comprender las Propinas',
      paragraphs: [
        'La propina es una pr\u00e1ctica habitual en muchos pa\u00edses, particularmente en la industria de restaurantes y servicios. Una calculadora de propinas simplifica el proceso de determinar la gratificaci\u00f3n adecuada basada en el monto de la cuenta y el porcentaje deseado.',
        'Las costumbres de propina var\u00edan significativamente en todo el mundo. En los Estados Unidos, una propina del 15-20% es est\u00e1ndar. En muchos pa\u00edses europeos, el servicio ya est\u00e1 incluido en la cuenta. En Jap\u00f3n, dar propina se considera de mala educaci\u00f3n.',
        'Los porcentajes est\u00e1ndar de propina en EE.UU. son: 15% por servicio adecuado, 18% por buen servicio y 20% o m\u00e1s por servicio excelente.',
        'Al dividir la cuenta, esta calculadora divide equitativamente tanto la propina como el total entre el n\u00famero de personas.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Cenas en restaurantes: calcular r\u00e1pidamente la propina',
        'Comidas en grupo: dividir la cuenta equitativamente',
        'Pedidos a domicilio: determinar una propina apropiada',
        'Proveedores de servicios: calcular propinas para peluqueros o taxistas',
        'Viajes: calcular la propina correcta en pa\u00edses con diferentes costumbres',
      ],
      tipsTitle: 'Consejos de Etiqueta',
      tips: [
        'En EE.UU., 18-20% es lo est\u00e1ndar para buen servicio en restaurantes',
        'Siempre calcula la propina sobre el monto antes de impuestos',
        'Para grupos grandes (6+), muchos restaurantes a\u00f1aden una propina autom\u00e1tica',
        'Si el servicio fue deficiente, habla con el gerente en lugar de no dejar propina',
        'Al pagar con tarjeta, aseg\u00farate de agregar la propina antes de firmar',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfDebo dar propina sobre el monto antes o despu\u00e9s de impuestos?', a: 'Los expertos recomiendan dar propina sobre el monto antes de impuestos.' },
        { q: '\u00bfCu\u00e1nto debo dar de propina por entregas a domicilio?', a: 'Para entregas de comida, se recomienda una propina del 15-20% o al menos 3-5 d\u00f3lares.' },
        { q: '\u00bfEst\u00e1 bien no dar propina?', a: 'En pa\u00edses donde la propina es costumbre, no darla se considera de mala educaci\u00f3n.' },
      ],
    },
    'discount-calculator': {
      heading: 'Comprender los Descuentos y Precios de Oferta',
      paragraphs: [
        'Una calculadora de descuento es una herramienta pr\u00e1ctica que te ayuda a determinar el precio final de un art\u00edculo despu\u00e9s de aplicar un descuento porcentual. Te muestra tanto el ahorro como el precio que realmente pagas.',
        'Los descuentos son una de las estrategias de precios m\u00e1s comunes en el comercio minorista. Las tiendas utilizan ventas con porcentaje de descuento y liquidaciones para atraer clientes.',
        'Al evaluar descuentos, es importante considerar el precio original cuidadosamente. Algunos minoristas inflan el precio original antes de aplicar un descuento, haciendo que la oferta parezca mejor de lo que es.',
        'Acumular descuentos puede generar ahorros significativos. Un 20% de descuento m\u00e1s un 10% adicional no equivale al 30% de descuento.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Compras: calcular el precio final durante ventas y promociones',
        'Comparaci\u00f3n de precios: comparar precios con descuento entre tiendas',
        'Presupuesto: determinar si un precio de oferta se ajusta a tu presupuesto',
        'Precios comerciales: calcular descuentos por volumen o mayorista',
        'Cupones: calcular el ahorro de cupones de porcentaje de descuento',
      ],
      tipsTitle: 'Consejos de Compra Inteligente',
      tips: [
        'Siempre compara el precio de oferta con el precio regular en otros minoristas',
        'Un 50% de descuento significa que pagas la mitad; un 75% significa que pagas un cuarto',
        'Cuidado con las promociones "hasta X% de descuento"',
        'Calcula el costo por unidad o por uso para determinar si realmente vale la pena',
        'Establece un presupuesto antes de comprar en ofertas',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo calculo un descuento porcentual?', a: 'Multiplica el precio original por el porcentaje de descuento y divide entre 100 para obtener el monto del descuento. R\u00e9stalo del precio original.' },
        { q: '\u00bfC\u00f3mo funcionan los descuentos acumulados?', a: 'El segundo descuento se aplica al precio ya reducido, no al original. Por ejemplo, 20% m\u00e1s 10% sobre 100\u20ac da 72\u20ac, no 70\u20ac.' },
        { q: '\u00bfUn descuento mayor siempre es mejor oferta?', a: 'No necesariamente. Siempre compara el precio final con productos similares de diferentes marcas.' },
      ],
    },
    'unit-converter': {
      heading: 'Comprender las Conversiones de Unidades',
      paragraphs: [
        'La conversi\u00f3n de unidades es una habilidad fundamental utilizada en ciencia, ingenier\u00eda, cocina, viajes y la vida diaria. Nuestro conversor soporta tres categor\u00edas principales: longitud, peso y temperatura.',
        'El sistema m\u00e9trico, utilizado por la gran mayor\u00eda de pa\u00edses, se basa en potencias de 10, lo que hace las conversiones sencillas. El sistema imperial utiliza relaciones menos intuitivas.',
        'La conversi\u00f3n de temperatura es \u00fanica porque las escalas no comparten un punto cero com\u00fan. La escala Celsius establece 0 en el punto de congelaci\u00f3n del agua y 100 en el punto de ebullici\u00f3n.',
        'La conversi\u00f3n precisa de unidades es cr\u00edtica en campos como la ciencia, la medicina y la ingenier\u00eda donde los errores pueden tener consecuencias graves.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Cocina: convertir medidas de recetas entre sistemas m\u00e9trico e imperial',
        'Viajes: entender distancias, pesos y temperaturas en pa\u00edses extranjeros',
        'Ciencia e ingenier\u00eda: convertir entre sistemas de medici\u00f3n',
        'Compras: comparar tama\u00f1os y pesos de productos internacionales',
        'Salud y fitness: convertir peso corporal y medidas entre sistemas',
      ],
      tipsTitle: 'Consejos R\u00e1pidos de Conversi\u00f3n',
      tips: [
        '1 pulgada equivale exactamente a 2.54 cm; 1 pie equivale a 30.48 cm',
        '1 kg equivale a aproximadamente 2.2 libras',
        'Para convertir Celsius a Fahrenheit aproximadamente, duplica el valor y suma 30',
        '1 milla equivale a aproximadamente 1.6 km',
        '1 onza equivale a aproximadamente 28.35 gramos',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo convierto Celsius a Fahrenheit?', a: 'Multiplica la temperatura en Celsius por 9/5 y suma 32. Por ejemplo, 25\u00b0C = (25 \u00d7 1.8) + 32 = 77\u00b0F.' },
        { q: '\u00bfCu\u00e1l es la diferencia entre m\u00e9trico e imperial?', a: 'El sistema m\u00e9trico se basa en potencias de 10 con unidades como metros y gramos. El sistema imperial usa pies, libras y galones.' },
        { q: '\u00bfQu\u00e9 tan precisas son estas conversiones?', a: 'Nuestras conversiones usan factores de conversi\u00f3n est\u00e1ndar y son precisas a al menos 4 decimales.' },
      ],
    },
    'fuel-cost': {
      heading: 'Comprender los C\u00e1lculos de Coste de Combustible',
      paragraphs: [
        'Una calculadora de coste de combustible te ayuda a estimar el gasto total en combustible para cualquier viaje basado en tres factores clave: la distancia, la eficiencia de tu veh\u00edculo y el precio del combustible.',
        'La eficiencia de combustible se mide de forma diferente en el mundo. En Europa se expresa en litros por 100 kil\u00f3metros (L/100km), donde n\u00fameros m\u00e1s bajos son mejores.',
        'El coste del combustible puede variar significativamente seg\u00fan la ubicaci\u00f3n, el tipo de combustible y las condiciones del mercado.',
        'M\u00e1s all\u00e1 de la planificaci\u00f3n de viajes, comprender los costes de combustible es importante para decisiones financieras como elegir entre veh\u00edculos.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Presupuesto de viaje: estimar el coste de combustible antes de un viaje largo',
        'Costes de desplazamiento: calcular el gasto mensual en combustible',
        'Comparaci\u00f3n de veh\u00edculos: comparar costes de combustible entre diferentes veh\u00edculos',
        'Conductores de plataformas: estimar gastos de combustible',
        'Viajes de negocios: calcular costes de combustible reembolsables',
      ],
      tipsTitle: 'Consejos para Ahorrar Combustible',
      tips: [
        'Mantener la presi\u00f3n correcta de los neum\u00e1ticos puede reducir el consumo en un 3%',
        'Evita la conducci\u00f3n agresiva; la aceleraci\u00f3n brusca aumenta el consumo',
        'Elimina peso innecesario del veh\u00edculo',
        'Usa el control de crucero en autopista para mantener una velocidad constante',
        'Planifica tu ruta para evitar la congesti\u00f3n del tr\u00e1fico',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfC\u00f3mo encuentro la eficiencia de mi coche?', a: 'Consulta el manual del propietario o busca las especificaciones t\u00e9cnicas del fabricante.' },
        { q: '\u00bfPor qu\u00e9 mi consumo real difiere de las especificaciones?', a: 'Las especificaciones se miden en condiciones controladas. El consumo real var\u00eda seg\u00fan el estilo de conducci\u00f3n, el tr\u00e1fico y el terreno.' },
        { q: '\u00bfC\u00f3mo afecta la velocidad al consumo?', a: 'La mayor\u00eda de los veh\u00edculos alcanzan su eficiencia \u00f3ptima entre 80-110 km/h. Por encima de esas velocidades, el consumo aumenta significativamente.' },
      ],
    },
    'currency-converter': {
      heading: 'Comprender la Conversi\u00f3n de Monedas',
      paragraphs: [
        'Un conversor de monedas es una herramienta esencial para viajeros internacionales, compradores en l\u00ednea y profesionales. Esta calculadora utiliza tipos de cambio de referencia del Banco Central Europeo y de fuentes de mercado, actualizados peri\u00f3dicamente, para una referencia r\u00e1pida.',
        'Las tasas de cambio son determinadas por el mercado de divisas (forex), el mercado financiero m\u00e1s grande del mundo con m\u00e1s de 6 billones de d\u00f3lares en volumen diario.',
        'Al cambiar moneda, es importante entender que rara vez obtendr\u00e1s la tasa media del mercado. Los bancos y casas de cambio a\u00f1aden un margen del 1-5%.',
        'Las principales monedas del mundo incluyen el D\u00f3lar estadounidense (USD), el Euro (EUR), la Libra esterlina (GBP) y el Yen japon\u00e9s (JPY).',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Planificaci\u00f3n de viajes: estimar costes en tu moneda local',
        'Compras en l\u00ednea: convertir precios de tiendas internacionales',
        'Facturaci\u00f3n empresarial: convertir montos entre monedas',
        'An\u00e1lisis de inversiones: comparar rendimientos en diferentes mercados',
        'Remesas: estimar el monto recibido al enviar dinero al exterior',
      ],
      tipsTitle: 'Consejos sobre Cambio de Moneda',
      tips: [
        'Evita cambiar moneda en aeropuertos; sus tasas suelen ser 5-10% peores',
        'Usa tarjetas de cr\u00e9dito sin comisiones por transacciones extranjeras',
        'Monitorea las tasas de cambio antes de un viaje',
        'Cuidado con la conversi\u00f3n din\u00e1mica de moneda (DCC) en cajeros extranjeros',
        'Para transferencias grandes, los servicios en l\u00ednea suelen ofrecer mejores tasas',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfSon precisas las tasas de esta calculadora?', a: 'Las tasas son aproximadas y solo para referencia r\u00e1pida. Para transacciones reales, consulta la tasa actual con tu banco.' },
        { q: '\u00bfQu\u00e9 es la tasa media del mercado?', a: 'Es el punto medio entre los precios de compra y venta de dos monedas en el mercado global. Es la tasa m\u00e1s justa disponible.' },
        { q: '\u00bfPor qu\u00e9 obtengo una tasa diferente en el banco?', a: 'Los bancos a\u00f1aden un margen a la tasa media del mercado para obtener beneficios. Este margen puede ser del 1-5%.' },
      ],
    },
    'timezone-converter': {
      heading: 'Comprender las Zonas Horarias',
      paragraphs: [
        'Las zonas horarias son regiones de la tierra que observan la misma hora est\u00e1ndar. El mundo est\u00e1 dividido en 24 zonas horarias principales, cada una de aproximadamente 15 grados de longitud.',
        'El sistema moderno de zonas horarias se estableci\u00f3 a finales del siglo XIX para estandarizar la hora para los horarios de trenes.',
        'El horario de verano (DST) a\u00f1ade complejidad a las conversiones. La mayor\u00eda de Am\u00e9rica del Norte y Europa ajustan los relojes una hora hacia adelante en primavera y hacia atr\u00e1s en oto\u00f1o.',
        'Este conversor utiliza la base de datos de zonas horarias IANA a trav\u00e9s de la API Intl del navegador para manejar las transiciones con precisi\u00f3n.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Trabajo remoto: programar reuniones con colegas en todo el mundo',
        'Viajes: planificar tu horario al visitar otra zona horaria',
        'Llamadas internacionales: encontrar el momento adecuado para llamar',
        'Eventos en vivo: determinar cu\u00e1ndo se emite un evento en tu hora local',
        'Negocios: coordinar plazos entre oficinas globales',
      ],
      tipsTitle: 'Consejos sobre Zonas Horarias',
      tips: [
        'UTC es el est\u00e1ndar de tiempo global; no cambia con el horario de verano',
        'La L\u00ednea Internacional de Cambio de Fecha separa los d\u00edas del calendario',
        'India usa una sola zona horaria (UTC+5:30) para todo el pa\u00eds',
        'China usa una sola zona horaria (UTC+8) a pesar de su gran extensi\u00f3n',
        'Al programar reuniones internacionales, busca horas dentro del horario laboral de todos',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfQu\u00e9 es UTC?', a: 'UTC (Tiempo Universal Coordinado) es el est\u00e1ndar de tiempo principal por el cual el mundo regula los relojes. No cambia con el horario de verano.' },
        { q: '\u00bfQu\u00e9 es el horario de verano?', a: 'Es la pr\u00e1ctica de adelantar los relojes una hora durante los meses c\u00e1lidos. No todos los pa\u00edses lo observan.' },
        { q: '\u00bfPor qu\u00e9 algunas zonas horarias tienen desfases de 30 minutos?', a: 'Varias regiones usan desfases de 30 o 45 minutos respecto a UTC para alinearse mejor con la hora solar.' },
      ],
    },
    'retirement-calculator': {
      heading: 'Comprender la Planificaci\u00f3n de la Jubilaci\u00f3n',
      paragraphs: [
        'La planificaci\u00f3n de la jubilaci\u00f3n es una de las actividades financieras m\u00e1s importantes que puedes realizar. Esta calculadora proyecta el valor futuro de tus ahorros basado en tus ahorros actuales, contribuciones mensuales, rendimiento esperado y el tiempo hasta la jubilaci\u00f3n.',
        'El poder del inter\u00e9s compuesto es el motor del crecimiento de los ahorros para la jubilaci\u00f3n. Comenzar temprano y contribuir consistentemente, incluso cantidades modestas, puede generar sumas sustanciales a lo largo de d\u00e9cadas.',
        'La regla del 4% es una gu\u00eda ampliamente citada que sugiere retirar el 4% de tus ahorros en el primer a\u00f1o de jubilaci\u00f3n y ajustar esa cantidad por inflaci\u00f3n cada a\u00f1o subsiguiente.',
        'La inflaci\u00f3n es el erosionador silencioso del poder adquisitivo. Incluso a una tasa de inflaci\u00f3n moderada del 3%, 1,000,000\u20ac en 30 a\u00f1os tendr\u00e1 el poder adquisitivo de solo unos 412,000\u20ac en d\u00f3lares de hoy.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'Establecimiento de metas: determinar cu\u00e1nto necesitas ahorrar',
        'Planificaci\u00f3n de contribuciones: encontrar el monto mensual \u00f3ptimo',
        'An\u00e1lisis de escenarios: comparar diferentes tasas y contribuciones',
        'Jubilaci\u00f3n anticipada: calcular si tus ahorros lo permiten',
        'Matching del empleador: considerar la contribuci\u00f3n del empleador',
      ],
      tipsTitle: 'Consejos de Planificaci\u00f3n',
      tips: [
        'Comienza a ahorrar lo antes posible; el tiempo es el factor m\u00e1s poderoso',
        'Intenta ahorrar al menos el 15% de tus ingresos brutos para la jubilaci\u00f3n',
        'Aprovecha al m\u00e1ximo las contribuciones del empleador',
        'Diversifica tus inversiones entre acciones, bonos y otros activos',
        'Aumenta tus contribuciones al menos un 1% cada a\u00f1o',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfCu\u00e1nto necesito ahorrar para la jubilaci\u00f3n?', a: 'Una regla general es tener 25 veces tus gastos anuales ahorrados. Por ejemplo, si gastas 40,000\u20ac al a\u00f1o, necesitar\u00edas aproximadamente 1,000,000\u20ac.' },
        { q: '\u00bfCu\u00e1l es una tasa de rendimiento realista?', a: 'Hist\u00f3ricamente, una cartera diversificada de acciones ha rendido un 7-10% anual antes de inflaci\u00f3n.' },
        { q: '\u00bfQu\u00e9 es la regla del 4%?', a: 'Sugiere retirar el 4% de tus ahorros en el primer a\u00f1o de jubilaci\u00f3n, con un alto probability de que duren al menos 30 a\u00f1os.' },
      ],
    },
    'calorie-calculator': {
      heading: 'Comprender las Necesidades Cal\u00f3ricas y la Ecuaci\u00f3n de Mifflin-St Jeor',
      paragraphs: [
        'Las calor\u00edas son la unidad de energ\u00eda que nuestros cuerpos usan para funcionar, desde procesos biol\u00f3gicos b\u00e1sicos como respirar hasta actividades f\u00edsicas como caminar y hacer ejercicio.',
        'Esta calculadora usa la ecuaci\u00f3n de Mifflin-St Jeor, considerada la f\u00f3rmula m\u00e1s precisa para estimar la Tasa Metab\u00f3lica Basal (TMB) por la Asociaci\u00f3n Diet\u00e9tica Americana.',
        'Tu Gasto Energ\u00e9tico Diario Total (TDEE) es tu TMB multiplicada por un factor de actividad. Los multiplicadores van desde 1.2 para personas sedentarias hasta 1.9 para personas extremadamente activas.',
        'Para perder peso, necesitas crear un d\u00e9ficit cal\u00f3rico consumiendo menos calor\u00edas que tu TDEE. Un d\u00e9ficit de 500 calor\u00edas diarias resulta en aproximadamente 0.45 kg de p\u00e9rdida de peso por semana.',
      ],
      useCasesTitle: 'Casos de Uso Comunes',
      useCases: [
        'P\u00e9rdida de peso: determinar tu objetivo cal\u00f3rico para un d\u00e9ficit sostenible',
        'Ganancia muscular: calcular tu super\u00e1vit cal\u00f3rico para ganancia muscular magra',
        'Mantenimiento: descubrir cu\u00e1ntas calor\u00edas necesitas para mantener tu peso',
        'Planificaci\u00f3n de comidas: usar tu objetivo diario para planificar comidas equilibradas',
        'Seguimiento fitness: combinar la conciencia cal\u00f3rica con el seguimiento del ejercicio',
      ],
      tipsTitle: 'Consejos de Nutrici\u00f3n',
      tips: [
        'Un d\u00e9ficit cal\u00f3rico moderado de 250-500 kcal por d\u00eda es m\u00e1s sostenible que la restricci\u00f3n extrema',
        'La ingesta de prote\u00ednas de 1.6-2.2g por kg de peso corporal apoya el mantenimiento muscular',
        'No bajes de 1,200 kcal/d\u00eda (mujeres) o 1,500 kcal/d\u00eda (hombres) sin supervisi\u00f3n m\u00e9dica',
        'Registra tu ingesta de alimentos durante al menos 2 semanas',
        'Enf\u00f3cate en alimentos densos en nutrientes en lugar de solo contar calor\u00edas',
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '\u00bfCu\u00e1l es la diferencia entre TMB y TDEE?', a: 'La TMB es las calor\u00edas que tu cuerpo necesita en reposo completo. El TDEE incluye la TMB m\u00e1s las calor\u00edas quemadas por actividades diarias y ejercicio.' },
        { q: '\u00bfQu\u00e9 tan precisa es esta calculadora?', a: 'La ecuaci\u00f3n de Mifflin-St Jeor es la m\u00e1s precisa, t\u00edpicamente dentro del 10% de los valores reales.' },
        { q: '\u00bfPor qu\u00e9 las necesidades cal\u00f3ricas disminuyen con la edad?', a: 'Principalmente por la p\u00e9rdida natural de masa muscular (sarcopenia), que reduce la TMB. El entrenamiento de fuerza regular puede retardar este declive.' },
      ],
    },
  },
  cards: [
    { id: 'compound-interest', title: 'Calculadora de Inter\u00e9s Compuesto', description: 'Calcula c\u00f3mo crecen tus inversiones con el inter\u00e9s compuesto y aportes mensuales.' },
    { id: 'loan', title: 'Calculadora de Pr\u00e9stamo', description: 'Estima cuotas mensuales, intereses totales y consulta tablas de amortizaci\u00f3n.' },
    { id: 'percentage', title: 'Calculadora de Porcentaje', description: 'Calcula porcentajes, qu\u00e9 porcentaje es un n\u00famero de otro y cambios porcentuales.' },
    { id: 'salary', title: 'Calculadora de Salario', description: 'Convierte tu sueldo entre por hora, diario, semanal, quincenal, mensual y anual.' },
    { id: 'bmi', title: 'Calculadora de IMC', description: 'Calcula tu \u00cdndice de Masa Corporal y descubre en qu\u00e9 categor\u00eda te encuentras.' },
    { id: 'mortgage', title: 'Calculadora de Hipoteca', description: 'Simula tu hipoteca con cuota mensual, intereses totales y tabla de amortizaci\u00f3n.' },
    { id: 'age-calculator', title: 'Calculadora de Edad', description: 'Calcula tu edad exacta en a\u00f1os, meses y d\u00edas desde tu fecha de nacimiento.' },
    { id: 'date-difference', title: 'Diferencia entre Fechas', description: 'Calcula el n\u00famero exacto de d\u00edas, semanas y meses entre dos fechas.' },
    { id: 'tip-calculator', title: 'Calculadora de Propina', description: 'Calcula la propina y divide la cuenta entre varias personas.' },
    { id: 'discount-calculator', title: 'Calculadora de Descuento', description: 'Calcula el precio final despu\u00e9s de un descuento y cu\u00e1nto ahorras.' },
    { id: 'unit-converter', title: 'Conversor de Unidades', description: 'Convierte entre unidades de longitud, peso y temperatura al instante.' },
    { id: 'fuel-cost', title: 'Calculadora de Combustible', description: 'Estima el coste total de combustible seg\u00fan distancia y eficiencia.' },
    { id: 'currency-converter', title: 'Conversor de Monedas', description: 'Convierte entre 20 monedas del mundo con tasas de cambio aproximadas.' },
    { id: 'timezone-converter', title: 'Conversor de Zona Horaria', description: 'Convierte la hora entre las principales zonas horarias del mundo.' },
    { id: 'retirement-calculator', title: 'Calculadora de Jubilaci\u00f3n', description: 'Proyecta tus ahorros para la jubilaci\u00f3n con crecimiento compuesto.' },
    { id: 'calorie-calculator', title: 'Calculadora de Calor\u00edas', description: 'Calcula tus necesidades cal\u00f3ricas diarias seg\u00fan edad, peso, altura y actividad.' },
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
  ageCalculator: {
    seoTitle: 'Calculadora de Edad \u2014 \u00bfCu\u00e1ntos A\u00f1os Tengo?',
    seoDescription: 'Calcula tu edad exacta en a\u00f1os, meses y d\u00edas. Descubre cu\u00e1ntos d\u00edas tienes y cu\u00e1ndo es tu pr\u00f3ximo cumplea\u00f1os.',
    seoKeywords: ['calculadora de edad', 'cu\u00e1ntos a\u00f1os tengo', 'calcular edad', 'edad en d\u00edas'],
    title: 'Calculadora de Edad',
    subtitle: 'Introduce tu fecha de nacimiento para calcular tu edad exacta en a\u00f1os, meses y d\u00edas.',
    birthDate: 'Fecha de Nacimiento',
    yourAge: 'Tu Edad',
    years: 'a\u00f1os',
    months: 'meses',
    days: 'd\u00edas',
    totalMonths: 'Meses Totales',
    totalWeeks: 'Semanas Totales',
    totalDays: 'D\u00edas Totales',
    nextBirthday: 'D\u00edas para el Cumplea\u00f1os',
  },
  dateDifference: {
    seoTitle: 'Calculadora de Diferencia entre Fechas',
    seoDescription: 'Calcula el n\u00famero de d\u00edas, semanas, meses y a\u00f1os entre dos fechas.',
    seoKeywords: ['diferencia entre fechas', 'd\u00edas entre fechas', 'calculadora de fechas'],
    title: 'Diferencia entre Fechas',
    subtitle: 'Calcula el n\u00famero exacto de d\u00edas, semanas, meses y a\u00f1os entre dos fechas.',
    startDate: 'Fecha de Inicio',
    endDate: 'Fecha de Fin',
    difference: 'Diferencia',
    years: 'a\u00f1os',
    months: 'meses',
    days: 'd\u00edas',
    totalDays: 'D\u00edas Totales',
    totalWeeks: 'Semanas Totales',
    totalMonths: 'Meses Totales',
    weeksAnd: 'y',
    weeksAndDays: 'Semanas y D\u00edas',
  },
  tipCalculator: {
    seoTitle: 'Calculadora de Propina \u2014 Calcula y Divide la Cuenta',
    seoDescription: 'Calcula la propina y divide la cuenta entre varias personas. Calculadora de propinas gratis.',
    seoKeywords: ['calculadora de propina', 'dividir cuenta', 'calcular propina'],
    title: 'Calculadora de Propina',
    subtitle: 'Calcula la propina, el total y div\u00eddelo entre cualquier n\u00famero de personas.',
    billAmount: 'Monto de la Cuenta (\u20ac)',
    tipPercentage: 'Porcentaje de Propina (%)',
    splitBetween: 'Dividir Entre (personas)',
    tipAmount: 'Monto de Propina',
    totalAmount: 'Monto Total',
    perPerson: 'Por Persona',
    tipPerPerson: 'Propina por Persona',
  },
  discountCalculator: {
    seoTitle: 'Calculadora de Descuento \u2014 Precio Final y Ahorro',
    seoDescription: 'Calcula el precio final tras un descuento y cu\u00e1nto ahorras. Calculadora de descuentos gratis.',
    seoKeywords: ['calculadora de descuento', 'precio con descuento', 'calcular descuento'],
    title: 'Calculadora de Descuento',
    subtitle: 'Calcula el precio final tras un descuento y cu\u00e1nto ahorras.',
    originalPrice: 'Precio Original (\u20ac)',
    discountPercent: 'Descuento (%)',
    originalPriceLabel: 'Precio Original',
    youSave: 'Ahorras',
    finalPrice: 'Precio Final',
  },
  unitConverter: {
    seoTitle: 'Conversor de Unidades \u2014 Longitud, Peso y Temperatura',
    seoDescription: 'Convierte entre unidades m\u00e9tricas e imperiales de longitud, peso y temperatura.',
    seoKeywords: ['conversor de unidades', 'convertir unidades', 'metros a pies', 'kg a libras'],
    title: 'Conversor de Unidades',
    subtitle: 'Convierte entre unidades de longitud, peso y temperatura al instante.',
    length: 'Longitud',
    weight: 'Peso',
    temperature: 'Temperatura',
    value: 'Valor',
    from: 'De',
    to: 'A',
    swap: 'Intercambiar',
    result: 'Resultado',
  },
  fuelCost: {
    seoTitle: 'Calculadora de Combustible \u2014 Coste de Viaje',
    seoDescription: 'Calcula el coste de combustible para cualquier viaje seg\u00fan distancia, eficiencia y precio.',
    seoKeywords: ['calculadora combustible', 'coste gasolina', 'consumo combustible'],
    title: 'Calculadora de Combustible',
    subtitle: 'Estima el coste total de combustible seg\u00fan distancia, eficiencia y precio.',
    distance: 'Distancia (km)',
    fuelEfficiency: 'Consumo (L/100km)',
    fuelPrice: 'Precio Combustible (\u20ac/litro)',
    fuelNeeded: 'Combustible Necesario',
    fuelUnit: 'litros',
    costPerUnit: 'Coste por km',
    totalCost: 'Coste Total',
  },
  currencyConverter: {
    seoTitle: 'Conversor de Monedas \u2014 Calculadora de Cambio',
    seoDescription: 'Convierte entre 20 monedas principales del mundo con tasas de cambio aproximadas.',
    seoKeywords: ['conversor de monedas', 'tipo de cambio', 'convertir moneda', 'EUR a USD'],
    title: 'Conversor de Monedas',
    subtitle: 'Convierte entre las principales monedas del mundo con tasas aproximadas.',
    amount: 'Monto',
    from: 'De',
    to: 'A',
    swap: 'Intercambiar monedas',
    result: 'Monto Convertido',
    disclaimer: 'Las tasas de cambio son aproximadas y solo para referencia. Se actualizan peri\u00f3dicamente, pero pueden diferir del tipo que aplique su banco. No usar para transacciones financieras.',
  },
  timezoneConverter: {
    seoTitle: 'Conversor de Zona Horaria \u2014 Reloj Mundial',
    seoDescription: 'Convierte la hora entre zonas horarias del mundo. Conversor gratuito con 20 ciudades principales.',
    seoKeywords: ['conversor zona horaria', 'diferencia horaria', 'hora mundial'],
    title: 'Conversor de Zona Horaria',
    subtitle: 'Convierte la hora entre las principales zonas horarias del mundo.',
    date: 'Fecha',
    hour: 'Hora (0-23)',
    minute: 'Minuto (0-59)',
    from: 'Zona Horaria de Origen',
    to: 'Zona Horaria de Destino',
    swap: 'Intercambiar zonas',
    convertedTime: 'Hora Convertida',
    timeDifference: 'Diferencia horaria',
  },
  retirementCalculator: {
    seoTitle: 'Calculadora de Jubilaci\u00f3n \u2014 Proyecci\u00f3n de Ahorros',
    seoDescription: 'Proyecta tus ahorros para la jubilaci\u00f3n con crecimiento compuesto e inflaci\u00f3n.',
    seoKeywords: ['calculadora jubilaci\u00f3n', 'ahorros jubilaci\u00f3n', 'planificaci\u00f3n retiro'],
    title: 'Calculadora de Jubilaci\u00f3n',
    subtitle: 'Proyecta tus ahorros para la jubilaci\u00f3n seg\u00fan ahorros actuales, contribuciones y rendimiento esperado.',
    currentSavings: 'Ahorros Actuales (\u20ac)',
    monthlyContribution: 'Contribuci\u00f3n Mensual (\u20ac)',
    yearsToRetirement: 'A\u00f1os hasta la Jubilaci\u00f3n',
    annualReturn: 'Rendimiento Anual Esperado (%)',
    inflationRate: 'Tasa de Inflaci\u00f3n (%)',
    projectedSavings: 'Ahorros Proyectados al Jubilarse',
    inflationAdjusted: 'Ajustado por inflaci\u00f3n (euros de hoy)',
    totalContributed: 'Total Contribuido',
    totalInterest: 'Crecimiento de Inversi\u00f3n',
    monthlyWithdrawal: 'Retiro Mensual (Regla del 4%)',
    realMonthlyWithdrawal: 'Retiro Mensual Real',
    withdrawalNote: 'La regla del 4% sugiere retirar el 4% de tus ahorros anualmente en la jubilaci\u00f3n. Es una estimaci\u00f3n simplificada; consulta a un asesor financiero.',
  },
  calorieCalculator: {
    seoTitle: 'Calculadora de Calor\u00edas \u2014 Necesidades Cal\u00f3ricas Diarias',
    seoDescription: 'Calcula tus necesidades cal\u00f3ricas diarias con la ecuaci\u00f3n de Mifflin-St Jeor.',
    seoKeywords: ['calculadora calor\u00edas', 'TDEE', 'TMB', 'necesidades cal\u00f3ricas', 'Mifflin-St Jeor'],
    title: 'Calculadora de Calor\u00edas',
    subtitle: 'Calcula tus necesidades cal\u00f3ricas diarias seg\u00fan edad, peso, altura y nivel de actividad.',
    gender: 'G\u00e9nero',
    male: 'Masculino',
    female: 'Femenino',
    age: 'Edad (a\u00f1os)',
    weight: 'Peso (kg)',
    height: 'Altura (cm)',
    activityLevel: 'Nivel de Actividad',
    sedentary: 'Sedentario (trabajo de oficina, poco ejercicio)',
    light: 'Ligeramente activo (ejercicio ligero 1-3 d\u00edas/semana)',
    moderate: 'Moderadamente activo (ejercicio moderado 3-5 d\u00edas/semana)',
    active: 'Muy activo (ejercicio intenso 6-7 d\u00edas/semana)',
    veryActive: 'Extra activo (ejercicio muy intenso, trabajo f\u00edsico)',
    dailyCalories: 'Necesidades Cal\u00f3ricas Diarias',
    kcalPerDay: 'kcal/d\u00eda',
    bmrLabel: 'Tasa Metab\u00f3lica Basal (TMB)',
    loseFast: 'Perder peso r\u00e1pido (-500 kcal)',
    loseSlow: 'Perder peso lento (-250 kcal)',
    gainSlow: 'Ganar peso lento (+250 kcal)',
    gainFast: 'Ganar peso r\u00e1pido (+500 kcal)',
    disclaimer: 'Esta calculadora usa la ecuaci\u00f3n de Mifflin-St Jeor. Los resultados son aproximados y no reemplazan el consejo m\u00e9dico o nutricional profesional.',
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
    editorialTitle: 'Ihre kostenlose Rechner-Suite',
    editorialText: 'CalcFree ist eine Sammlung kostenloser, browserbasierter Rechner f\u00fcr allt\u00e4gliche Finanz-, Mathematik- und Gesundheitsberechnungen. Ob Zinseszinsberechnung, Kreditkalkulation, Gehaltsumrechnung oder BMI-Check \u2013 alle Werkzeuge laufen vollst\u00e4ndig in Ihrem Browser, sodass Ihre Daten Ihr Ger\u00e4t nie verlassen.',
    whyFreeTitle: 'Warum ist CalcFree kostenlos?',
    whyFreeText: 'Wir glauben, dass wesentliche Berechnungswerkzeuge f\u00fcr jeden zug\u00e4nglich sein sollten. CalcFree wird durch unaufdringliche Werbung finanziert, sodass wir jeden Rechner kostenlos, ohne Anmeldung und ohne versteckte Kosten anbieten k\u00f6nnen.',
    whoTitle: 'F\u00fcr wen ist CalcFree?',
    whoText: 'CalcFree ist f\u00fcr alle, die schnelle und zuverl\u00e4ssige Berechnungen ben\u00f6tigen. Studenten, Berufst\u00e4tige, Investoren und alle, die sofortige, pr\u00e4zise Ergebnisse suchen.',
    privacyBannerTitle: 'Ihre Privatsph\u00e4re z\u00e4hlt',
    privacyBannerText: 'Alle Berechnungen erfolgen in Ihrem Browser. Wir erheben, speichern oder \u00fcbertragen niemals Ihre pers\u00f6nlichen Daten.',
    howItWorksTitle: 'So funktioniert es',
    howItWorksSteps: [
      { title: 'Rechner ausw\u00e4hlen', description: 'Durchsuchen Sie unsere Sammlung kostenloser Rechner und w\u00e4hlen Sie den passenden aus.' },
      { title: 'Werte eingeben', description: 'F\u00fcllen Sie die erforderlichen Felder mit Ihren Zahlen aus. Jeder Rechner bietet klare Beschriftungen und Anleitungen.' },
      { title: 'Sofort Ergebnisse erhalten', description: 'Die Ergebnisse werden sofort in Ihrem Browser berechnet. Kopieren, teilen oder passen Sie Ihre Eingaben an, um verschiedene Szenarien zu erkunden.' },
    ],
    faqTitle: 'H\u00e4ufig gestellte Fragen',
    faqs: [
      { q: 'Ist CalcFree wirklich kostenlos?', a: 'Ja, CalcFree ist zu 100% kostenlos. Wir finanzieren uns durch unaufdringliche Werbung, sodass Sie niemals bezahlen, sich anmelden oder ein Konto erstellen m\u00fcssen.' },
      { q: 'Sind die Berechnungen genau?', a: 'Ja. Unsere Rechner verwenden mathematische Standardformeln und werden regelm\u00e4\u00dfig auf Genauigkeit gepr\u00fcft. Die Ergebnisse dienen jedoch nur zu Informationszwecken und ersetzen keine professionelle Finanz- oder medizinische Beratung.' },
      { q: 'Speichern Sie meine Daten?', a: 'Nein. Alle Berechnungen finden vollst\u00e4ndig in Ihrem Browser statt. Wir erheben, speichern oder \u00fcbertragen niemals Ihre pers\u00f6nlichen Daten oder Berechnungseingaben.' },
      { q: 'Welche Rechner sind verf\u00fcgbar?', a: 'CalcFree bietet Rechner f\u00fcr Zinseszins, Kredite, Prozentrechnung, Gehaltsumrechnung, BMI und mehr. Wir f\u00fcgen st\u00e4ndig neue Werkzeuge hinzu.' },
      { q: 'Muss ich etwas installieren?', a: 'Nein. CalcFree funktioniert direkt in Ihrem Webbrowser auf jedem Ger\u00e4t. Es gibt nichts herunterzuladen oder zu installieren.' },
    ],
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
    privacyPolicy: 'Datenschutzerkl\u00e4rung',
    termsOfUse: 'Nutzungsbedingungen',
    aboutUs: '\u00dcber uns',
  },
  pages: {
    about: {
      metaTitle: '\u00dcber CalcFree',
      metaDescription: 'Erfahren Sie mehr \u00fcber CalcFree, eine kostenlose Suite von Online-Rechnern f\u00fcr Finanzen, Gesundheit und Mathematik.',
      title: '\u00dcber CalcFree',
      intro: 'CalcFree ist eine kostenlose, frei zug\u00e4ngliche Plattform, die hochwertige Online-Rechner f\u00fcr Finanzen, Gesundheit und allt\u00e4gliche Mathematik bietet. Unsere Mission ist es, wesentliche Berechnungswerkzeuge f\u00fcr jeden zug\u00e4nglich zu machen.',
      missionTitle: 'Unsere Mission',
      missionText: 'Wir glauben, dass jeder Zugang zu pr\u00e4zisen und zuverl\u00e4ssigen Berechnungswerkzeugen verdient. Unsere Rechner sind intuitiv, schnell und vertrauensw\u00fcrdig.',
      whatWeOfferTitle: 'Was wir bieten',
      whatWeOfferText: 'CalcFree bietet eine wachsende Sammlung von Rechnern in verschiedenen Kategorien:',
      features: [
        'Finanzrechner: Zinseszins, Kreditraten, Gehaltsumrechnung',
        'Gesundheitsrechner: BMI (Body-Mass-Index)',
        'Mathematische Werkzeuge: Prozentberechnungen in mehreren Modi',
        'Mehrsprachige Unterst\u00fctzung: verf\u00fcgbar in Englisch, Portugiesisch, Spanisch, Deutsch und Franz\u00f6sisch',
        'Mobil-optimiertes Design f\u00fcr jedes Ger\u00e4t',
        'Dunkelmodus f\u00fcr komfortable Nutzung bei allen Lichtverh\u00e4ltnissen',
      ],
      privacyTitle: 'Datenschutz zuerst',
      privacyText: 'Alle Berechnungen werden vollst\u00e4ndig in Ihrem Browser durchgef\u00fchrt. Wir erheben, speichern oder \u00fcbertragen niemals Ihre pers\u00f6nlichen Daten.',
      contactTitle: 'Kontakt',
      contactText: 'Haben Sie eine Frage, einen Vorschlag oder einen Fehler gefunden? Wir h\u00f6ren gerne von Ihnen.',
    },
    privacy: {
      metaTitle: 'Datenschutzerkl\u00e4rung',
      metaDescription: 'CalcFree Datenschutzerkl\u00e4rung. Erfahren Sie, wie wir Ihre Daten sch\u00fctzen.',
      title: 'Datenschutzerkl\u00e4rung',
      lastUpdated: 'Letzte Aktualisierung: M\u00e4rz 2026',
      intro: 'Diese Datenschutzerkl\u00e4rung beschreibt, wie CalcFree mit Informationen umgeht, wenn Sie unsere Website calcfree.org nutzen.',
      dataCollectionTitle: 'Informationen, die wir nicht erheben',
      dataCollectionText: 'CalcFree erhebt, speichert oder verarbeitet keine pers\u00f6nlichen Daten, die Sie in unsere Rechner eingeben. Wir ben\u00f6tigen keine Kontoerstellung, E-Mail-Adressen oder sonstige personenbezogene Informationen.',
      clientSideTitle: 'Verarbeitung im Browser',
      clientSideText: 'Alle Berechnungen auf CalcFree werden vollst\u00e4ndig in Ihrem Webbrowser mittels JavaScript durchgef\u00fchrt. Ihre Daten verlassen niemals Ihr Ger\u00e4t.',
      cookiesTitle: 'Cookies und lokaler Speicher',
      cookiesText: 'CalcFree verwendet minimalen Browser-Speicher:',
      cookiesList: [
        'Theme-Einstellung (Dunkel-/Hellmodus): wird im localStorage gespeichert, um Ihre Anzeigepr\u00e4ferenz zu merken.',
        'Google AdSense-Cookies: Unser Werbepartner Google kann Cookies setzen, um relevante Werbung anzuzeigen.',
      ],
      adsenseTitle: 'Google AdSense und Werbung',
      adsenseText: 'CalcFree zeigt Werbung \u00fcber Google AdSense an, um die kostenlose Verf\u00fcgbarkeit unserer Werkzeuge zu erm\u00f6glichen.',
      adsenseOptOut: 'Sie k\u00f6nnen personalisierte Werbung deaktivieren, indem Sie besuchen',
      thirdPartyTitle: 'Drittanbieterdienste',
      thirdPartyText: 'Neben Google AdSense nutzt CalcFree Cloudflare f\u00fcr Content Delivery und DDoS-Schutz.',
      childrenTitle: 'Datenschutz f\u00fcr Kinder',
      childrenText: 'CalcFree erhebt wissentlich keine pers\u00f6nlichen Informationen von Kindern unter 13 Jahren.',
      changesTitle: '\u00c4nderungen dieser Erkl\u00e4rung',
      changesText: 'Wir k\u00f6nnen diese Datenschutzerkl\u00e4rung von Zeit zu Zeit aktualisieren.',
      contactTitle: 'Kontakt',
      contactText: 'Bei Fragen zur Datenschutzerkl\u00e4rung kontaktieren Sie uns unter:',
    },
    terms: {
      metaTitle: 'Nutzungsbedingungen',
      metaDescription: 'CalcFree Nutzungsbedingungen. Bedingungen f\u00fcr die Nutzung unserer kostenlosen Online-Rechner.',
      title: 'Nutzungsbedingungen',
      lastUpdated: 'Letzte Aktualisierung: M\u00e4rz 2026',
      intro: 'Durch den Zugriff auf und die Nutzung von CalcFree (calcfree.org) stimmen Sie den folgenden Bedingungen zu.',
      useTitle: 'Zul\u00e4ssige Nutzung',
      useText: 'CalcFree bietet kostenlose Online-Rechner f\u00fcr pers\u00f6nliche, bildungsbezogene und berufliche Zwecke.',
      accuracyTitle: 'Genauigkeit der Berechnungen',
      accuracyText: 'Obwohl wir uns bem\u00fchen, genaue Ergebnisse zu liefern, dient CalcFree ausschlie\u00dflich zu Informations- und Bildungszwecken. Ergebnisse sollten nicht als professionelle Finanz-, Gesundheits- oder Rechtsberatung betrachtet werden.',
      disclaimerTitle: 'Haftungsausschluss',
      disclaimerText: 'CalcFree wird "wie besehen" ohne jegliche ausdr\u00fcckliche oder implizite Gew\u00e4hrleistung bereitgestellt.',
      ipTitle: 'Geistiges Eigentum',
      ipText: 'Alle Inhalte auf CalcFree sind Eigentum von CalcFree und durch Urheberrecht gesch\u00fctzt.',
      limitationTitle: 'Haftungsbeschr\u00e4nkung',
      limitationText: 'CalcFree und seine Betreiber haften nicht f\u00fcr direkte, indirekte oder Folgesch\u00e4den aus der Nutzung unserer Dienste.',
      changesTitle: '\u00c4nderungen dieser Bedingungen',
      changesText: 'Wir behalten uns das Recht vor, diese Nutzungsbedingungen jederzeit zu \u00e4ndern.',
      contactTitle: 'Kontakt',
      contactText: 'Bei Fragen zu diesen Nutzungsbedingungen kontaktieren Sie uns unter:',
    },
  },
seoContent: {
    'compound-interest': {
      heading: 'Zinseszins verstehen',
      paragraphs: [
        'Der Zinseszins ist eines der m\u00e4chtigsten Konzepte im Finanzwesen. Im Gegensatz zum einfachen Zins, der nur auf das Anfangskapital berechnet wird, wird der Zinseszins sowohl auf das Kapital als auch auf die bereits angesammelten Zinsen fr\u00fcherer Perioden berechnet. Dieser Schneeballeffekt l\u00e4sst Ihr Geld \u00fcber die Zeit exponentiell wachsen und bildet das Fundament langfristiger Geldanlagen und des Verm\u00f6gensaufbaus.',
        'Die von diesem Rechner verwendete Zinseszinsformel lautet: EW = K(1 + r/n)^(nt) + PMT[((1 + r/n)^(nt) - 1) / (r/n)], wobei K das Anfangskapital, r der j\u00e4hrliche Zinssatz, n die Anzahl der Zinsperioden pro Jahr, t die Anzahl der Jahre und PMT die regelm\u00e4\u00dfige Einzahlung ist. Unser Rechner verwendet monatliche Verzinsung (n=12) f\u00fcr die realistischsten Projektionen.',
        'Der Schl\u00fcssel zur Maximierung des Zinseszinseffekts ist die Zeit. Selbst kleine Betr\u00e4ge, die konsequent \u00fcber lange Zeitr\u00e4ume investiert werden, k\u00f6nnen zu beachtlichen Summen anwachsen. Deshalb betonen Finanzberater die Wichtigkeit, so fr\u00fch wie m\u00f6glich mit dem Sparen und Investieren zu beginnen. Ein 25-J\u00e4hriger, der monatlich 200 \u20ac bei 7% j\u00e4hrlicher Rendite investiert, wird bei der Rente deutlich mehr haben als jemand, der erst mit 35 beginnt.',
        'Albert Einstein soll den Zinseszins als das "achte Weltwunder" bezeichnet haben. Der Zinseszins belohnt Geduld und Konsequenz und bildet die Grundlage der meisten Altersvorsorge-, Bildungsspar- und langfristigen Anlagestrategien.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Altersvorsorge: Projizieren Sie, wie Ihre Beitr\u00e4ge zur Rentenversicherung oder privaten Vorsorge \u00fcber Jahrzehnte wachsen',
        'Sparziele: Berechnen Sie, wie lange es dauert, f\u00fcr eine Anzahlung, ein Auto oder einen Urlaub zu sparen',
        'Investitionsvergleich: Vergleichen Sie verschiedene Zinss\u00e4tze oder Beitragsh\u00f6hen, um die beste Strategie zu finden',
        'Studienkredite: Verstehen Sie, wie sich Zinsen bei aufgeschobenen Krediten ansammeln',
        'Notfallfonds: Sch\u00e4tzen Sie, wie schnell Ihre R\u00fccklage den Zielbetrag erreicht',
      ],
      tipsTitle: 'Tipps zur Maximierung des Zinseszinses',
      tips: [
        'Fr\u00fch beginnen: Je mehr Zeit Ihr Geld hat sich zu verzinsen, desto gr\u00f6\u00dfer sind Ihre Ertr\u00e4ge',
        'Regelm\u00e4\u00dfig einzahlen: Konstante monatliche Beitr\u00e4ge verst\u00e4rken den Zinseszinseffekt',
        'Dividenden und Zinsen reinvestieren: Ertr\u00e4ge weiter verzinsen zu lassen, beschleunigt das Wachstum',
        'Geb\u00fchren minimieren: Hohe Verwaltungsgeb\u00fchren k\u00f6nnen Ihre Zinseszinsertr\u00e4ge \u00fcber die Zeit erheblich reduzieren',
        'Geduld haben: Der Zinseszins wirkt am besten \u00fcber lange Zeitr\u00e4ume; vermeiden Sie vorzeitige Entnahmen',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Was ist Zinseszins?', a: 'Zinseszins ist der Zins, der sowohl auf das urspr\u00fcngliche Kapital als auch auf die bereits angesammelten Zinsen fr\u00fcherer Perioden berechnet wird. Dadurch w\u00e4chst Ihr Geld schneller als beim einfachen Zins, bei dem nur das Anfangskapital verzinst wird.' },
        { q: 'Wie unterscheidet sich Zinseszins vom einfachen Zins?', a: 'Beim einfachen Zins werden nur auf das Anfangskapital Zinsen berechnet. Zum Beispiel bringen 1.000 \u20ac bei 5% einfachem Zins jedes Jahr 50 \u20ac. Beim Zinseszins werden die 50 \u20ac aus dem ersten Jahr zum Kapital addiert, sodass im zweiten Jahr Zinsen auf 1.050 \u20ac berechnet werden.' },
        { q: 'Wie oft wird Zinseszins berechnet?', a: 'Zinseszins kann in verschiedenen Intervallen berechnet werden: t\u00e4glich, monatlich, vierteljj\u00e4hrlich oder j\u00e4hrlich. Je h\u00e4ufiger die Verzinsung erfolgt, desto schneller w\u00e4chst Ihre Anlage. Dieser Rechner verwendet monatliche Verzinsung, die h\u00e4ufigste Frequenz bei Sparkonten und Geldanlagen.' },
        { q: 'Was ist die 72er-Regel?', a: 'Die 72er-Regel ist eine schnelle Methode, um abzusch\u00e4tzen, wie lange es dauert, bis sich Ihr Geld verdoppelt. Teilen Sie 72 durch den j\u00e4hrlichen Zinssatz. Beispiel: Bei 8% Zinsen verdoppelt sich Ihr Geld in etwa 9 Jahren (72 / 8 = 9).' },
        { q: 'Ber\u00fccksichtigt dieser Rechner Steuern und Inflation?', a: 'Dieser Rechner zeigt das nominale Wachstum Ihrer Anlage vor Steuern und Inflation. In der Praxis werden Ihre realen Ertr\u00e4ge niedriger sein, wenn Sie Kapitalertragsteuer und den Kaufkraftverlust durch Inflation ber\u00fccksichtigen.' },
      ],
    },
    'loan': {
      heading: 'Kredite und Tilgung verstehen',
      paragraphs: [
        'Ein Kreditrechner ist ein unverzichtbares Werkzeug f\u00fcr jeden, der erw\u00e4gt, Geld aufzunehmen \u2013 sei es f\u00fcr eine Immobilie, ein Auto, pers\u00f6nliche Ausgaben oder gesch\u00e4ftliche Bed\u00fcrfnisse. Die Kenntnis Ihrer monatlichen Zahlungsverpflichtungen vor der Kreditaufnahme hilft Ihnen, fundierte finanzielle Entscheidungen zu treffen und effektiv zu budgetieren.',
        'Die Tilgungsformel teilt jede monatliche Rate in zwei Teile: Tilgung (der Betrag, der Ihre Restschuld reduziert) und Zinsen (die Kosten der Kreditaufnahme). In den fr\u00fchen Jahren eines Kredits flie\u00dft ein gr\u00f6\u00dferer Teil jeder Rate in die Zinsen. Mit zunehmender Laufzeit flie\u00dft mehr in die Tilgung des Kapitals.',
        'Zinss\u00e4tze haben einen dramatischen Einfluss auf die Gesamtkosten eines Kredits. Beispielsweise betr\u00e4gt bei einem Immobilienkredit von 250.000 \u20ac \u00fcber 25 Jahre der Unterschied zwischen 3% und 4% Zinsen \u00fcber 40.000 \u20ac an zus\u00e4tzlichen Gesamtzinsen. Selbst ein Bruchteil eines Prozentpunktes z\u00e4hlt bei gro\u00dfen Summen \u00fcber lange Laufzeiten.',
        'Beim Vergleich von Kreditoptionen schauen Sie immer \u00fcber die monatliche Rate hinaus. Eine l\u00e4ngere Laufzeit bedeutet niedrigere monatliche Raten, aber deutlich h\u00f6here Gesamtzinskosten. Nutzen Sie diesen Rechner, um verschiedene Szenarien zu vergleichen: Passen Sie Laufzeit, Zinssatz und Betrag an.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Baufinanzierung: Sch\u00e4tzen Sie die monatlichen Raten, bevor Sie eine Immobilienfinanzierung beantragen',
        'Autokredite: Vergleichen Sie Finanzierungsangebote verschiedener Banken und H\u00e4ndler',
        'Ratenkredite: Verstehen Sie die wahren Kosten eines Kredits f\u00fcr gr\u00f6\u00dfere Anschaffungen',
        'Umschuldung: Vergleichen Sie Ihre aktuellen Kreditkonditionen mit neuen Angeboten',
        'Schuldenkonsolidierung: Berechnen Sie die Raten bei Zusammenfassung mehrerer Kredite in einen',
      ],
      tipsTitle: 'Tipps zur Kreditverwaltung',
      tips: [
        'Leisten Sie Sondertilgungen, wenn m\u00f6glich: Selbst kleine zus\u00e4tzliche Zahlungen auf das Kapital k\u00f6nnen Tausende an Zinsen sparen',
        'W\u00e4hlen Sie die k\u00fcrzeste Laufzeit, die Sie sich leisten k\u00f6nnen: Dies minimiert die Gesamtzinsen',
        'Vergleichen Sie Angebote mehrerer Kreditgeber: Zinss\u00e4tze und Konditionen k\u00f6nnen sich erheblich unterscheiden',
        'Achten Sie auf Vorf\u00e4lligkeitsentsch\u00e4digungen: Einige Kredite berechnen Geb\u00fchren f\u00fcr vorzeitige R\u00fcckzahlung',
        'Ber\u00fccksichtigen Sie alle Nebenkosten: Bearbeitungsgeb\u00fchren, Versicherungen und andere Kosten erh\u00f6hen die Gesamtbelastung',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie wird die monatliche Kreditrate berechnet?', a: 'Die monatliche Rate wird mit der Annuit\u00e4tenformel berechnet: M = K[r(1+r)^n] / [(1+r)^n - 1], wobei K der Kreditbetrag, r der monatliche Zinssatz (Jahreszins / 12) und n die Gesamtzahl der Raten ist. Diese Formel gew\u00e4hrleistet gleichbleibende monatliche Zahlungen, die sowohl Tilgung als auch Zinsen abdecken.' },
        { q: 'Was ist ein Tilgungsplan?', a: 'Ein Tilgungsplan ist eine detaillierte Tabelle, die jede monatliche Rate in Tilgung und Zinsen aufschl\u00fcsselt. Er zeigt auch die Restschuld nach jeder Zahlung. Fr\u00fche Raten bestehen haupts\u00e4chlich aus Zinsen, w\u00e4hrend sp\u00e4tere Raten haupts\u00e4chlich aus Tilgung bestehen.' },
        { q: 'Wie beeinflusst der Zinssatz die Gesamtkosten?', a: 'Selbst kleine Unterschiede bei den Zinss\u00e4tzen k\u00f6nnen die Gesamtkosten erheblich beeinflussen. Bei einem Kredit von 250.000 \u20ac \u00fcber 25 Jahre betr\u00e4gt der Unterschied zwischen 3% und 4% etwa 40.000 \u20ac an zus\u00e4tzlichen Zinsen. Vergleichen Sie immer sorgf\u00e4ltig die Zinss\u00e4tze.' },
        { q: 'Sollte ich eine k\u00fcrzere oder l\u00e4ngere Laufzeit w\u00e4hlen?', a: 'K\u00fcrzere Laufzeiten haben h\u00f6here monatliche Raten, aber niedrigere Gesamtzinskosten. Ein 15-j\u00e4hriger Kredit hat h\u00f6here Raten als ein 25-j\u00e4hriger, aber Sie zahlen insgesamt deutlich weniger Zinsen. W\u00e4hlen Sie eine Laufzeit, die bezahlbare Raten mit minimierten Gesamtzinsen ausbalanciert.' },
      ],
    },
    'percentage': {
      heading: 'Prozentrechnung verstehen',
      paragraphs: [
        'Prozente geh\u00f6ren zu den am h\u00e4ufigsten verwendeten mathematischen Konzepten im Alltag. Vom Berechnen von Steuern und Rabatten \u00fcber das Verstehen von Statistiken, Anlagerenditen und Schulnoten bis hin zu wirtschaftlichen Kennzahlen bieten Prozente eine standardisierte M\u00f6glichkeit, Verh\u00e4ltnisse und Ver\u00e4nderungen auszudr\u00fccken. Das Wort "Prozent" bedeutet w\u00f6rtlich "von hundert".',
        'Dieser Prozentrechner bietet drei wesentliche Modi: Einen Prozentsatz einer Zahl finden (z.B. "Was sind 25% von 200?"), bestimmen, welcher Prozentsatz eine Zahl von einer anderen ist (z.B. "50 ist welcher Prozentsatz von 200?"), und die prozentuale Ver\u00e4nderung zwischen zwei Werten berechnen (z.B. "Wie ist die prozentuale Ver\u00e4nderung von 80 auf 100?").',
        'Das Verst\u00e4ndnis der prozentualen Ver\u00e4nderung ist besonders wichtig in Finanzen und Wirtschaft. Bei der Analyse von Anlagerenditen, Umsatzwachstum, Preis\u00e4nderungen oder wirtschaftlichen Indikatoren bietet die prozentuale Ver\u00e4nderung eine normalisierte M\u00f6glichkeit, Werte unabh\u00e4ngig von ihrer absoluten Gr\u00f6\u00dfe zu vergleichen.',
        'Prozente spielen auch eine entscheidende Rolle bei der Dateninterpretation und Medienkompetenz. Nachrichtenberichte zitieren h\u00e4ufig Prozents\u00e4tze bei wirtschaftlichen Trends, Umfrageergebnissen und wissenschaftlichen Erkenntnissen. Sicherer Umgang mit Prozentrechnung hilft Ihnen, Behauptungen kritisch zu bewerten.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Einkaufen: Berechnen Sie Angebotspreise, Rabatte und Ihre Ersparnis',
        'Trinkgeld: Berechnen Sie schnell das Trinkgeld im Restaurant mit verschiedenen Prozents\u00e4tzen',
        'Finanzen: Ermitteln Sie Anlagerenditen, Zinss\u00e4tze und Portfolioverteilung',
        'Schule und Beruf: Berechnen Sie Noten, Leistungskennzahlen und Statistiken',
        'Kochen: Skalieren Sie Rezepte um einen bestimmten Prozentsatz nach oben oder unten',
      ],
      tipsTitle: 'Schnelle Prozent-Tipps',
      tips: [
        'Um 10% einer beliebigen Zahl zu finden, verschieben Sie einfach das Komma um eine Stelle nach links',
        'Um 5% zu finden, berechnen Sie 10% und teilen Sie durch 2',
        'Um 1% zu finden, verschieben Sie das Komma um zwei Stellen nach links',
        'F\u00fcr die prozentuale Ver\u00e4nderung gilt: (Neu - Alt) / |Alt| x 100',
        'Eine Erh\u00f6hung um 50% gefolgt von einer Senkung um 50% f\u00fchrt NICHT zum Ausgangswert; es ergibt 75% des Originals',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie berechne ich einen Prozentsatz einer Zahl?', a: 'Multiplizieren Sie die Zahl mit dem Prozentsatz und teilen Sie durch 100. Zum Beispiel sind 25% von 200 gleich (25 x 200) / 100 = 50. Sie k\u00f6nnen auch den Prozentsatz in eine Dezimalzahl umwandeln (25% = 0,25) und multiplizieren: 0,25 x 200 = 50.' },
        { q: 'Wie bestimme ich, welcher Prozentsatz eine Zahl von einer anderen ist?', a: 'Teilen Sie den Teil durch das Ganze und multiplizieren Sie mit 100. Um zum Beispiel herauszufinden, welcher Prozentsatz 50 von 200 ist: (50 / 200) x 100 = 25%. Das bedeutet, dass 50 gleich 25% von 200 ist.' },
        { q: 'Wie berechne ich die prozentuale Ver\u00e4nderung?', a: 'Ziehen Sie den alten Wert vom neuen ab, teilen Sie durch den Betrag des alten Wertes und multiplizieren Sie mit 100. Beispiel von 80 auf 100: (100 - 80) / 80 x 100 = 25% Anstieg. Ein negatives Ergebnis zeigt eine Abnahme an.' },
        { q: 'Was ist der Unterschied zwischen Prozentpunkten und Prozent?', a: 'Ein Prozentpunkt ist eine absolute Differenz zwischen zwei Prozents\u00e4tzen. Wenn ein Zinssatz von 5% auf 7% steigt, ist das ein Anstieg um 2 Prozentpunkte, aber ein relativer Anstieg von 40%. Diese Unterscheidung ist in Finanzen und Statistik wichtig.' },
      ],
    },
    'salary': {
      heading: 'Gehaltsumrechnungen verstehen',
      paragraphs: [
        'Ob Sie ein Jobangebot bewerten, eine Gehaltserh\u00f6hung verhandeln oder Stellen mit unterschiedlichen Verg\u00fctungsstrukturen vergleichen \u2013 die F\u00e4higkeit, zwischen Gehaltsfrequenzen umzurechnen, ist unerl\u00e4sslich. Dieser Gehaltsrechner rechnet sofort zwischen Stundenlohn, Tagessatz, Wochenlohn, Zweiwochenlohn, Monatslohn und Jahresgehalt um.',
        'Die Umrechnung zwischen Zahlungsperioden h\u00e4ngt von wesentlichen Annahmen ab: der Anzahl der Arbeitsstunden pro Woche und der Anzahl der Arbeitswochen pro Jahr. Die Standardannahme ist 40 Stunden pro Woche und 52 Wochen pro Jahr, was 2.080 Arbeitsstunden j\u00e4hrlich ergibt. Diese Zahlen variieren jedoch je nach Ihrer individuellen Situation.',
        'Ihren Stundensatz zu kennen ist besonders wertvoll, um die wahren Kosten Ihrer Zeit einzusch\u00e4tzen. Wenn Sie 45.000 \u20ac pro Jahr verdienen und 40 Stunden pro Woche bei 52 Wochen arbeiten, betr\u00e4gt Ihr Stundensatz etwa 21,63 \u20ac. Diese Perspektive hilft Ihnen bei Entscheidungen \u00fcber \u00dcberstunden oder freiberufliche T\u00e4tigkeiten.',
        'Beim Vergleich von Jobangeboten ist es wichtig, \u00fcber die reine Gehaltszahl hinauszuschauen. Zwei Stellen k\u00f6nnen \u00e4hnliche Jahresgeh\u00e4lter bieten, sich aber erheblich in Arbeitszeiten, Zusatzleistungen, Pendelkosten und Work-Life-Balance unterscheiden.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Angebotsvergleich: Rechnen Sie verschiedene Verg\u00fctungsstrukturen in eine gemeinsame Frequenz um',
        'Freelancing: Bestimmen Sie Ihren Stundensatz basierend auf Ihrem gew\u00fcnschten Jahreseinkommen',
        'Budgetplanung: Verstehen Sie Ihr monatliches Einkommen f\u00fcr die Ausgabenplanung',
        '\u00dcberstundenberechnung: Kennen Sie Ihren Stundensatz zur \u00dcberpr\u00fcfung der \u00dcberstundenverg\u00fctung',
        'Teilzeitbewertung: Vergleichen Sie Teilzeit-Stundensatz mit Vollzeit-Gehalts\u00e4quivalenten',
      ],
      tipsTitle: 'Tipps zur Gehaltsverhandlung',
      tips: [
        'Kennen Sie immer Ihren Stundensatz, auch als Festangestellter, um Ihre tats\u00e4chlichen Verdienste pro Arbeitsstunde zu verstehen',
        'Rechnen Sie beim Vergleich von Angeboten alles in das Jahresgehalt um f\u00fcr einen direkten Vergleich',
        'Beachten Sie, dass die zweiwochentliche Zahlung (26 Zahlungsperioden) sich von der halbmonatlichen (24 Perioden) unterscheidet',
        'Ber\u00fccksichtigen Sie unbezahlte Urlaubszeiten bei der Anpassung der Wochen pro Jahr',
        'Beziehen Sie den Wert der Zusatzleistungen (Krankenversicherung, betriebliche Altersvorsorge) in den Gesamtvergleich ein',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie rechne ich ein Jahresgehalt in einen Stundensatz um?', a: 'Teilen Sie Ihr Jahresgehalt durch die Anzahl der Arbeitswochen pro Jahr (\u00fcblicherweise 52), dann durch die Stunden pro Woche (\u00fcblicherweise 40). Beispiel: Ein Jahresgehalt von 45.000 \u20ac entspricht etwa 21,63 \u20ac pro Stunde (45.000 / 52 / 40).' },
        { q: 'Wie rechne ich einen Stundenlohn in ein Jahresgehalt um?', a: 'Multiplizieren Sie Ihren Stundenlohn mit den Arbeitsstunden pro Woche, dann mit den Arbeitswochen pro Jahr. Beispiel: 20 \u20ac/Stunde x 40 Stunden x 52 Wochen = 41.600 \u20ac pro Jahr.' },
        { q: 'Was ist ein zweiwochentliches Gehalt?', a: 'Ein zweiwochentliches Gehalt ist der Betrag, den Sie alle zwei Wochen verdienen. Es gibt 26 zweiwochentliche Zahlungsperioden pro Jahr. Um das Jahresgehalt in zweiwochentlich umzurechnen, teilen Sie durch 26.' },
        { q: 'Wie viele Arbeitsstunden hat ein Jahr?', a: 'Ein Standard-Arbeitsjahr hat 2.080 Stunden (40 Stunden x 52 Wochen). Dies ber\u00fccksichtigt jedoch keine Feiertage, Urlaub oder Krankheitstage. In Deutschland liegt die effektive Arbeitszeit unter Ber\u00fccksichtigung von Feiertagen und Urlaub bei etwa 1.700-1.800 Stunden.' },
      ],
    },
    'bmi': {
      heading: 'Body-Mass-Index (BMI) verstehen',
      paragraphs: [
        'Der Body-Mass-Index (BMI) ist ein einfaches Screening-Werkzeug, das den K\u00f6rperfettanteil anhand von Gewicht und Gr\u00f6\u00dfe einer Person sch\u00e4tzt. Er wurde vom belgischen Mathematiker Adolphe Quetelet in den 1830er Jahren entwickelt und ist nach wie vor eine der am h\u00e4ufigsten verwendeten Methoden zur Kategorisierung des Gewichtsstatus bei Erwachsenen. Die Formel teilt das Gewicht in Kilogramm durch die Gr\u00f6\u00dfe in Metern zum Quadrat (kg/m\u00b2).',
        'Der BMI wird von Gesundheitsfachleuten weltweit als schnelles Screening-Werkzeug verwendet, um m\u00f6gliche Gewichtsprobleme bei Erwachsenen zu identifizieren. Die Weltgesundheitsorganisation (WHO) definiert vier Hauptkategorien: Untergewicht (BMI unter 18,5), Normalgewicht (18,5 bis 24,9), \u00dcbergewicht (25 bis 29,9) und Adipositas (30 und dar\u00fcber).',
        'Obwohl der BMI ein n\u00fctzlicher Ausgangspunkt ist, hat er wichtige Einschr\u00e4nkungen. Er unterscheidet nicht zwischen Muskelmasse und Fettmasse, was bedeutet, dass Sportler und sehr muskul\u00f6se Personen einen hohen BMI haben k\u00f6nnen, obwohl sie wenig K\u00f6rperfett haben. Der BMI ber\u00fccksichtigt auch nicht die Fettverteilung; Bauchfett birgt ein h\u00f6heres Gesundheitsrisiko.',
        'Trotz seiner Einschr\u00e4nkungen bleibt der BMI wertvoll als Gesundheitsindikator auf Bev\u00f6lkerungsebene und als pers\u00f6nliches Screening-Werkzeug. F\u00fcr die meisten Erwachsenen liefert der BMI eine vern\u00fcnftige Einsch\u00e4tzung des Gewichtsstatus und der damit verbundenen Gesundheitsrisiken. F\u00fcr ein vollst\u00e4ndigeres Bild kombinieren Gesundheitsexperten den BMI oft mit anderen Messungen.',
      ],
      useCasesTitle: 'Wann diesen Rechner verwenden',
      useCases: [
        'Allgemeines Gesundheits-Screening: Erhalten Sie eine schnelle Einsch\u00e4tzung Ihrer Gewichtskategorie',
        'Fitness-Tracking: \u00dcberwachen Sie Ver\u00e4nderungen Ihres BMI als Teil eines Gesundheitsplans',
        'Vorbereitung auf Arztbesuche: Kennen Sie Ihren BMI vor einer \u00e4rztlichen Untersuchung',
        'Forschung: Verstehen Sie BMI-Bereiche f\u00fcr Gesundheitsbildung und Wellnessprogramme',
        'Zielsetzung: Verwenden Sie BMI-Kategorien als Richtwert f\u00fcr Gewichtsmanagement-Ziele',
      ],
      tipsTitle: 'Gesundheitstipps',
      tips: [
        'Der BMI ist ein Screening-Werkzeug, keine Diagnose; konsultieren Sie immer einen Arzt f\u00fcr Gesundheitsberatung',
        'Verfolgen Sie Ihren BMI \u00fcber die Zeit, anstatt sich auf eine einzelne Messung zu konzentrieren',
        'Kombinieren Sie den BMI mit dem Taillenumfang f\u00fcr ein besseres Bild des Gesundheitsrisikos',
        'Bedenken Sie, dass der BMI die Muskelmasse nicht ber\u00fccksichtigt; Sportler k\u00f6nnen einen h\u00f6heren BMI ohne \u00fcbersch\u00fcssiges Fett haben',
        'Konzentrieren Sie sich auf allgemeine gesunde Gewohnheiten (Ern\u00e4hrung, Bewegung, Schlaf) statt nur auf eine Zahl auf der Waage',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Was ist der BMI und wie wird er berechnet?', a: 'Der BMI (Body-Mass-Index) ist ein Ma\u00df f\u00fcr das K\u00f6rperfett basierend auf Gr\u00f6\u00dfe und Gewicht. Er wird berechnet, indem Ihr Gewicht in Kilogramm durch Ihre Gr\u00f6\u00dfe in Metern zum Quadrat geteilt wird (kg/m\u00b2). Beispiel: Eine Person mit 1,75 m und 70 kg hat einen BMI von 22,9 (70 / 1,75\u00b2).' },
        { q: 'Welche BMI-Kategorien gibt es?', a: 'Die Standard-BMI-Kategorien der WHO sind: Untergewicht (unter 18,5), Normalgewicht (18,5 bis 24,9), \u00dcbergewicht (25 bis 29,9) und Adipositas (30 und dar\u00fcber). Diese Bereiche gelten f\u00fcr Erwachsene ab 20 Jahren.' },
        { q: 'Ist der BMI ein genaues Ma\u00df f\u00fcr die Gesundheit?', a: 'Der BMI ist ein n\u00fctzliches Screening-Werkzeug, hat aber Einschr\u00e4nkungen. Er unterscheidet nicht zwischen Muskel und Fett, sodass Sportler einen hohen BMI haben k\u00f6nnen, obwohl sie gesund sind. Er ber\u00fccksichtigt auch nicht Alter, Geschlecht, Knochendichte oder Fettverteilung. Konsultieren Sie einen Arzt f\u00fcr eine vollst\u00e4ndige Bewertung.' },
        { q: 'Was ist ein gesunder BMI-Bereich?', a: 'Ein gesunder BMI liegt allgemein zwischen 18,5 und 24,9. Dieser Bereich ist mit dem geringsten Risiko f\u00fcr gewichtsbezogene Gesundheitsprobleme verbunden. Der optimale BMI kann jedoch je nach individuellen Faktoren wie Alter, Geschlecht, Ethnie und Muskelmasse variieren.' },
      ],
    },
    'mortgage': {
      heading: 'Hypotheken und Baufinanzierung verstehen',
      paragraphs: [
        'Eine Hypothek oder Baufinanzierung ist ein langfristiger Kredit zum Kauf einer Immobilie. Es ist wahrscheinlich die gr\u00f6\u00dfte finanzielle Verpflichtung, die die meisten Menschen in ihrem Leben eingehen. Das Verst\u00e4ndnis von monatlichen Raten, Zinss\u00e4tzen und Tilgungspl\u00e4nen ist entscheidend f\u00fcr fundierte Immobilienentscheidungen und die Planung Ihrer finanziellen Zukunft.',
        'Die monatliche Hypothekenrate setzt sich aus zwei Hauptkomponenten zusammen: der Tilgung (die den ausstehenden Kreditbetrag reduziert) und den Zinsen (die Kosten, die die Bank f\u00fcr das geliehene Geld berechnet). In den ersten Jahren der Hypothek flie\u00dft der gr\u00f6\u00dfte Teil jeder Rate in die Zinsen. Mit der Zeit kehrt sich dieses Verh\u00e4ltnis um.',
        'Das Eigenkapital ist ein entscheidender Faktor bei jeder Baufinanzierung. Ein h\u00f6heres Eigenkapital reduziert den Kreditbetrag, was niedrigere monatliche Raten und weniger gezahlte Zinsen bedeutet. Au\u00dferdem bieten viele Banken bessere Zinss\u00e4tze, wenn das Eigenkapital 20% des Immobilienwerts \u00fcbersteigt.',
        'In Deutschland k\u00f6nnen Zinss\u00e4tze als Festzins oder variabler Zins vereinbart werden. Ein Festzins bleibt \u00fcber die vereinbarte Zinsbindungsfrist gleich und bietet Planungssicherheit. Ein variabler Zins ist an einen Referenzzins gekoppelt und kann steigen oder fallen. Nutzen Sie diesen Rechner, um verschiedene Szenarien zu vergleichen.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Erstkauf einer Immobilie: Sch\u00e4tzen Sie die monatlichen Raten, bevor Sie eine Immobilie suchen',
        'Angebotsvergleich: Vergleichen Sie Konditionen verschiedener Banken und Finanzierungsinstitute',
        'Eigenkapitalplanung: Berechnen Sie, wie viel Sie f\u00fcr das Eigenkapital ansparen m\u00fcssen',
        'Umschuldung: Pr\u00fcfen Sie, ob es sich lohnt, Ihre aktuelle Finanzierung umzuschulden',
        'Immobilieninvestition: Analysieren Sie die Rentabilit\u00e4t eines Immobilienkaufs zur Vermietung',
      ],
      tipsTitle: 'Tipps f\u00fcr Ihre Baufinanzierung',
      tips: [
        'Bringen Sie mindestens 20% Eigenkapital ein: So vermeiden Sie Zusatzversicherungen und erhalten bessere Konditionen',
        'Vergleichen Sie Angebote von mindestens drei Banken, bevor Sie sich entscheiden',
        'Ber\u00fccksichtigen Sie die Nebenkosten: Grunderwerbsteuer, Notar, Grundbuch und Makler k\u00f6nnen 10-15% des Kaufpreises betragen',
        'Nutzen Sie M\u00f6glichkeiten zur Sondertilgung, um die Laufzeit oder die Rate zu reduzieren',
        'Die monatliche Rate sollte 30-35% Ihres Netto-Haushaltseinkommens nicht \u00fcberschreiten',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Was ist eine Hypothek?', a: 'Eine Hypothek ist ein langfristiger Kredit, der durch eine Immobilie besichert wird. Die Bank stellt das ben\u00f6tigte Kapital bereit, und der K\u00e4ufer verpflichtet sich, es in monatlichen Raten \u00fcber eine bestimmte Laufzeit zur\u00fcckzuzahlen, typischerweise 15 bis 30 Jahre.' },
        { q: 'Wie viel Eigenkapital brauche ich f\u00fcr einen Immobilienkauf?', a: 'Banken finanzieren in der Regel bis zu 80% des Immobilienwerts, sodass Sie mindestens 20% Eigenkapital ben\u00f6tigen. Zus\u00e4tzlich sollten Sie 10-15% f\u00fcr Kaufnebenkosten einplanen (Grunderwerbsteuer, Notar, Grundbuch, ggf. Makler).' },
        { q: 'Was ist der Unterschied zwischen Festzins und variablem Zins?', a: 'Bei einem Festzins bleibt die monatliche Rate w\u00e4hrend der Zinsbindungsfrist gleich und bietet Planungssicherheit. Bei einem variablen Zins wird die Rate regelm\u00e4\u00dfig an einen Referenzzins angepasst und kann steigen oder fallen.' },
        { q: 'Lohnen sich Sondertilgungen?', a: 'Sondertilgungen k\u00f6nnen Ihnen Tausende Euro an Zinsen sparen. Sie k\u00f6nnen w\u00e4hlen, ob Sie die Laufzeit verk\u00fcrzen oder die monatliche Rate senken. Eine Laufzeitverk\u00fcrzung spart in der Regel mehr Zinsen. Pr\u00fcfen Sie, ob Ihr Vertrag kostenlose Sondertilgungen erlaubt.' },
      ],
    },
    'age-calculator': {
      heading: 'Altersberechnung verstehen',
      paragraphs: [
        'Ein Altersrechner ist ein einfaches, aber \u00fcberraschend n\u00fctzliches Werkzeug, das Ihr genaues Alter ab Ihrem Geburtsdatum berechnet. W\u00e4hrend Ihr Alter in Jahren einfach zu bestimmen ist, bietet eine Aufschl\u00fcsselung in Monate, Wochen und Tage eine detailliertere Zeitperspektive.',
        'Die Berechnung selbst ist komplexer als man erwarten w\u00fcrde. Verschiedene Monate haben unterschiedliche Tageszahlen, und Schaltjahre f\u00fcgen alle vier Jahre einen zus\u00e4tzlichen Tag hinzu. Unser Rechner behandelt all diese Sonderf\u00e4lle korrekt.',
        '\u00dcber die reine Neugier hinaus hat die Kenntnis Ihres genauen Alters praktische Anwendungen. Versicherungsgesellschaften, Beh\u00f6rden und Gesundheitsdienstleister ben\u00f6tigen h\u00e4ufig pr\u00e4zise Altersberechnungen.',
        'Dieser Rechner zeigt auch, wie viele Tage bis zu Ihrem n\u00e4chsten Geburtstag verbleiben, was ihn zu einem n\u00fctzlichen Planungswerkzeug macht.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Rechtliche \u00dcberpr\u00fcfung: genaues Alter f\u00fcr rechtliche Anspr\u00fcche bestimmen',
        'Medizinische Unterlagen: pr\u00e4zises Alter f\u00fcr Gesundheitsuntersuchungen',
        'Geburtstagsplanung: genau wissen, wie viele Tage noch verbleiben',
        'Meilenstein-Tracking: einzigartige Meilensteine wie den 10.000. Tag feiern',
        'Alters\u00fcberpr\u00fcfung: Altersanforderungen f\u00fcr Programme best\u00e4tigen',
      ],
      tipsTitle: 'Interessante Altersfakten',
      tips: [
        'Eine am 29. Februar geborene Person hat nur alle 4 Jahre ihren tats\u00e4chlichen Geburtstag',
        'Mit 30 Jahren haben Sie ungef\u00e4hr 10.950 Tage gelebt',
        'Das durchschnittliche menschliche Herz schl\u00e4gt etwa 2,5 Milliarden Mal in 70 Jahren',
        'Ihr genaues Alter in Monaten ist n\u00fctzlich f\u00fcr p\u00e4diatrische Gesundheitsmeilensteine',
        'Einige Kulturen berechnen das Alter anders; in Korea ist man bei der Geburt bereits 1 Jahr alt',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie wird das Alter genau berechnet?', a: 'Das Alter wird berechnet, indem die Differenz zwischen dem aktuellen Datum und Ihrem Geburtsdatum ermittelt wird. Der Rechner ber\u00fccksichtigt unterschiedliche Monatsl\u00e4ngen und Schaltjahre.' },
        { q: 'Ber\u00fccksichtigt dieser Rechner Schaltjahre?', a: 'Ja, der Rechner ber\u00fccksichtigt Schaltjahre vollst\u00e4ndig.' },
        { q: 'Wie genau ist dieser Altersrechner?', a: 'Der Rechner ist auf den Tag genau. Er verwendet Standard-Datumsarithmetik.' },
      ],
    },
    'date-difference': {
      heading: 'Datumsdifferenz berechnen',
      paragraphs: [
        'Ein Datumsrechner bestimmt die genaue Dauer zwischen zwei Daten, ausgedr\u00fcckt in Tagen, Wochen, Monaten und Jahren. Dieses Werkzeug ist unverzichtbar f\u00fcr Projektmanagement, rechtliche Fristen und Veranstaltungsplanung.',
        'Die Berechnung von Datumsdifferenzen ist komplexer als einfache Subtraktion, da unser Kalender unregelm\u00e4\u00dfig aufgebaut ist. Monate variieren von 28 bis 31 Tagen, und Schaltjahre f\u00fcgen einen zus\u00e4tzlichen Tag hinzu.',
        'Im Gesch\u00e4ftsleben sind Datumsberechnungen entscheidend f\u00fcr Vertragsmanagement, Zahlungsfristen, Garantiezeiten und Projektpl\u00e4ne.',
        'Dieses Werkzeug liefert die Differenz in mehreren Formaten: Gesamttage, Gesamtwochen, Gesamtmonate und eine kombinierte Aufschl\u00fcsselung in Jahre-Monate-Tage.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Projektmanagement: Projektdauer berechnen',
        'Rechtliche Fristen: genaue Tageszahl f\u00fcr Verj\u00e4hrungsfristen bestimmen',
        'Schwangerschaftsverfolgung: Schwangerschaftswochen berechnen',
        'Reiseplanung: Reisedauer ermitteln',
        'Vertragsmanagement: Laufzeit von Vereinbarungen berechnen',
      ],
      tipsTitle: 'Tipps f\u00fcr Datumsberechnungen',
      tips: [
        'Das Enddatum wird normalerweise nicht in die Berechnung einbezogen',
        'F\u00fcr Werktage m\u00fcssen Wochenenden und Feiertage abgezogen werden',
        'Ein Monat kann je nach beteiligten Monaten 28 bis 31 Tage bedeuten',
        'Schaltjahre treten in durch 4 teilbaren Jahren auf',
        'F\u00fcr wiederkehrende Ereignisse hilft die genaue Tageszahl bei der Planung',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie werden Monate in einer Datumsdifferenz berechnet?', a: 'Monate werden auf Basis von Kalendermonaten berechnet, nicht einer festen 30-Tage-Periode.' },
        { q: 'Ist das Enddatum eingeschlossen oder ausgeschlossen?', a: 'Dieser Rechner z\u00e4hlt die Tage zwischen Start- und Enddatum, ohne das Enddatum einzuschlie\u00dfen.' },
        { q: 'Wie werden Schaltjahre behandelt?', a: 'Der Rechner ber\u00fccksichtigt Schaltjahre korrekt.' },
      ],
    },
    'tip-calculator': {
      heading: 'Trinkgeld verstehen',
      paragraphs: [
        'Trinkgeld ist in vielen L\u00e4ndern eine \u00fcbliche Praxis, besonders in der Gastronomie und im Dienstleistungssektor. Ein Trinkgeldrechner vereinfacht die Berechnung des angemessenen Trinkgeldes basierend auf dem Rechnungsbetrag und dem gew\u00fcnschten Prozentsatz.',
        'Die Trinkgeldkultur unterscheidet sich weltweit erheblich. In den USA sind 15-20% Standard. In vielen europ\u00e4ischen L\u00e4ndern ist das Trinkgeld oft bereits im Preis enthalten. In Japan gilt Trinkgeld sogar als unh\u00f6flich.',
        'In Deutschland ist Trinkgeld \u00fcblich, aber nicht so hoch wie in den USA. Typisch sind 5-10% in Restaurants, aufgerundet auf einen glatten Betrag. In Caf\u00e9s rundet man oft einfach auf.',
        'Beim Aufteilen der Rechnung teilt dieser Rechner sowohl das Trinkgeld als auch den Gesamtbetrag gleichm\u00e4\u00dfig unter der Anzahl der Personen auf.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Restaurantbesuche: Trinkgeld schnell berechnen',
        'Gruppenessen: Rechnung gleichm\u00e4\u00dfig aufteilen',
        'Lieferbestellungen: angemessenes Trinkgeld bestimmen',
        'Dienstleister: Trinkgeld f\u00fcr Friseure oder Taxifahrer berechnen',
        'Reisen: richtiges Trinkgeld in L\u00e4ndern mit anderen Gepflogenheiten',
      ],
      tipsTitle: 'Trinkgeld-Etikette',
      tips: [
        'In Deutschland sind 5-10% Trinkgeld im Restaurant \u00fcblich',
        'Berechnen Sie das Trinkgeld auf den Nettobetrag',
        'Bei gro\u00dfen Gruppen ist manchmal ein Service bereits enthalten',
        'Sagen Sie dem Kellner direkt den Gesamtbetrag, den Sie zahlen m\u00f6chten',
        'In Cafes und Bars ist Aufrunden \u00fcblich',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie viel Trinkgeld ist in Deutschland \u00fcblich?', a: 'In Deutschland sind 5-10% in Restaurants \u00fcblich. Man rundet oft einfach auf einen glatten Betrag auf.' },
        { q: 'Muss man in Deutschland Trinkgeld geben?', a: 'Trinkgeld ist in Deutschland freiwillig, aber \u00fcblich. Servicekr\u00e4fte erhalten ein festes Gehalt, aber Trinkgeld wird als Anerkennung guten Services erwartet.' },
        { q: 'Wie gibt man in Deutschland Trinkgeld?', a: 'Man sagt dem Kellner den gew\u00fcnschten Gesamtbetrag direkt beim Bezahlen, z.B. bei einer Rechnung von 27,50\u20ac sagt man 30\u20ac.' },
      ],
    },
    'discount-calculator': {
      heading: 'Rabatte und Angebotspreise verstehen',
      paragraphs: [
        'Ein Rabattrechner ist ein praktisches Werkzeug, das den Endpreis eines Artikels nach Anwendung eines prozentualen Rabatts bestimmt. Er zeigt sowohl die Ersparnis als auch den tats\u00e4chlich zu zahlenden Preis.',
        'Rabatte sind eine der h\u00e4ufigsten Preisstrategien im Einzelhandel. Gesch\u00e4fte nutzen Prozent-Aktionen und Ausverkauf, um Kunden anzulocken und Lagerbestand abzubauen.',
        'Bei der Bewertung von Rabatten ist es wichtig, den Originalpreis sorgf\u00e4ltig zu betrachten. Einige H\u00e4ndler erh\u00f6hen den Originalpreis vor dem Rabatt, um das Angebot besser erscheinen zu lassen.',
        'Gestaffelte Rabatte k\u00f6nnen zu erheblichen Einsparungen f\u00fchren. 20% Rabatt plus 10% zus\u00e4tzlich ergeben nicht 30% Gesamtrabatt, sondern 28%.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Einkaufen: Endpreis bei Verkaufsaktionen berechnen',
        'Preisvergleich: rabattierte Preise zwischen Gesch\u00e4ften vergleichen',
        'Budgetplanung: pr\u00fcfen, ob ein Angebotspreis ins Budget passt',
        'Gesch\u00e4ftspreise: Mengenrabatte berechnen',
        'Gutscheine: Ersparnis durch Prozent-Gutscheine ermitteln',
      ],
      tipsTitle: 'Clevere Einkaufstipps',
      tips: [
        'Vergleichen Sie den Angebotspreis immer mit dem regul\u00e4ren Preis bei anderen H\u00e4ndlern',
        '50% Rabatt bedeutet, Sie zahlen die H\u00e4lfte; 75% bedeutet ein Viertel',
        'Vorsicht bei Aktionen mit bis zu X% Rabatt',
        'Berechnen Sie die Kosten pro Nutzung, um den wahren Wert zu bestimmen',
        'Legen Sie ein Budget fest, bevor Sie bei Angeboten einkaufen',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie berechne ich einen prozentualen Rabatt?', a: 'Multiplizieren Sie den Originalpreis mit dem Rabattprozentsatz und teilen Sie durch 100. Ziehen Sie das Ergebnis vom Originalpreis ab.' },
        { q: 'Wie funktionieren gestaffelte Rabatte?', a: 'Der zweite Rabatt wird auf den bereits reduzierten Preis angewendet. 20% + 10% auf 100\u20ac ergibt 72\u20ac, nicht 70\u20ac.' },
        { q: 'Ist ein gr\u00f6\u00dferer Rabatt immer besser?', a: 'Nicht unbedingt. Vergleichen Sie immer den Endpreis mit \u00e4hnlichen Produkten anderer Marken.' },
      ],
    },
    'unit-converter': {
      heading: 'Einheitenumrechnungen verstehen',
      paragraphs: [
        'Die Umrechnung von Einheiten ist eine grundlegende F\u00e4higkeit in Wissenschaft, Technik, Kochen, Reisen und Alltag. Unser Umrechner unterst\u00fctzt drei Hauptkategorien: L\u00e4nge, Gewicht und Temperatur.',
        'Das metrische System wird von der gro\u00dfen Mehrheit der L\u00e4nder weltweit verwendet und basiert auf Zehnerpotenzen. Das imperiale System, haupts\u00e4chlich in den USA verwendet, hat weniger intuitive Beziehungen.',
        'Die Temperaturumrechnung ist einzigartig, da die Skalen keinen gemeinsamen Nullpunkt teilen. Die Celsius-Skala setzt 0 am Gefrierpunkt des Wassers, Fahrenheit bei 32.',
        'Genaue Einheitenumrechnung ist in Bereichen wie Wissenschaft, Medizin und Technik kritisch, wo Fehler schwerwiegende Folgen haben k\u00f6nnen.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Kochen: Rezeptma\u00dfe zwischen metrisch und imperial umrechnen',
        'Reisen: Entfernungen, Gewichte und Temperaturen im Ausland verstehen',
        'Wissenschaft und Technik: zwischen Messsystemen umrechnen',
        'Einkaufen: Produktgr\u00f6\u00dfen und -gewichte international vergleichen',
        'Gesundheit und Fitness: K\u00f6rpergewicht und Ma\u00dfe umrechnen',
      ],
      tipsTitle: 'Schnelle Umrechnungstipps',
      tips: [
        '1 Zoll entspricht genau 2,54 cm; 1 Fu\u00df entspricht 30,48 cm',
        '1 kg entspricht ungef\u00e4hr 2,2 Pfund',
        'F\u00fcr eine grobe Celsius-zu-Fahrenheit-Umrechnung: verdoppeln und 30 addieren',
        '1 Meile entspricht ungef\u00e4hr 1,6 km',
        '1 Unze entspricht ungef\u00e4hr 28,35 Gramm',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie rechne ich Celsius in Fahrenheit um?', a: 'Multiplizieren Sie die Celsius-Temperatur mit 9/5 und addieren Sie 32.' },
        { q: 'Was ist der Unterschied zwischen metrisch und imperial?', a: 'Das metrische System basiert auf Zehnerpotenzen (Meter, Gramm). Das imperiale System verwendet Fu\u00df, Pfund und Gallonen.' },
        { q: 'Wie genau sind diese Umrechnungen?', a: 'Unsere Umrechnungen verwenden Standard-Umrechnungsfaktoren und sind auf mindestens 4 Dezimalstellen genau.' },
      ],
    },
    'fuel-cost': {
      heading: 'Kraftstoffkosten verstehen',
      paragraphs: [
        'Ein Kraftstoffkostenrechner hilft Ihnen, die gesamten Spritkosten f\u00fcr jede Fahrt basierend auf drei Schl\u00fcsselfaktoren zu sch\u00e4tzen: Entfernung, Kraftstoffverbrauch Ihres Fahrzeugs und aktueller Spritpreis.',
        'Der Kraftstoffverbrauch wird in Europa in Litern pro 100 Kilometer (L/100km) angegeben, wobei niedrigere Werte besser sind.',
        'Die Kraftstoffpreise k\u00f6nnen je nach Standort, Kraftstoffart und Marktbedingungen erheblich variieren. Benzinpreise k\u00f6nnen zwischen Tankstellen in derselben Stadt um 10-20 Cent pro Liter schwanken.',
        '\u00dcber die Reiseplanung hinaus ist das Verst\u00e4ndnis der Kraftstoffkosten wichtig f\u00fcr finanzielle Entscheidungen wie die Wahl zwischen Fahrzeugen oder die Bewertung von Hybrid- oder Elektroalternativen.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Reisebudget: Spritkosten vor einer langen Fahrt sch\u00e4tzen',
        'Pendelkosten: monatliche Kraftstoffausgaben berechnen',
        'Fahrzeugvergleich: Kraftstoffkosten verschiedener Fahrzeuge vergleichen',
        'Gesch\u00e4ftsreisen: erstattungsf\u00e4hige Kraftstoffkosten berechnen',
        'Fahrgemeinschaften: Kosten fair aufteilen',
      ],
      tipsTitle: 'Spritspar-Tipps',
      tips: [
        'Korrekter Reifendruck kann den Verbrauch um 3% oder mehr senken',
        'Aggressives Fahren vermeiden; schnelles Beschleunigen erh\u00f6ht den Verbrauch erheblich',
        'Unn\u00f6tiges Gewicht aus dem Fahrzeug entfernen',
        'Tempomat auf der Autobahn nutzen',
        'Route planen, um Staus zu vermeiden',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie finde ich den Verbrauch meines Autos?', a: 'Schauen Sie im Handbuch Ihres Fahrzeugs nach oder berechnen Sie ihn selbst: tanken Sie voll, notieren Sie den Kilometerstand, fahren Sie normal, tanken Sie erneut voll und teilen Sie die getankten Liter durch die gefahrenen Kilometer mal 100.' },
        { q: 'Warum weicht mein tats\u00e4chlicher Verbrauch von den Herstellerangaben ab?', a: 'Herstellerangaben werden unter kontrollierten Laborbedingungen gemessen. Der reale Verbrauch variiert je nach Fahrstil, Verkehr, Gel\u00e4nde und Wetter.' },
        { q: 'Wie beeinflusst die Geschwindigkeit den Verbrauch?', a: 'Die meisten Fahrzeuge erreichen ihre optimale Effizienz bei 80-110 km/h. Bei h\u00f6heren Geschwindigkeiten steigt der Verbrauch deutlich.' },
      ],
    },
    'currency-converter': {
      heading: 'W\u00e4hrungsumrechnung verstehen',
      paragraphs: [
        'Ein W\u00e4hrungsrechner ist ein unverzichtbares Werkzeug f\u00fcr internationale Reisende, Online-K\u00e4ufer und Gesch\u00e4ftsleute. Dieser Rechner verwendet regelm\u00e4\u00dfig aktualisierte Referenzkurse der Europ\u00e4ischen Zentralbank und von Marktdatenquellen als schnelle Referenz.',
        'Wechselkurse werden durch den Devisenmarkt (Forex) bestimmt, den gr\u00f6\u00dften Finanzmarkt der Welt mit \u00fcber 6 Billionen Dollar t\u00e4glichem Handelsvolumen.',
        'Beim W\u00e4hrungstausch erhalten Sie selten den Mittelkurs. Banken und Wechselstuben berechnen einen Aufschlag von typischerweise 1-5%.',
        'Zu den wichtigsten Weltw\u00e4hrungen geh\u00f6ren der US-Dollar (USD), der Euro (EUR), das Britische Pfund (GBP) und der Japanische Yen (JPY).',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Reiseplanung: Kosten in der Heimatw\u00e4hrung sch\u00e4tzen',
        'Online-Shopping: Preise internationaler Shops umrechnen',
        'Gesch\u00e4ftsrechnungen: Betr\u00e4ge zwischen W\u00e4hrungen umrechnen',
        'Investitionsanalyse: Renditen in verschiedenen W\u00e4hrungsm\u00e4rkten vergleichen',
        '\u00dcberweisungen: den empfangenen Betrag bei Auslands\u00fcberweisungen sch\u00e4tzen',
      ],
      tipsTitle: 'W\u00e4hrungstausch-Tipps',
      tips: [
        'Vermeiden Sie den Geldwechsel am Flughafen; die Kurse sind typischerweise 5-10% schlechter',
        'Verwenden Sie Kreditkarten ohne Auslandsgeb\u00fchren f\u00fcr die besten Wechselkurse',
        '\u00dcberwachen Sie Wechselkurse vor einer Reise',
        'Achten Sie auf dynamische W\u00e4hrungsumrechnung (DCC) an ausl\u00e4ndischen Geldautomaten',
        'F\u00fcr gro\u00dfe \u00dcberweisungen bieten Online-Dienste oft bessere Kurse als traditionelle Banken',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Sind die Wechselkurse in diesem Rechner genau?', a: 'Die Kurse sind ungef\u00e4hr und dienen nur als Referenz. F\u00fcr tats\u00e4chliche Transaktionen pr\u00fcfen Sie immer den aktuellen Kurs bei Ihrer Bank.' },
        { q: 'Was ist der Mittelkurs?', a: 'Der Mittelkurs ist der Durchschnitt zwischen Kauf- und Verkaufspreis zweier W\u00e4hrungen. Er ist der fairste verf\u00fcgbare Kurs, aber nur f\u00fcr Gro\u00dfbanken zug\u00e4nglich.' },
        { q: 'Warum bekomme ich bei der Bank einen anderen Kurs?', a: 'Banken f\u00fcgen dem Mittelkurs einen Aufschlag hinzu. Dieser kann 1-5% betragen.' },
      ],
    },
    'timezone-converter': {
      heading: 'Zeitzonen verstehen',
      paragraphs: [
        'Zeitzonen sind Regionen der Erde, die dieselbe Standardzeit beobachten. Die Welt ist in 24 prim\u00e4re Zeitzonen unterteilt, die jeweils etwa 15 L\u00e4ngengrade umfassen.',
        'Das moderne Zeitzonensystem wurde im sp\u00e4ten 19. Jahrhundert eingef\u00fchrt, um die Zeitmessung f\u00fcr Eisenbahnfahrpl\u00e4ne zu standardisieren.',
        'Die Sommerzeit (MESZ) f\u00fcgt den Zeitzonen-Umrechnungen Komplexit\u00e4t hinzu. Die meisten europ\u00e4ischen L\u00e4nder stellen die Uhren im Fr\u00fchjahr eine Stunde vor und im Herbst zur\u00fcck.',
        'Dieser Umrechner nutzt die IANA-Zeitzonendatenbank \u00fcber die Intl-API des Browsers f\u00fcr pr\u00e4zise Sommerzeit-\u00dcberg\u00e4nge.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Remote-Arbeit: Meetings \u00fcber Zeitzonen hinweg planen',
        'Reisen: Zeitplan bei Besuch einer anderen Zeitzone planen',
        'Internationale Anrufe: richtige Zeit f\u00fcr Anrufe ins Ausland finden',
        'Live-Events: lokale Sendezeit internationaler Events bestimmen',
        'Gesch\u00e4ft: Fristen zwischen globalen B\u00fcros koordinieren',
      ],
      tipsTitle: 'Zeitzonen-Tipps',
      tips: [
        'UTC ist der globale Zeitstandard und \u00e4ndert sich nicht mit der Sommerzeit',
        'Die Internationale Datumsgrenze verl\u00e4uft ungef\u00e4hr entlang des 180. Meridians',
        'Indien verwendet eine einzige Zeitzone (UTC+5:30) f\u00fcr das gesamte Land',
        'China verwendet eine einzige Zeitzone (UTC+8) trotz seiner gro\u00dfen Ost-West-Ausdehnung',
        'Bei internationalen Meetings Zeiten finden, die f\u00fcr alle in der Arbeitszeit liegen',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Was ist UTC?', a: 'UTC (Koordinierte Weltzeit) ist der prim\u00e4re Zeitstandard. Er \u00e4ndert sich nicht mit der Sommerzeit und dient als Referenzpunkt f\u00fcr alle Zeitzonen.' },
        { q: 'Was ist die Sommerzeit?', a: 'Die Sommerzeit ist die Praxis, die Uhren in den w\u00e4rmeren Monaten um eine Stunde vorzustellen. Nicht alle L\u00e4nder folgen dieser Praxis.' },
        { q: 'Warum haben einige Zeitzonen 30-Minuten-Verschiebungen?', a: 'Mehrere Regionen nutzen 30- oder 45-Minuten-Verschiebungen gegen\u00fcber UTC, um ihre Uhren besser an die Sonnenzeit anzupassen.' },
      ],
    },
    'retirement-calculator': {
      heading: 'Altersvorsorge-Planung verstehen',
      paragraphs: [
        'Die Altersvorsorge-Planung ist eine der wichtigsten finanziellen Aktivit\u00e4ten. Dieser Rechner projiziert den zuk\u00fcnftigen Wert Ihrer Ersparnisse basierend auf aktuellen R\u00fccklagen, monatlichen Beitr\u00e4gen, erwarteter Rendite und der Zeit bis zum Ruhestand.',
        'Die Kraft des Zinseszinses ist der Motor des Wachstums der Altersvorsorge. Fr\u00fch anfangen und regelm\u00e4\u00dfig beitragen, selbst bescheidene Betr\u00e4ge, kann \u00fcber Jahrzehnte betr\u00e4chtliche Summen ergeben.',
        'Die 4%-Regel ist eine weit verbreitete Planungsrichtlinie, die vorschl\u00e4gt, im ersten Ruhestandsjahr 4% der Ersparnisse zu entnehmen und diesen Betrag j\u00e4hrlich an die Inflation anzupassen.',
        'Inflation ist der stille Zerst\u00f6rer der Kaufkraft. Selbst bei einer moderaten Inflationsrate von 3% wird 1.000.000\u20ac in 30 Jahren nur noch die Kaufkraft von etwa 412.000\u20ac in heutigen Euro haben.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Zielsetzung: bestimmen, wie viel Sie sparen m\u00fcssen',
        'Beitragsplanung: den optimalen monatlichen Sparbetrag finden',
        'Szenarioanalyse: verschiedene Renditen und Beitr\u00e4ge vergleichen',
        'Fr\u00fchverrentung: pr\u00fcfen, ob Ihre Ersparnisse fr\u00fche Rente erm\u00f6glichen',
        'Arbeitgeberzusch\u00fcsse: betriebliche Altersvorsorge ber\u00fccksichtigen',
      ],
      tipsTitle: 'Tipps zur Altersvorsorge',
      tips: [
        'Beginnen Sie so fr\u00fch wie m\u00f6glich zu sparen; Zeit ist der m\u00e4chtigste Faktor',
        'Versuchen Sie, mindestens 15% Ihres Bruttoeinkommens f\u00fcr die Altersvorsorge zu sparen',
        'Nutzen Sie Arbeitgeberzusch\u00fcsse zur betrieblichen Altersvorsorge voll aus',
        'Diversifizieren Sie Ihre Anlagen \u00fcber Aktien, Anleihen und andere Anlageklassen',
        'Erh\u00f6hen Sie Ihre Beitr\u00e4ge j\u00e4hrlich um mindestens 1%',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Wie viel muss ich f\u00fcr den Ruhestand sparen?', a: 'Eine Faustregel ist das 25-Fache Ihrer j\u00e4hrlichen Ausgaben. Wenn Sie 40.000\u20ac pro Jahr ausgeben, ben\u00f6tigen Sie etwa 1.000.000\u20ac.' },
        { q: 'Was ist eine realistische j\u00e4hrliche Rendite?', a: 'Historisch hat ein diversifiziertes Aktienportfolio etwa 7-10% j\u00e4hrlich vor Inflation erbracht.' },
        { q: 'Was ist die 4%-Regel?', a: 'Sie empfiehlt, im ersten Ruhestandsjahr 4% der Ersparnisse zu entnehmen. Basierend auf historischen Daten hat diese Strategie eine hohe Wahrscheinlichkeit, mindestens 30 Jahre zu halten.' },
      ],
    },
    'calorie-calculator': {
      heading: 'Kalorienbedarf und die Mifflin-St Jeor Gleichung verstehen',
      paragraphs: [
        'Kalorien sind die Energieeinheit, die unser K\u00f6rper f\u00fcr alle Funktionen nutzt, von grundlegenden biologischen Prozessen wie Atmen bis hin zu k\u00f6rperlichen Aktivit\u00e4ten wie Gehen und Sport.',
        'Dieser Rechner verwendet die Mifflin-St Jeor Gleichung, die von der American Dietetic Association als genaueste Formel zur Sch\u00e4tzung des Grundumsatzes (BMR) angesehen wird.',
        'Ihr Gesamtenergieumsatz (TDEE) ist Ihr BMR multipliziert mit einem Aktivit\u00e4tsfaktor. Die Multiplikatoren reichen von 1,2 f\u00fcr sitzende T\u00e4tigkeiten bis 1,9 f\u00fcr extrem aktive Personen.',
        'Zum Abnehmen m\u00fcssen Sie ein Kaloriendefizit schaffen, indem Sie weniger als Ihren TDEE essen. Ein Defizit von 500 kcal pro Tag f\u00fchrt zu etwa 0,45 kg Gewichtsverlust pro Woche.',
      ],
      useCasesTitle: 'H\u00e4ufige Anwendungsf\u00e4lle',
      useCases: [
        'Abnehmen: Kalorienziel f\u00fcr ein nachhaltiges Defizit bestimmen',
        'Muskelaufbau: Kalorienp\u00fcberschuss f\u00fcr mageren Muskelaufbau berechnen',
        'Gewicht halten: t\u00e4glichen Kalorienbedarf ermitteln',
        'Mahlzeitenplanung: Tagesziel f\u00fcr ausgewogene Mahlzeiten nutzen',
        'Fitness-Tracking: Kalorienbewusstsein mit Bewegungstracking kombinieren',
      ],
      tipsTitle: 'Ern\u00e4hrungstipps',
      tips: [
        'Ein moderates Kaloriendefizit von 250-500 kcal pro Tag ist nachhaltiger als extreme Einschr\u00e4nkung',
        'Proteinzufuhr von 1,6-2,2g pro kg K\u00f6rpergewicht unterst\u00fctzt den Muskelerhalt',
        'Gehen Sie nicht unter 1.200 kcal/Tag (Frauen) oder 1.500 kcal/Tag (M\u00e4nner) ohne \u00e4rztliche Aufsicht',
        'Verfolgen Sie Ihre Nahrungsaufnahme mindestens 2 Wochen lang',
        'Konzentrieren Sie sich auf n\u00e4hrstoffreiche Lebensmittel statt nur Kalorien zu z\u00e4hlen',
      ],
      faqTitle: 'H\u00e4ufig gestellte Fragen',
      faqs: [
        { q: 'Was ist der Unterschied zwischen BMR und TDEE?', a: 'Der BMR (Grundumsatz) sind die Kalorien, die Ihr K\u00f6rper im Ruhezustand ben\u00f6tigt. Der TDEE umfasst den BMR plus die durch t\u00e4gliche Aktivit\u00e4ten verbrannten Kalorien.' },
        { q: 'Wie genau ist dieser Rechner?', a: 'Die Mifflin-St Jeor Gleichung ist die genaueste Formel, typischerweise innerhalb von 10% der tats\u00e4chlichen Werte.' },
        { q: 'Warum sinkt der Kalorienbedarf mit dem Alter?', a: 'Haupts\u00e4chlich durch den nat\u00fcrlichen Verlust von Muskelmasse (Sarkopenie), der den BMR senkt. Regelm\u00e4\u00dfiges Krafttraining kann diesen R\u00fcckgang verlangsamen.' },
      ],
    },
  },
  cards: [
    { id: 'compound-interest', title: 'Zinseszinsrechner', description: 'Berechnen Sie Zinseszinsen auf Ihre Ersparnisse und Investitionen mit monatlichen Einzahlungen.' },
    { id: 'loan', title: 'Kreditrechner', description: 'Berechnen Sie monatliche Raten, Gesamtzinsen und sehen Sie den vollst\u00e4ndigen Tilgungsplan.' },
    { id: 'percentage', title: 'Prozentrechner', description: 'Berechnen Sie Prozents\u00e4tze schnell in drei verschiedenen Modi.' },
    { id: 'salary', title: 'Gehaltsrechner', description: 'Rechnen Sie zwischen Stundenlohn, Monatslohn und Jahresgehalt um.' },
    { id: 'bmi', title: 'BMI Rechner', description: 'Berechnen Sie Ihren Body-Mass-Index und erfahren Sie Ihre Gewichtskategorie.' },
    { id: 'mortgage', title: 'Hypothekenrechner', description: 'Berechnen Sie Ihre monatliche Rate, Gesamtzinsen und sehen Sie den Tilgungsplan f\u00fcr Ihre Baufinanzierung.' },
    { id: 'age-calculator', title: 'Altersrechner', description: 'Berechnen Sie Ihr genaues Alter in Jahren, Monaten und Tagen.' },
    { id: 'date-difference', title: 'Datumsunterschied', description: 'Berechnen Sie die genaue Anzahl von Tagen, Wochen und Monaten zwischen zwei Daten.' },
    { id: 'tip-calculator', title: 'Trinkgeldrechner', description: 'Berechnen Sie das Trinkgeld und teilen Sie die Rechnung zwischen mehreren Personen.' },
    { id: 'discount-calculator', title: 'Rabattrechner', description: 'Berechnen Sie den Endpreis nach einem Rabatt und wie viel Sie sparen.' },
    { id: 'unit-converter', title: 'Einheitenumrechner', description: 'Wandeln Sie zwischen L\u00e4ngen-, Gewichts- und Temperatureinheiten um.' },
    { id: 'fuel-cost', title: 'Kraftstoffkostenrechner', description: 'Sch\u00e4tzen Sie die gesamten Kraftstoffkosten basierend auf Entfernung und Verbrauch.' },
    { id: 'currency-converter', title: 'W\u00e4hrungsrechner', description: 'Rechnen Sie zwischen 20 Weltw\u00e4hrungen mit ungef\u00e4hren Wechselkursen um.' },
    { id: 'timezone-converter', title: 'Zeitzonen-Umrechner', description: 'Rechnen Sie die Uhrzeit zwischen den wichtigsten Zeitzonen der Welt um.' },
    { id: 'retirement-calculator', title: 'Rentenrechner', description: 'Projizieren Sie Ihre Altersvorsorge mit Zinseszins und Inflationsanpassung.' },
    { id: 'calorie-calculator', title: 'Kalorienrechner', description: 'Berechnen Sie Ihren t\u00e4glichen Kalorienbedarf basierend auf Alter, Gewicht, Gr\u00f6\u00dfe und Aktivit\u00e4t.' },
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
  ageCalculator: {
    seoTitle: 'Altersrechner \u2014 Wie alt bin ich?',
    seoDescription: 'Berechnen Sie Ihr genaues Alter in Jahren, Monaten und Tagen. Finden Sie heraus, wie viele Tage alt Sie sind.',
    seoKeywords: ['Altersrechner', 'wie alt bin ich', 'Alter berechnen', 'Alter in Tagen'],
    title: 'Altersrechner',
    subtitle: 'Geben Sie Ihr Geburtsdatum ein, um Ihr genaues Alter in Jahren, Monaten und Tagen zu berechnen.',
    birthDate: 'Geburtsdatum',
    yourAge: 'Ihr Alter',
    years: 'Jahre',
    months: 'Monate',
    days: 'Tage',
    totalMonths: 'Monate gesamt',
    totalWeeks: 'Wochen gesamt',
    totalDays: 'Tage gesamt',
    nextBirthday: 'Tage bis zum Geburtstag',
  },
  dateDifference: {
    seoTitle: 'Datumsrechner \u2014 Tage zwischen Daten berechnen',
    seoDescription: 'Berechnen Sie die Anzahl der Tage, Wochen, Monate und Jahre zwischen zwei Daten.',
    seoKeywords: ['Datumsrechner', 'Tage zwischen Daten', 'Datumsdifferenz', 'Tage berechnen'],
    title: 'Datumsrechner',
    subtitle: 'Berechnen Sie die genaue Anzahl von Tagen, Wochen, Monaten und Jahren zwischen zwei Daten.',
    startDate: 'Startdatum',
    endDate: 'Enddatum',
    difference: 'Unterschied',
    years: 'Jahre',
    months: 'Monate',
    days: 'Tage',
    totalDays: 'Tage gesamt',
    totalWeeks: 'Wochen gesamt',
    totalMonths: 'Monate gesamt',
    weeksAnd: 'und',
    weeksAndDays: 'Wochen & Tage',
  },
  tipCalculator: {
    seoTitle: 'Trinkgeldrechner \u2014 Trinkgeld berechnen & Rechnung teilen',
    seoDescription: 'Berechnen Sie das Trinkgeld und teilen Sie die Rechnung zwischen mehreren Personen.',
    seoKeywords: ['Trinkgeldrechner', 'Rechnung teilen', 'Trinkgeld berechnen'],
    title: 'Trinkgeldrechner',
    subtitle: 'Berechnen Sie das Trinkgeld, den Gesamtbetrag und teilen Sie ihn zwischen beliebig vielen Personen.',
    billAmount: 'Rechnungsbetrag (\u20ac)',
    tipPercentage: 'Trinkgeld (%)',
    splitBetween: 'Aufteilen zwischen (Personen)',
    tipAmount: 'Trinkgeldbetrag',
    totalAmount: 'Gesamtbetrag',
    perPerson: 'Pro Person',
    tipPerPerson: 'Trinkgeld pro Person',
  },
  discountCalculator: {
    seoTitle: 'Rabattrechner \u2014 Endpreis & Ersparnis berechnen',
    seoDescription: 'Berechnen Sie den Endpreis nach einem Rabatt und sehen Sie, wie viel Sie sparen.',
    seoKeywords: ['Rabattrechner', 'Preis nach Rabatt', 'Ersparnis berechnen'],
    title: 'Rabattrechner',
    subtitle: 'Berechnen Sie den Endpreis nach einem Rabatt und sehen Sie, wie viel Sie sparen.',
    originalPrice: 'Originalpreis (\u20ac)',
    discountPercent: 'Rabatt (%)',
    originalPriceLabel: 'Originalpreis',
    youSave: 'Sie sparen',
    finalPrice: 'Endpreis',
  },
  unitConverter: {
    seoTitle: 'Einheitenumrechner \u2014 L\u00e4nge, Gewicht & Temperatur',
    seoDescription: 'Rechnen Sie zwischen metrischen und imperialen Einheiten f\u00fcr L\u00e4nge, Gewicht und Temperatur um.',
    seoKeywords: ['Einheitenumrechner', 'Ma\u00dfeinheiten umrechnen', 'cm in Zoll', 'kg in Pfund'],
    title: 'Einheitenumrechner',
    subtitle: 'Rechnen Sie sofort zwischen L\u00e4ngen-, Gewichts- und Temperatureinheiten um.',
    length: 'L\u00e4nge',
    weight: 'Gewicht',
    temperature: 'Temperatur',
    value: 'Wert',
    from: 'Von',
    to: 'Nach',
    swap: 'Tauschen',
    result: 'Ergebnis',
  },
  fuelCost: {
    seoTitle: 'Kraftstoffkostenrechner \u2014 Spritkosten berechnen',
    seoDescription: 'Berechnen Sie die Kraftstoffkosten f\u00fcr jede Fahrt basierend auf Entfernung, Verbrauch und Spritpreis.',
    seoKeywords: ['Kraftstoffkostenrechner', 'Spritkosten', 'Benzinkosten', 'Verbrauchsrechner'],
    title: 'Kraftstoffkostenrechner',
    subtitle: 'Sch\u00e4tzen Sie die Gesamtkosten f\u00fcr Kraftstoff basierend auf Entfernung, Verbrauch und Spritpreis.',
    distance: 'Entfernung (km)',
    fuelEfficiency: 'Verbrauch (L/100km)',
    fuelPrice: 'Kraftstoffpreis (\u20ac/Liter)',
    fuelNeeded: 'Kraftstoff ben\u00f6tigt',
    fuelUnit: 'Liter',
    costPerUnit: 'Kosten pro km',
    totalCost: 'Gesamtkosten',
  },
  currencyConverter: {
    seoTitle: 'W\u00e4hrungsrechner \u2014 Wechselkursrechner',
    seoDescription: 'Rechnen Sie zwischen 20 Weltw\u00e4hrungen mit ungef\u00e4hren Wechselkursen um.',
    seoKeywords: ['W\u00e4hrungsrechner', 'Wechselkurs', 'Geld umrechnen', 'EUR in USD'],
    title: 'W\u00e4hrungsrechner',
    subtitle: 'Rechnen Sie zwischen den wichtigsten Weltw\u00e4hrungen mit ungef\u00e4hren Wechselkursen um.',
    amount: 'Betrag',
    from: 'Von',
    to: 'Nach',
    swap: 'W\u00e4hrungen tauschen',
    result: 'Umgerechneter Betrag',
    disclaimer: 'Die Wechselkurse sind ungef\u00e4hr und dienen nur als Referenz. Sie spiegeln m\u00f6glicherweise nicht die aktuellen Marktkurse wider. Nicht f\u00fcr Finanztransaktionen verwenden.',
  },
  timezoneConverter: {
    seoTitle: 'Zeitzonen-Umrechner \u2014 Weltzeituhr',
    seoDescription: 'Rechnen Sie die Uhrzeit zwischen Zeitzonen weltweit um. Kostenloser Zeitzonen-Umrechner.',
    seoKeywords: ['Zeitzonen-Umrechner', 'Zeitunterschied', 'Weltzeituhr'],
    title: 'Zeitzonen-Umrechner',
    subtitle: 'Rechnen Sie die Uhrzeit zwischen den wichtigsten Zeitzonen der Welt um.',
    date: 'Datum',
    hour: 'Stunde (0-23)',
    minute: 'Minute (0-59)',
    from: 'Von Zeitzone',
    to: 'Nach Zeitzone',
    swap: 'Zeitzonen tauschen',
    convertedTime: 'Umgerechnete Zeit',
    timeDifference: 'Zeitunterschied',
  },
  retirementCalculator: {
    seoTitle: 'Rentenrechner \u2014 Altersvorsorge-Projektion',
    seoDescription: 'Projizieren Sie Ihre Altersvorsorge mit Zinseszins. Sehen Sie, wie Ihre Ersparnisse \u00fcber die Zeit wachsen.',
    seoKeywords: ['Rentenrechner', 'Altersvorsorge', 'Ruhestandsplanung', 'Sparrechner'],
    title: 'Rentenrechner',
    subtitle: 'Projizieren Sie Ihre Altersvorsorge basierend auf aktuellen Ersparnissen, Beitr\u00e4gen und erwarteter Rendite.',
    currentSavings: 'Aktuelle Ersparnisse (\u20ac)',
    monthlyContribution: 'Monatlicher Beitrag (\u20ac)',
    yearsToRetirement: 'Jahre bis zur Rente',
    annualReturn: 'Erwartete j\u00e4hrliche Rendite (%)',
    inflationRate: 'Inflationsrate (%)',
    projectedSavings: 'Projizierte Ersparnisse bei Renteneintritt',
    inflationAdjusted: 'Inflationsbereinigt (heutige Euro)',
    totalContributed: 'Gesamt eingezahlt',
    totalInterest: 'Investitionswachstum',
    monthlyWithdrawal: 'Monatliche Entnahme (4%-Regel)',
    realMonthlyWithdrawal: 'Reale monatliche Entnahme',
    withdrawalNote: 'Die 4%-Regel empfiehlt, j\u00e4hrlich 4% Ihrer Ersparnisse im Ruhestand zu entnehmen. Dies ist eine vereinfachte Sch\u00e4tzung; konsultieren Sie einen Finanzberater.',
  },
  calorieCalculator: {
    seoTitle: 'Kalorienrechner \u2014 T\u00e4glicher Kalorienbedarf (TDEE)',
    seoDescription: 'Berechnen Sie Ihren t\u00e4glichen Kalorienbedarf mit der Mifflin-St Jeor Gleichung.',
    seoKeywords: ['Kalorienrechner', 'TDEE Rechner', 'Grundumsatz', 'Kalorienbedarf', 'Mifflin-St Jeor'],
    title: 'Kalorienrechner',
    subtitle: 'Berechnen Sie Ihren t\u00e4glichen Kalorienbedarf basierend auf Alter, Gewicht, Gr\u00f6\u00dfe und Aktivit\u00e4tsniveau.',
    gender: 'Geschlecht',
    male: 'M\u00e4nnlich',
    female: 'Weiblich',
    age: 'Alter (Jahre)',
    weight: 'Gewicht (kg)',
    height: 'Gr\u00f6\u00dfe (cm)',
    activityLevel: 'Aktivit\u00e4tsniveau',
    sedentary: 'Sitzend (B\u00fcroarbeit, wenig Bewegung)',
    light: 'Leicht aktiv (leichte Bewegung 1-3 Tage/Woche)',
    moderate: 'M\u00e4\u00dfig aktiv (m\u00e4\u00dfige Bewegung 3-5 Tage/Woche)',
    active: 'Sehr aktiv (intensives Training 6-7 Tage/Woche)',
    veryActive: 'Extrem aktiv (sehr intensives Training, k\u00f6rperliche Arbeit)',
    dailyCalories: 'T\u00e4glicher Kalorienbedarf',
    kcalPerDay: 'kcal/Tag',
    bmrLabel: 'Grundumsatz (BMR)',
    loseFast: 'Schnell abnehmen (-500 kcal)',
    loseSlow: 'Langsam abnehmen (-250 kcal)',
    gainSlow: 'Langsam zunehmen (+250 kcal)',
    gainFast: 'Schnell zunehmen (+500 kcal)',
    disclaimer: 'Dieser Rechner verwendet die Mifflin-St Jeor Gleichung. Die Ergebnisse sind Sch\u00e4tzungen und ersetzen keine professionelle medizinische oder ern\u00e4hrungsphysiologische Beratung.',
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
    editorialTitle: 'Votre suite de calculatrices gratuites',
    editorialText: 'CalcFree est une collection de calculatrices gratuites fonctionnant directement dans votre navigateur. Que vous ayez besoin de calculer des int\u00e9r\u00eats compos\u00e9s, de simuler un pr\u00eat, de convertir votre salaire ou de v\u00e9rifier votre IMC, CalcFree a ce qu\'il vous faut. Tous nos outils fonctionnent enti\u00e8rement dans votre navigateur, ce qui signifie que vos donn\u00e9es ne quittent jamais votre appareil.',
    whyFreeTitle: 'Pourquoi CalcFree est-il gratuit ?',
    whyFreeText: 'Nous croyons que les outils de calcul essentiels doivent \u00eatre accessibles \u00e0 tous. CalcFree est financ\u00e9 par de la publicit\u00e9 non intrusive, ce qui nous permet de garder chaque calculatrice gratuite, sans inscription et sans frais cach\u00e9s.',
    whoTitle: '\u00c0 qui s\'adresse CalcFree ?',
    whoText: 'CalcFree s\'adresse \u00e0 quiconque a besoin de calculs rapides et fiables. \u00c9tudiants, professionnels, investisseurs et tous ceux qui recherchent des r\u00e9sultats pr\u00e9cis instantan\u00e9ment.',
    privacyBannerTitle: 'Votre vie priv\u00e9e compte',
    privacyBannerText: 'Tous les calculs sont effectu\u00e9s dans votre navigateur. Nous ne collectons, ne stockons ni ne transmettons jamais vos donn\u00e9es personnelles.',
    howItWorksTitle: 'Comment \u00e7a marche',
    howItWorksSteps: [
      { title: 'Choisissez une calculatrice', description: 'Parcourez notre collection de calculatrices gratuites et s\u00e9lectionnez celle qui correspond \u00e0 vos besoins.' },
      { title: 'Entrez vos valeurs', description: 'Remplissez les champs requis avec vos chiffres. Chaque calculatrice offre des \u00e9tiquettes claires et des indications.' },
      { title: 'Obtenez des r\u00e9sultats instantan\u00e9s', description: 'Les r\u00e9sultats sont calcul\u00e9s instantan\u00e9ment dans votre navigateur. Copiez, partagez ou ajustez vos donn\u00e9es pour explorer diff\u00e9rents sc\u00e9narios.' },
    ],
    faqTitle: 'Questions Fr\u00e9quentes',
    faqs: [
      { q: 'CalcFree est-il vraiment gratuit ?', a: 'Oui, CalcFree est 100% gratuit. Nous sommes financ\u00e9s par de la publicit\u00e9 non intrusive, vous n\'avez donc jamais \u00e0 payer, vous inscrire ou cr\u00e9er un compte.' },
      { q: 'Les calculs sont-ils pr\u00e9cis ?', a: 'Oui. Nos calculatrices utilisent des formules math\u00e9matiques standard et sont r\u00e9guli\u00e8rement test\u00e9es pour garantir leur pr\u00e9cision. Cependant, les r\u00e9sultats sont fournis \u00e0 titre informatif et ne remplacent pas les conseils financiers ou m\u00e9dicaux professionnels.' },
      { q: 'Stockez-vous mes donn\u00e9es ?', a: 'Non. Tous les calculs sont effectu\u00e9s enti\u00e8rement dans votre navigateur. Nous ne collectons, ne stockons ni ne transmettons jamais vos donn\u00e9es personnelles.' },
      { q: 'Quelles calculatrices sont disponibles ?', a: 'CalcFree propose des calculatrices pour les int\u00e9r\u00eats compos\u00e9s, les pr\u00eats, les pourcentages, les conversions salariales, l\'IMC et plus encore. Nous ajoutons constamment de nouveaux outils.' },
      { q: 'Dois-je installer quelque chose ?', a: 'Non. CalcFree fonctionne directement dans votre navigateur web sur n\'importe quel appareil. Il n\'y a rien \u00e0 t\u00e9l\u00e9charger ni \u00e0 installer.' },
    ],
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
    privacyPolicy: 'Politique de Confidentialit\u00e9',
    termsOfUse: 'Conditions d\'Utilisation',
    aboutUs: '\u00c0 Propos',
  },
  pages: {
    about: {
      metaTitle: '\u00c0 Propos de CalcFree',
      metaDescription: 'D\u00e9couvrez CalcFree, une suite gratuite de calculatrices en ligne pour les finances, la sant\u00e9 et les math\u00e9matiques.',
      title: '\u00c0 Propos de CalcFree',
      intro: 'CalcFree est une plateforme gratuite et ouverte offrant des calculatrices en ligne de haute qualit\u00e9 pour les finances, la sant\u00e9 et les math\u00e9matiques quotidiennes. Notre mission est de rendre les outils de calcul essentiels accessibles \u00e0 tous.',
      missionTitle: 'Notre Mission',
      missionText: 'Nous croyons que chacun m\u00e9rite l\'acc\u00e8s \u00e0 des outils de calcul pr\u00e9cis et fiables. Nos calculatrices sont con\u00e7ues pour \u00eatre intuitives, rapides et dignes de confiance.',
      whatWeOfferTitle: 'Ce que nous offrons',
      whatWeOfferText: 'CalcFree offre une collection croissante de calculatrices dans plusieurs cat\u00e9gories :',
      features: [
        'Calculatrices financi\u00e8res : int\u00e9r\u00eats compos\u00e9s, pr\u00eats, conversions de salaire',
        'Calculatrices de sant\u00e9 : IMC (Indice de Masse Corporelle)',
        'Outils math\u00e9matiques : calculs de pourcentage avec plusieurs modes',
        'Support multilingue : disponible en anglais, portugais, espagnol, allemand et fran\u00e7ais',
        'Design adapt\u00e9 aux mobiles pour tout appareil',
        'Mode sombre pour une utilisation confortable dans toutes les conditions d\'\u00e9clairage',
      ],
      privacyTitle: 'Vie Priv\u00e9e d\'Abord',
      privacyText: 'Tous les calculs sont effectu\u00e9s enti\u00e8rement dans votre navigateur. Nous ne collectons, ne stockons ni ne transmettons jamais vos donn\u00e9es personnelles.',
      contactTitle: 'Contactez-nous',
      contactText: 'Vous avez une question, une suggestion ou avez trouv\u00e9 un bug ? Nous serions ravis de vous entendre.',
    },
    privacy: {
      metaTitle: 'Politique de Confidentialit\u00e9',
      metaDescription: 'Politique de confidentialit\u00e9 de CalcFree. D\u00e9couvrez comment nous prot\u00e9geons vos donn\u00e9es.',
      title: 'Politique de Confidentialit\u00e9',
      lastUpdated: 'Derni\u00e8re mise \u00e0 jour : mars 2026',
      intro: 'Cette Politique de Confidentialit\u00e9 d\u00e9crit comment CalcFree g\u00e8re les informations lorsque vous utilisez notre site web calcfree.org.',
      dataCollectionTitle: 'Informations que nous ne collectons pas',
      dataCollectionText: 'CalcFree ne collecte, ne stocke ni ne traite aucune donn\u00e9e personnelle que vous saisissez dans nos calculatrices. Nous ne n\u00e9cessitons pas de cr\u00e9ation de compte ni d\'adresse e-mail.',
      clientSideTitle: 'Traitement c\u00f4t\u00e9 client',
      clientSideText: 'Tous les calculs sur CalcFree sont effectu\u00e9s enti\u00e8rement dans votre navigateur web via JavaScript. Vos donn\u00e9es ne quittent jamais votre appareil.',
      cookiesTitle: 'Cookies et stockage local',
      cookiesText: 'CalcFree utilise un stockage minimal dans le navigateur :',
      cookiesList: [
        'Pr\u00e9f\u00e9rence de th\u00e8me (mode sombre/clair) : stock\u00e9e dans le localStorage pour m\u00e9moriser votre pr\u00e9f\u00e9rence.',
        'Cookies Google AdSense : notre partenaire publicitaire Google peut placer des cookies pour diffuser des annonces pertinentes.',
      ],
      adsenseTitle: 'Google AdSense et publicit\u00e9',
      adsenseText: 'CalcFree affiche des publicit\u00e9s via Google AdSense pour maintenir la gratuit\u00e9 de nos outils.',
      adsenseOptOut: 'Vous pouvez d\u00e9sactiver la publicit\u00e9 personnalis\u00e9e en visitant',
      thirdPartyTitle: 'Services tiers',
      thirdPartyText: 'En plus de Google AdSense, CalcFree utilise Cloudflare pour la diffusion de contenu et la protection DDoS.',
      childrenTitle: 'Vie priv\u00e9e des enfants',
      childrenText: 'CalcFree ne collecte sciemment aucune information personnelle aupr\u00e8s d\'enfants de moins de 13 ans.',
      changesTitle: 'Modifications de cette politique',
      changesText: 'Nous pouvons mettre \u00e0 jour cette Politique de Confidentialit\u00e9 p\u00e9riodiquement.',
      contactTitle: 'Contactez-nous',
      contactText: 'Si vous avez des questions sur cette Politique de Confidentialit\u00e9, contactez-nous \u00e0 :',
    },
    terms: {
      metaTitle: 'Conditions d\'Utilisation',
      metaDescription: 'Conditions d\'utilisation de CalcFree. Conditions pour l\'utilisation de nos calculatrices gratuites.',
      title: 'Conditions d\'Utilisation',
      lastUpdated: 'Derni\u00e8re mise \u00e0 jour : mars 2026',
      intro: 'En acc\u00e9dant et en utilisant CalcFree (calcfree.org), vous acceptez les conditions suivantes.',
      useTitle: 'Utilisation acceptable',
      useText: 'CalcFree fournit des calculatrices en ligne gratuites pour un usage personnel, \u00e9ducatif et professionnel.',
      accuracyTitle: 'Pr\u00e9cision des calculs',
      accuracyText: 'Bien que nous nous efforcions de fournir des r\u00e9sultats pr\u00e9cis, CalcFree est fourni \u00e0 des fins informatives et \u00e9ducatives uniquement. Les r\u00e9sultats ne doivent pas \u00eatre consid\u00e9r\u00e9s comme un conseil financier, m\u00e9dical ou juridique professionnel.',
      disclaimerTitle: 'Clause de non-responsabilit\u00e9',
      disclaimerText: 'CalcFree est fourni "en l\'\u00e9tat" sans aucune garantie, expresse ou implicite.',
      ipTitle: 'Propri\u00e9t\u00e9 intellectuelle',
      ipText: 'Tout le contenu de CalcFree est la propri\u00e9t\u00e9 de CalcFree et est prot\u00e9g\u00e9 par les lois sur le droit d\'auteur.',
      limitationTitle: 'Limitation de responsabilit\u00e9',
      limitationText: 'CalcFree et ses op\u00e9rateurs ne seront pas responsables des dommages directs, indirects ou cons\u00e9cutifs d\u00e9coulant de l\'utilisation de nos services.',
      changesTitle: 'Modifications de ces conditions',
      changesText: 'Nous nous r\u00e9servons le droit de modifier ces Conditions d\'Utilisation \u00e0 tout moment.',
      contactTitle: 'Contactez-nous',
      contactText: 'Si vous avez des questions sur ces Conditions d\'Utilisation, contactez-nous \u00e0 :',
    },
  },
seoContent: {
    'compound-interest': {
      heading: "Comprendre les int\u00e9r\u00eats compos\u00e9s",
      paragraphs: [
        "Les int\u00e9r\u00eats compos\u00e9s sont l'un des concepts les plus puissants en finance. Contrairement aux int\u00e9r\u00eats simples, calcul\u00e9s uniquement sur le capital initial, les int\u00e9r\u00eats compos\u00e9s sont calcul\u00e9s sur le capital et les int\u00e9r\u00eats accumul\u00e9s des p\u00e9riodes pr\u00e9c\u00e9dentes. Cet effet boule de neige fait cro\u00eetre votre argent de mani\u00e8re exponentielle au fil du temps, ce qui en fait la pierre angulaire de l'investissement \u00e0 long terme et de la cr\u00e9ation de patrimoine.",
        "La formule des int\u00e9r\u00eats compos\u00e9s utilis\u00e9e par ce calculateur est : VF = C(1 + r/n)^(nt) + PMT[((1 + r/n)^(nt) - 1) / (r/n)], o\u00f9 C est le capital, r le taux d'int\u00e9r\u00eat annuel, n le nombre de p\u00e9riodes de capitalisation par an, t le nombre d'ann\u00e9es et PMT le versement r\u00e9gulier. Notre calculateur utilise la capitalisation mensuelle (n=12) pour les projections les plus r\u00e9alistes.",
        "La cl\u00e9 pour maximiser les int\u00e9r\u00eats compos\u00e9s est le temps. M\u00eame de petits montants investis r\u00e9guli\u00e8rement sur de longues p\u00e9riodes peuvent devenir des sommes consid\u00e9rables. C'est pourquoi les conseillers financiers soulignent l'importance de commencer \u00e0 \u00e9pargner et investir le plus t\u00f4t possible. Une personne de 25 ans investissant 200 \u20ac par mois \u00e0 7% annuel aura significativement plus \u00e0 la retraite qu'une personne commen\u00e7ant \u00e0 35 ans.",
        "On attribue \u00e0 Albert Einstein d'avoir qualifi\u00e9 les int\u00e9r\u00eats compos\u00e9s de \u00abhuitième merveille du monde\u00bb. Les int\u00e9r\u00eats compos\u00e9s r\u00e9compensent la patience et la r\u00e9gularit\u00e9, constituant le fondement de la plupart des strat\u00e9gies de planification de la retraite, d'\u00e9pargne-\u00e9tudes et d'investissement \u00e0 long terme.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Planification de la retraite : projetez la croissance de vos cotisations de retraite sur plusieurs d\u00e9cennies",
        "Objectifs d'\u00e9pargne : calculez combien de temps il faudra pour \u00e9pargner pour un apport immobilier, une voiture ou des vacances",
        "Comparaison d'investissements : comparez diff\u00e9rents taux d'int\u00e9r\u00eat ou montants de versements pour trouver la meilleure strat\u00e9gie",
        "Pr\u00eats \u00e9tudiants : comprenez comment les int\u00e9r\u00eats s'accumulent sur les pr\u00eats diff\u00e9r\u00e9s",
        "Fonds d'urgence : estimez \u00e0 quelle vitesse votre \u00e9pargne de pr\u00e9caution atteindra votre objectif",
      ],
      tipsTitle: "Conseils pour maximiser les int\u00e9r\u00eats compos\u00e9s",
      tips: [
        "Commencez t\u00f4t : plus votre argent a de temps pour se capitaliser, plus vos rendements seront \u00e9lev\u00e9s",
        "Versez r\u00e9guli\u00e8rement : les versements mensuels constants amplifient l'effet des int\u00e9r\u00eats compos\u00e9s",
        "R\u00e9investissez dividendes et int\u00e9r\u00eats : laisser les rendements se capitaliser acc\u00e9l\u00e8re la croissance",
        "Minimisez les frais : des frais de gestion \u00e9lev\u00e9s peuvent r\u00e9duire consid\u00e9rablement vos rendements compos\u00e9s",
        "Soyez patient : les int\u00e9r\u00eats compos\u00e9s fonctionnent mieux sur le long terme ; \u00e9vitez les retraits pr\u00e9matur\u00e9s",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Que sont les int\u00e9r\u00eats compos\u00e9s ?", a: "Les int\u00e9r\u00eats compos\u00e9s sont les int\u00e9r\u00eats calcul\u00e9s \u00e0 la fois sur le capital initial et sur les int\u00e9r\u00eats accumul\u00e9s des p\u00e9riodes pr\u00e9c\u00e9dentes. Cela fait cro\u00eetre votre argent plus rapidement qu'avec les int\u00e9r\u00eats simples, o\u00f9 seul le montant initial est pris en compte." },
        { q: "Quelle diff\u00e9rence avec les int\u00e9r\u00eats simples ?", a: "Les int\u00e9r\u00eats simples ne sont calcul\u00e9s que sur le capital initial. Par exemple, 1 000 \u20ac \u00e0 5% d'int\u00e9r\u00eats simples rapportent 50 \u20ac par an ind\u00e9finiment. Avec les int\u00e9r\u00eats compos\u00e9s, les 50 \u20ac de la premi\u00e8re ann\u00e9e s'ajoutent au capital, et la deuxi\u00e8me ann\u00e9e rapporte des int\u00e9r\u00eats sur 1 050 \u20ac." },
        { q: "\u00c0 quelle fr\u00e9quence les int\u00e9r\u00eats compos\u00e9s sont-ils calcul\u00e9s ?", a: "Les int\u00e9r\u00eats compos\u00e9s peuvent \u00eatre calcul\u00e9s \u00e0 diff\u00e9rentes fr\u00e9quences : quotidienne, mensuelle, trimestrielle ou annuelle. Plus la capitalisation est fr\u00e9quente, plus votre investissement cro\u00eet rapidement. Ce calculateur utilise la capitalisation mensuelle, la fr\u00e9quence la plus courante." },
        { q: "Qu'est-ce que la r\u00e8gle de 72 ?", a: "La r\u00e8gle de 72 est un moyen rapide d'estimer le temps n\u00e9cessaire pour doubler votre argent. Divisez 72 par le taux d'int\u00e9r\u00eat annuel. Par exemple, \u00e0 8% d'int\u00e9r\u00eat, votre argent double en environ 9 ans (72 / 8 = 9)." },
        { q: "Ce calculateur tient-il compte des imp\u00f4ts et de l'inflation ?", a: "Ce calculateur montre la croissance nominale de votre investissement avant imp\u00f4ts et inflation. En pratique, vos rendements r\u00e9els seront inf\u00e9rieurs apr\u00e8s prise en compte de l'imp\u00f4t sur les gains et de l'\u00e9rosion du pouvoir d'achat par l'inflation." },
      ],
    },
    'loan': {
      heading: 'Comprendre les pr\u00eats et l\u2019amortissement',
      paragraphs: [
        "Un simulateur de pr\u00eat est un outil essentiel pour quiconque envisage d'emprunter de l'argent, que ce soit pour un bien immobilier, une voiture, des d\u00e9penses personnelles ou des besoins professionnels. Comprendre vos obligations de remboursement mensuel avant de contracter une dette vous aide \u00e0 prendre des d\u00e9cisions financi\u00e8res \u00e9clair\u00e9es et \u00e0 g\u00e9rer votre budget efficacement.",
        "La formule d'amortissement divise chaque mensualit\u00e9 en deux parties : le capital (le montant qui r\u00e9duit votre solde restant) et les int\u00e9r\u00eats (le co\u00fbt de l'emprunt). Au d\u00e9but du pr\u00eat, une plus grande part de chaque paiement est consacr\u00e9e aux int\u00e9r\u00eats. Au fur et \u00e0 mesure que le pr\u00eat arrive \u00e0 maturit\u00e9, une plus grande part est consacr\u00e9e au remboursement du capital.",
        "Les taux d'int\u00e9r\u00eat ont un impact consid\u00e9rable sur le co\u00fbt total d'un pr\u00eat. Par exemple, sur un pr\u00eat immobilier de 200 000 \u20ac sur 20 ans, la diff\u00e9rence entre 2% et 3% d'int\u00e9r\u00eat repr\u00e9sente plus de 20 000 \u20ac d'int\u00e9r\u00eats suppl\u00e9mentaires. M\u00eame une fraction de point de pourcentage compte lorsque vous empruntez de grosses sommes sur de longues p\u00e9riodes.",
        "Lorsque vous comparez des offres de pr\u00eat, regardez toujours au-del\u00e0 de la mensualit\u00e9. Une dur\u00e9e plus longue signifie des mensualit\u00e9s plus faibles mais un co\u00fbt total d'int\u00e9r\u00eats nettement plus \u00e9lev\u00e9. Utilisez ce calculateur pour comparer diff\u00e9rents sc\u00e9narios : ajustez la dur\u00e9e, le taux et le montant pour voir l'impact de chaque variable.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Planification immobili\u00e8re : estimez les mensualit\u00e9s avant de demander un pr\u00eat immobilier",
        "Cr\u00e9dit automobile : comparez les offres de financement de diff\u00e9rentes banques",
        "Pr\u00eats personnels : comprenez le co\u00fbt r\u00e9el d'un emprunt pour des achats importants",
        "Rachat de cr\u00e9dit : comparez vos conditions actuelles avec de nouvelles offres",
        "Consolidation de dettes : calculez les mensualit\u00e9s en regroupant plusieurs dettes en un seul pr\u00eat",
      ],
      tipsTitle: 'Conseils pour g\u00e9rer vos pr\u00eats',
      tips: [
        "Effectuez des remboursements anticip\u00e9s lorsque c'est possible : m\u00eame de petits paiements suppl\u00e9mentaires peuvent vous faire \u00e9conomiser des milliers d'euros",
        "Choisissez la dur\u00e9e la plus courte que vous puissiez vous permettre : cela minimise les int\u00e9r\u00eats totaux",
        "Comparez les offres de plusieurs \u00e9tablissements : les taux et conditions peuvent varier consid\u00e9rablement",
        "Attention aux p\u00e9nalit\u00e9s de remboursement anticip\u00e9 : certains pr\u00eats facturent des frais pour un remboursement anticip\u00e9",
        "Tenez compte de l'assurance emprunteur : elle peut repr\u00e9senter une part significative du co\u00fbt total du cr\u00e9dit",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Comment est calcul\u00e9e la mensualit\u00e9 d'un pr\u00eat ?", a: "La mensualit\u00e9 est calcul\u00e9e avec la formule d'amortissement : M = C[r(1+r)^n] / [(1+r)^n - 1], o\u00f9 C est le montant emprunt\u00e9, r le taux d'int\u00e9r\u00eat mensuel (taux annuel / 12) et n le nombre total de mensualit\u00e9s. Cette formule garantit des paiements mensuels \u00e9gaux couvrant capital et int\u00e9r\u00eats." },
        { q: "Qu'est-ce qu'un tableau d'amortissement ?", a: "Un tableau d'amortissement est un d\u00e9tail de chaque mensualit\u00e9 ventil\u00e9e en capital et int\u00e9r\u00eats. Il montre \u00e9galement le solde restant apr\u00e8s chaque paiement. Les premi\u00e8res mensualit\u00e9s sont principalement compos\u00e9es d'int\u00e9r\u00eats, tandis que les derni\u00e8res sont principalement du remboursement de capital." },
        { q: "Comment le taux d'int\u00e9r\u00eat affecte-t-il le co\u00fbt total ?", a: "De petites diff\u00e9rences de taux peuvent avoir un impact significatif sur le co\u00fbt total. Sur un pr\u00eat de 200 000 \u20ac sur 20 ans, la diff\u00e9rence entre 2% et 3% repr\u00e9sente environ 20 000 \u20ac d'int\u00e9r\u00eats suppl\u00e9mentaires. Comparez toujours soigneusement les taux avant de vous engager." },
        { q: "Faut-il choisir une dur\u00e9e courte ou longue ?", a: "Les dur\u00e9es plus courtes entra\u00eenent des mensualit\u00e9s plus \u00e9lev\u00e9es mais des co\u00fbts d'int\u00e9r\u00eats totaux inf\u00e9rieurs. Un pr\u00eat sur 15 ans a des mensualit\u00e9s plus hautes qu'un pr\u00eat sur 25 ans, mais vous paierez beaucoup moins d'int\u00e9r\u00eats au total. Choisissez une dur\u00e9e qui \u00e9quilibre mensualit\u00e9s abordables et minimisation des int\u00e9r\u00eats." },
      ],
    },
    'percentage': {
      heading: 'Comprendre les pourcentages',
      paragraphs: [
        "Les pourcentages sont l'un des concepts math\u00e9matiques les plus utilis\u00e9s dans la vie quotidienne. Du calcul des taxes et des remises \u00e0 la compr\u00e9hension des statistiques, des rendements d'investissement et des notes scolaires, les pourcentages offrent un moyen standardis\u00e9 d'exprimer des proportions et des variations. Le mot \u00abpourcentage\u00bb signifie litt\u00e9ralement \u00abpour cent\u00bb.",
        "Ce calculateur de pourcentages propose trois modes essentiels : trouver un pourcentage d'un nombre (par ex., \u00abCombien font 25% de 200 ?\u00bb), d\u00e9terminer quel pourcentage un nombre repr\u00e9sente par rapport \u00e0 un autre (par ex., \u00ab50 est quel pourcentage de 200 ?\u00bb), et calculer la variation en pourcentage entre deux valeurs (par ex., \u00abQuelle est la variation de 80 \u00e0 100 ?\u00bb).",
        "Comprendre la variation en pourcentage est particuli\u00e8rement important en finance et en affaires. Lors de l'analyse des rendements d'investissement, de la croissance des ventes, des variations de prix ou des indicateurs \u00e9conomiques, la variation en pourcentage fournit un moyen normalis\u00e9 de comparer des valeurs ind\u00e9pendamment de leur taille absolue.",
        "Les pourcentages jouent \u00e9galement un r\u00f4le crucial dans l'interpr\u00e9tation des donn\u00e9es et la culture m\u00e9diatique. Les m\u00e9dias citent fr\u00e9quemment des pourcentages pour les tendances \u00e9conomiques, les r\u00e9sultats de sondages et les d\u00e9couvertes scientifiques. \u00catre \u00e0 l'aise avec les calculs de pourcentage vous aide \u00e0 \u00e9valuer les affirmations de mani\u00e8re critique.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Shopping : calculez les prix sold\u00e9s, les remises et vos \u00e9conomies",
        "Pourboires : calculez rapidement les pourboires au restaurant avec diff\u00e9rents pourcentages",
        "Finance : d\u00e9terminez les rendements d'investissement, les taux d'int\u00e9r\u00eat et la r\u00e9partition du portefeuille",
        "\u00c9cole et travail : calculez les notes, les indicateurs de performance et les statistiques",
        "Cuisine : adaptez les recettes en augmentant ou diminuant les quantit\u00e9s d'un pourcentage donn\u00e9",
      ],
      tipsTitle: 'Astuces rapides sur les pourcentages',
      tips: [
        "Pour trouver 10% d'un nombre, d\u00e9placez simplement la virgule d'un rang vers la gauche",
        "Pour trouver 5%, calculez 10% et divisez par 2",
        "Pour trouver 1%, d\u00e9placez la virgule de deux rangs vers la gauche",
        "Pour la variation en pourcentage : (Nouveau - Ancien) / |Ancien| x 100",
        "Une augmentation de 50% suivie d'une diminution de 50% ne ram\u00e8ne PAS \u00e0 la valeur initiale ; elle donne 75% de l'original",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Comment calculer un pourcentage d'un nombre ?", a: "Multipliez le nombre par le pourcentage et divisez par 100. Par exemple, 25% de 200 = (25 x 200) / 100 = 50. Vous pouvez aussi convertir le pourcentage en d\u00e9cimal (25% = 0,25) et multiplier : 0,25 x 200 = 50." },
        { q: "Comment d\u00e9terminer quel pourcentage un nombre est d'un autre ?", a: "Divisez la partie par le tout et multipliez par 100. Par exemple, pour savoir quel pourcentage 50 repr\u00e9sente de 200 : (50 / 200) x 100 = 25%. Cela signifie que 50 est 25% de 200." },
        { q: "Comment calculer la variation en pourcentage ?", a: "Soustrayez l'ancienne valeur de la nouvelle, divisez par la valeur absolue de l'ancienne et multipliez par 100. Par exemple, de 80 \u00e0 100 : (100 - 80) / 80 x 100 = 25% d'augmentation. Un r\u00e9sultat n\u00e9gatif indique une diminution." },
        { q: "Quelle diff\u00e9rence entre points de pourcentage et pourcentage ?", a: "Un point de pourcentage est une diff\u00e9rence absolue entre deux pourcentages. Si un taux d'int\u00e9r\u00eat passe de 5% \u00e0 7%, c'est une augmentation de 2 points de pourcentage, mais une augmentation relative de 40%. Cette distinction est importante en finance et en statistique." },
      ],
    },
    'salary': {
      heading: 'Comprendre les conversions de salaire',
      paragraphs: [
        "Que vous \u00e9valuiez une offre d'emploi, n\u00e9gociiez une augmentation ou compariez des postes avec diff\u00e9rentes structures de r\u00e9mun\u00e9ration, pouvoir convertir entre les fr\u00e9quences salariales est essentiel. Ce calculateur convertit instantan\u00e9ment entre salaire horaire, journalier, hebdomadaire, bimensuel, mensuel et annuel.",
        "La conversion entre p\u00e9riodes de paiement d\u00e9pend d'hypoth\u00e8ses cl\u00e9s : le nombre d'heures travaill\u00e9es par semaine et le nombre de semaines travaill\u00e9es par an. L'hypoth\u00e8se standard est 35 \u00e0 39 heures par semaine en France (dur\u00e9e l\u00e9gale 35h). Cependant, ces chiffres varient selon votre situation et votre convention collective.",
        "Conna\u00eetre votre taux horaire est particuli\u00e8rement utile pour \u00e9valuer le v\u00e9ritable co\u00fbt de votre temps. Si vous gagnez 35 000 \u20ac brut par an et travaillez 35 heures par semaine pendant 52 semaines, votre taux horaire est environ 19,23 \u20ac. Cette perspective vous aide \u00e0 prendre de meilleures d\u00e9cisions concernant les heures suppl\u00e9mentaires ou les opportunit\u00e9s en freelance.",
        "Lorsque vous comparez des offres d'emploi, il est important de regarder au-del\u00e0 du chiffre du salaire brut. Deux emplois peuvent offrir des salaires annuels similaires mais diff\u00e9rer significativement en heures, avantages sociaux, co\u00fbts de transport et \u00e9quilibre vie professionnelle-vie personnelle.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Comparaison d'offres : convertissez diff\u00e9rentes structures de r\u00e9mun\u00e9ration en une fr\u00e9quence commune",
        "Freelance : d\u00e9terminez votre taux horaire en fonction de vos revenus annuels souhait\u00e9s",
        "Budget : comprenez votre revenu mensuel pour la planification des d\u00e9penses",
        "Heures suppl\u00e9mentaires : connaissez votre taux horaire pour v\u00e9rifier la pr\u00e9cision de votre paiement",
        "\u00c9valuation du temps partiel : comparez les salaires horaires \u00e0 temps partiel avec les \u00e9quivalents \u00e0 temps plein",
      ],
      tipsTitle: 'Conseils pour la n\u00e9gociation salariale',
      tips: [
        "Connaissez toujours votre taux horaire, m\u00eame si vous \u00eates salari\u00e9, pour comprendre vos gains r\u00e9els par heure de travail",
        "Lors de la comparaison d'offres, convertissez tout en salaire annuel pour une comparaison directe",
        "N'oubliez pas de distinguer salaire brut et salaire net en France (les charges sociales repr\u00e9sentent environ 22-25%)",
        "Tenez compte des cong\u00e9s pay\u00e9s lors de l'ajustement des semaines par an pour des conversions pr\u00e9cises",
        "Int\u00e9grez la valeur des avantages (mutuelle, tickets restaurant, int\u00e9ressement) dans la comparaison globale",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Comment convertir un salaire annuel en taux horaire ?", a: "Divisez votre salaire annuel par le nombre de semaines travaill\u00e9es par an (g\u00e9n\u00e9ralement 52), puis par le nombre d'heures par semaine (35h en France). Par exemple, 35 000 \u20ac annuel \u00e9quivaut \u00e0 environ 19,23 \u20ac de l'heure (35 000 / 52 / 35)." },
        { q: "Comment convertir un taux horaire en salaire annuel ?", a: "Multipliez votre taux horaire par les heures travaill\u00e9es par semaine, puis par le nombre de semaines par an. Par exemple, 20 \u20ac/heure x 35 heures x 52 semaines = 36 400 \u20ac par an." },
        { q: "Qu'est-ce qu'un salaire bimensuel ?", a: "Un salaire bimensuel est le montant que vous gagnez toutes les deux semaines. Il y a 26 p\u00e9riodes de paie bimensuelles par an. Pour convertir le salaire annuel en bimensuel, divisez par 26. En France, la plupart des salari\u00e9s sont pay\u00e9s mensuellement." },
        { q: "Combien d'heures de travail y a-t-il dans une ann\u00e9e ?", a: "Avec la dur\u00e9e l\u00e9gale de 35 heures en France, une ann\u00e9e repr\u00e9sente 1 820 heures (35 x 52). En tenant compte des jours f\u00e9ri\u00e9s et des cong\u00e9s pay\u00e9s (5 semaines), le nombre effectif est d'environ 1 607 heures, ce qui correspond \u00e0 la dur\u00e9e annuelle l\u00e9gale." },
      ],
    },
    'bmi': {
      heading: "Comprendre l'indice de masse corporelle (IMC)",
      paragraphs: [
        "L'indice de masse corporelle (IMC) est un outil de d\u00e9pistage simple qui estime la graisse corporelle en fonction du poids et de la taille d'une personne. Il a \u00e9t\u00e9 d\u00e9velopp\u00e9 par le math\u00e9maticien belge Adolphe Quetelet dans les ann\u00e9es 1830 et reste l'une des m\u00e9thodes les plus utilis\u00e9es pour cat\u00e9goriser le statut pond\u00e9ral chez les adultes. La formule divise le poids en kilogrammes par la taille en m\u00e8tres au carr\u00e9 (kg/m\u00b2).",
        "L'IMC est utilis\u00e9 par les professionnels de sant\u00e9 dans le monde entier comme outil de d\u00e9pistage rapide pour identifier les probl\u00e8mes de poids potentiels chez les adultes. L'Organisation mondiale de la sant\u00e9 (OMS) d\u00e9finit quatre cat\u00e9gories principales : insuffisance pond\u00e9rale (IMC inf\u00e9rieur \u00e0 18,5), poids normal (18,5 \u00e0 24,9), surpoids (25 \u00e0 29,9) et ob\u00e9sit\u00e9 (30 et plus).",
        "Bien que l'IMC soit un point de d\u00e9part utile, il pr\u00e9sente des limites importantes. Il ne distingue pas la masse musculaire de la masse grasse, ce qui signifie que les sportifs et les personnes tr\u00e8s muscl\u00e9es peuvent avoir un IMC \u00e9lev\u00e9 malgr\u00e9 un faible taux de graisse corporelle. L'IMC ne tient pas non plus compte de la distribution des graisses ; la graisse abdominale pr\u00e9sente plus de risques pour la sant\u00e9.",
        "Malgr\u00e9 ses limites, l'IMC reste pr\u00e9cieux comme indicateur de sant\u00e9 au niveau populationnel et comme outil de d\u00e9pistage personnel. Pour la plupart des adultes, l'IMC fournit une estimation raisonnable du statut pond\u00e9ral et des risques associ\u00e9s. Pour un tableau plus complet, les professionnels de sant\u00e9 combinent souvent l'IMC avec d'autres mesures.",
      ],
      useCasesTitle: 'Quand utiliser ce calculateur',
      useCases: [
        "D\u00e9pistage de sant\u00e9 g\u00e9n\u00e9ral : obtenez une estimation rapide de votre cat\u00e9gorie de poids",
        "Suivi fitness : surveillez les changements de votre IMC dans le cadre d'un plan de sant\u00e9",
        "Pr\u00e9paration m\u00e9dicale : connaissez votre IMC avant un rendez-vous m\u00e9dical ou un bilan de sant\u00e9",
        "Recherche : comprenez les plages d'IMC pour l'\u00e9ducation \u00e0 la sant\u00e9 et les programmes de bien-\u00eatre",
        "Fixation d'objectifs : utilisez les cat\u00e9gories d'IMC comme r\u00e9f\u00e9rence pour vos objectifs de gestion du poids",
      ],
      tipsTitle: 'Conseils sant\u00e9',
      tips: [
        "L'IMC est un outil de d\u00e9pistage, pas un diagnostic ; consultez toujours un professionnel de sant\u00e9",
        "Suivez votre IMC dans le temps plut\u00f4t que de vous concentrer sur une seule mesure",
        "Combinez l'IMC avec le tour de taille pour une meilleure \u00e9valuation du risque pour la sant\u00e9",
        "N'oubliez pas que l'IMC ne tient pas compte de la masse musculaire ; les sportifs peuvent avoir un IMC plus \u00e9lev\u00e9 sans exc\u00e8s de graisse",
        "Concentrez-vous sur des habitudes saines (nutrition, exercice, sommeil) plut\u00f4t que sur un simple chiffre sur la balance",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Qu'est-ce que l'IMC et comment est-il calcul\u00e9 ?", a: "L'IMC (indice de masse corporelle) est une mesure de la graisse corporelle bas\u00e9e sur la taille et le poids. Il est calcul\u00e9 en divisant votre poids en kilogrammes par votre taille en m\u00e8tres au carr\u00e9 (kg/m\u00b2). Par exemple, une personne de 1,75 m pesant 70 kg a un IMC de 22,9 (70 / 1,75\u00b2)." },
        { q: "Quelles sont les cat\u00e9gories d'IMC ?", a: "Les cat\u00e9gories standard d'IMC d\u00e9finies par l'OMS sont : insuffisance pond\u00e9rale (inf\u00e9rieur \u00e0 18,5), poids normal (18,5 \u00e0 24,9), surpoids (25 \u00e0 29,9) et ob\u00e9sit\u00e9 (30 et plus). Ces plages s'appliquent aux adultes de 20 ans et plus." },
        { q: "L'IMC est-il une mesure pr\u00e9cise de la sant\u00e9 ?", a: "L'IMC est un outil de d\u00e9pistage utile mais pr\u00e9sente des limites. Il ne distingue pas muscle et graisse, donc les sportifs peuvent avoir un IMC \u00e9lev\u00e9 tout en \u00e9tant en bonne sant\u00e9. Il ne tient pas compte de l'\u00e2ge, du sexe, de la densit\u00e9 osseuse ni de la distribution des graisses. Consultez un professionnel de sant\u00e9." },
        { q: "Quelle est la plage d'IMC saine ?", a: "Un IMC sain se situe g\u00e9n\u00e9ralement entre 18,5 et 24,9. Cette plage est associ\u00e9e au risque le plus faible de probl\u00e8mes de sant\u00e9 li\u00e9s au poids. Cependant, l'IMC optimal peut varier selon des facteurs individuels comme l'\u00e2ge, le sexe, l'ethnie et la masse musculaire." },
      ],
    },
    'mortgage': {
      heading: 'Comprendre les pr\u00eats immobiliers',
      paragraphs: [
        "Un pr\u00eat immobilier (hypoth\u00e8que) est un emprunt \u00e0 long terme destin\u00e9 \u00e0 l'achat d'un bien immobilier. C'est probablement l'engagement financier le plus important que la plupart des gens prennent dans leur vie. Comprendre le fonctionnement des mensualit\u00e9s, des taux d'int\u00e9r\u00eat et de l'amortissement est fondamental pour prendre des d\u00e9cisions immobili\u00e8res \u00e9clair\u00e9es.",
        "La mensualit\u00e9 d'un pr\u00eat immobilier se compose de deux \u00e9l\u00e9ments principaux : le capital (qui r\u00e9duit le montant restant d\u00fb) et les int\u00e9r\u00eats (le co\u00fbt factur\u00e9 par la banque pour le pr\u00eat). Au d\u00e9but du pr\u00eat, la majeure partie de chaque mensualit\u00e9 est consacr\u00e9e aux int\u00e9r\u00eats. Avec le temps, la proportion s'inverse et davantage d'argent sert \u00e0 rembourser le capital.",
        "L'apport personnel est un facteur crucial dans tout pr\u00eat immobilier. Un apport plus important r\u00e9duit le montant emprunt\u00e9, ce qui signifie des mensualit\u00e9s plus faibles et moins d'int\u00e9r\u00eats pay\u00e9s. De plus, de nombreuses banques offrent de meilleurs taux lorsque l'apport d\u00e9passe 20% de la valeur du bien.",
        "En France, les taux d'int\u00e9r\u00eat peuvent \u00eatre fixes ou variables. Un taux fixe maintient la m\u00eame mensualit\u00e9 pendant toute la dur\u00e9e du pr\u00eat, offrant une pr\u00e9visibilit\u00e9. Un taux variable est index\u00e9 sur un taux de r\u00e9f\u00e9rence et peut monter ou descendre. Le taux d'usure fix\u00e9 par la Banque de France prot\u00e8ge les emprunteurs contre les taux excessifs.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Achat de r\u00e9sidence principale : estimez les mensualit\u00e9s avant de chercher un bien",
        "Comparaison d'offres : comparez les conditions de diff\u00e9rentes banques",
        "Planification de l'apport : calculez combien vous devez \u00e9pargner pour l'apport personnel",
        "Rachat de cr\u00e9dit : \u00e9valuez s'il est avantageux de ren\u00e9gocier votre pr\u00eat actuel",
        "Investissement locatif : analysez la rentabilit\u00e9 de l'achat d'un bien pour le louer",
      ],
      tipsTitle: 'Conseils pour votre pr\u00eat immobilier',
      tips: [
        "\u00c9pargnez au moins 10-20% pour l'apport : cela vous permettra d'obtenir de meilleures conditions",
        "Comparez les offres d'au moins trois banques et faites jouer la concurrence",
        "Tenez compte des frais annexes : frais de notaire (7-8% dans l'ancien), garantie et assurance emprunteur",
        "N\u00e9gociez l'assurance emprunteur : vous pouvez choisir une assurance externe souvent moins ch\u00e8re (loi Lemoine)",
        "Ne d\u00e9passez pas 35% de taux d'endettement, seuil impos\u00e9 par le Haut Conseil de stabilit\u00e9 financi\u00e8re",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Qu'est-ce qu'un pr\u00eat immobilier ?", a: "Un pr\u00eat immobilier est un emprunt \u00e0 long terme garanti par un bien immobilier. La banque fournit le capital n\u00e9cessaire et l'emprunteur s'engage \u00e0 le rembourser en mensualit\u00e9s sur une dur\u00e9e d\u00e9termin\u00e9e, g\u00e9n\u00e9ralement entre 15 et 25 ans en France." },
        { q: "Quel apport personnel faut-il pour acheter un bien ?", a: "Les banques demandent g\u00e9n\u00e9ralement un apport de 10 \u00e0 20% du prix du bien. L'apport sert \u00e0 couvrir les frais de notaire et \u00e0 r\u00e9duire le risque pour la banque. Plus votre apport est \u00e9lev\u00e9, meilleures seront vos conditions de pr\u00eat." },
        { q: "Taux fixe ou taux variable : que choisir ?", a: "Avec un taux fixe, la mensualit\u00e9 reste identique pendant toute la dur\u00e9e du pr\u00eat, offrant s\u00e9curit\u00e9 et pr\u00e9visibilit\u00e9. En France, la grande majorit\u00e9 des emprunteurs choisissent le taux fixe. Le taux variable est index\u00e9 sur un indice de r\u00e9f\u00e9rence et peut varier \u00e0 la hausse comme \u00e0 la baisse." },
        { q: "Le remboursement anticip\u00e9 est-il int\u00e9ressant ?", a: "Le remboursement anticip\u00e9 peut vous faire \u00e9conomiser des milliers d'euros d'int\u00e9r\u00eats. Vous pouvez r\u00e9duire la dur\u00e9e ou la mensualit\u00e9. R\u00e9duire la dur\u00e9e g\u00e9n\u00e8re g\u00e9n\u00e9ralement plus d'\u00e9conomies. V\u00e9rifiez les indemnit\u00e9s de remboursement anticip\u00e9 dans votre contrat (plafonn\u00e9es \u00e0 6 mois d'int\u00e9r\u00eats ou 3% du capital restant d\u00fb)." },
      ],
    },
    'age-calculator': {
      heading: "Comprendre le calcul de l'\u00e2ge",
      paragraphs: [
        "Un calculateur d'\u00e2ge est un outil simple mais utile qui calcule votre \u00e2ge exact \u00e0 partir de votre date de naissance. Conna\u00eetre votre \u00e2ge d\u00e9compos\u00e9 en mois, semaines et jours offre une perspective plus pr\u00e9cise du temps.",
        "Le calcul implique plus de complexit\u00e9 qu'on pourrait l'imaginer. Les mois ont un nombre diff\u00e9rent de jours et les ann\u00e9es bissextiles ajoutent un jour suppl\u00e9mentaire tous les quatre ans.",
        "Au-del\u00e0 de la simple curiosit\u00e9, conna\u00eetre votre \u00e2ge exact a des applications pratiques. Les compagnies d'assurance, les agences gouvernementales et les prestataires de sant\u00e9 ont souvent besoin de calculs d'\u00e2ge pr\u00e9cis.",
        "Ce calculateur montre \u00e9galement combien de jours restent avant votre prochain anniversaire, ce qui en fait un outil pratique pour planifier les c\u00e9l\u00e9brations.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "V\u00e9rification l\u00e9gale : d\u00e9terminer l'\u00e2ge exact pour l'\u00e9ligibilit\u00e9 l\u00e9gale",
        "Dossiers m\u00e9dicaux : calculer l'\u00e2ge pr\u00e9cis pour les examens de sant\u00e9",
        "Planification d'anniversaire : savoir exactement combien de jours restent",
        "Suivi des \u00e9tapes : c\u00e9l\u00e9brer des \u00e9tapes uniques comme votre 10 000\u00e8me jour",
        "V\u00e9rification d'\u00e2ge : confirmer les exigences d'\u00e2ge pour les programmes",
      ],
      tipsTitle: "Faits int\u00e9ressants sur l'\u00e2ge",
      tips: [
        "Une personne n\u00e9e le 29 f\u00e9vrier n'a son v\u00e9ritable anniversaire que tous les 4 ans",
        "\u00c0 30 ans, vous avez v\u00e9cu environ 10 950 jours",
        "Le c\u0153ur humain moyen bat environ 2,5 milliards de fois en 70 ans",
        "Votre \u00e2ge exact en mois est utile pour les jalons de sant\u00e9 p\u00e9diatrique",
        "Certaines cultures calculent l'\u00e2ge diff\u00e9remment",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Comment l'\u00e2ge est-il calcul\u00e9 exactement ?", a: "L'\u00e2ge est calcul\u00e9 en trouvant la diff\u00e9rence entre la date actuelle et votre date de naissance, en tenant compte des longueurs de mois variables et des ann\u00e9es bissextiles." },
        { q: 'Ce calculateur tient-il compte des ann\u00e9es bissextiles ?', a: 'Oui, le calculateur prend enti\u00e8rement en compte les ann\u00e9es bissextiles.' },
        { q: 'Quelle est la pr\u00e9cision de ce calculateur ?', a: "Le calculateur est pr\u00e9cis au jour pr\u00e8s. Il utilise l'arithm\u00e9tique de dates standard." },
      ],
    },
    'date-difference': {
      heading: 'Calculer la diff\u00e9rence entre deux dates',
      paragraphs: [
        "Un calculateur de diff\u00e9rence de dates d\u00e9termine la dur\u00e9e exacte entre deux dates, exprim\u00e9e en jours, semaines, mois et ann\u00e9es. Cet outil est essentiel pour la gestion de projets et la planification d'\u00e9v\u00e9nements.",
        "Le calcul des diff\u00e9rences de dates est plus complexe qu'une simple soustraction en raison de la structure irr\u00e9guli\u00e8re de notre calendrier.",
        "Dans les affaires, les calculs de dates sont essentiels pour la gestion des contrats, les conditions de paiement et les calendriers de projets.",
        "Cet outil fournit la diff\u00e9rence dans plusieurs formats : jours totaux, semaines totales, mois totaux et une d\u00e9composition combin\u00e9e ann\u00e9es-mois-jours.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Gestion de projets : calculer la dur\u00e9e d'un projet",
        "D\u00e9lais l\u00e9gaux : d\u00e9terminer le nombre exact de jours pour les prescriptions",
        "Suivi de grossesse : calculer les semaines de grossesse",
        "Planification de voyage : conna\u00eetre la dur\u00e9e de votre voyage",
        "Gestion de contrats : calculer la dur\u00e9e des accords",
      ],
      tipsTitle: 'Conseils pour les calculs de dates',
      tips: [
        "La date de fin n'est g\u00e9n\u00e9ralement pas incluse dans le calcul",
        "Pour les jours ouvrables, soustrayez les week-ends et jours f\u00e9ri\u00e9s",
        "Un mois peut signifier de 28 \u00e0 31 jours selon les mois concern\u00e9s",
        "Les ann\u00e9es bissextiles surviennent les ann\u00e9es divisibles par 4",
        "Le comptage exact des jours aide \u00e0 la planification d'\u00e9v\u00e9nements r\u00e9currents",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: 'Comment les mois sont-ils calcul\u00e9s ?', a: 'Les mois sont calcul\u00e9s sur la base de mois calendaires, pas de p\u00e9riodes fixes de 30 jours.' },
        { q: 'La date de fin est-elle incluse ou exclue ?', a: 'Ce calculateur compte les jours entre les dates de d\u00e9but et de fin, sans inclure la date de fin.' },
        { q: 'Comment sont g\u00e9r\u00e9es les ann\u00e9es bissextiles ?', a: 'Le calculateur prend correctement en compte les ann\u00e9es bissextiles.' },
      ],
    },
    'tip-calculator': {
      heading: 'Comprendre les pourboires',
      paragraphs: [
        "Le pourboire est une pratique courante dans de nombreux pays, particuli\u00e8rement dans la restauration et les services. Un calculateur de pourboire simplifie le processus de calcul du montant appropri\u00e9.",
        "Les coutumes de pourboire varient consid\u00e9rablement dans le monde. Aux \u00c9tats-Unis, 15-20% est la norme. En France, le service est g\u00e9n\u00e9ralement inclus dans les prix affich\u00e9s.",
        "En France, le service est compris dans l'addition (typiquement 15%). Cependant, il est courant de laisser un petit suppl\u00e9ment pour un service exceptionnel, g\u00e9n\u00e9ralement 5-10% ou un arrondi au montant sup\u00e9rieur.",
        "Lors du partage de l'addition, ce calculateur divise \u00e9quitablement le pourboire et le total entre le nombre de personnes.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "D\u00eeners au restaurant : calculer rapidement le pourboire",
        "Repas en groupe : diviser l'addition \u00e9quitablement",
        "Commandes de livraison : d\u00e9terminer un pourboire appropri\u00e9",
        "Prestataires de services : calculer les pourboires pour coiffeurs ou chauffeurs",
        "Voyages : calculer le bon pourboire dans diff\u00e9rents pays",
      ],
      tipsTitle: '\u00c9tiquette du pourboire',
      tips: [
        "En France, le service est inclus dans les prix affich\u00e9s",
        "Laisser un suppl\u00e9ment de 5-10% est appr\u00e9ci\u00e9 pour un excellent service",
        "Pour les livraisons, 1-2\u20ac de pourboire est courant",
        "Dans les bars et caf\u00e9s, laisser la monnaie est habituel",
        "Aux \u00c9tats-Unis, 18-20% est la norme pour un bon service",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: 'Le service est-il inclus en France ?', a: 'Oui, en France, le service est l\u00e9galement inclus dans les prix affich\u00e9s. Cependant, laisser un petit suppl\u00e9ment est appr\u00e9ci\u00e9.' },
        { q: 'Combien donner de pourboire pour une livraison ?', a: 'Pour les livraisons de nourriture, 1-2\u20ac ou 10% est courant en France.' },
        { q: 'Faut-il toujours donner un pourboire ?', a: 'En France, ce n\u2019est pas obligatoire car le service est inclus. C\u2019est un geste de courtoisie pour un service exceptionnel.' },
      ],
    },
    'discount-calculator': {
      heading: 'Comprendre les remises et prix sold\u00e9s',
      paragraphs: [
        "Un calculateur de remise est un outil pratique qui vous aide \u00e0 d\u00e9terminer le prix final d'un article apr\u00e8s application d'une remise en pourcentage.",
        "Les remises sont l'une des strat\u00e9gies de prix les plus courantes dans le commerce de d\u00e9tail. Les magasins utilisent des soldes et des promotions pour attirer les clients.",
        "Lors de l'\u00e9valuation des remises, il est important d'examiner attentivement le prix original. Certains d\u00e9taillants gonflent le prix original avant d'appliquer une remise.",
        "L'empilement de remises peut g\u00e9n\u00e9rer des \u00e9conomies significatives. 20% puis 10% ne font pas 30%, mais 28%.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Shopping : calculer le prix final pendant les soldes",
        "Comparaison de prix : comparer les prix sold\u00e9s entre magasins",
        "Budget : d\u00e9terminer si un prix sold\u00e9 rentre dans votre budget",
        "Prix professionnels : calculer les remises en gros",
        "Coupons : calculer l'\u00e9conomie des coupons de r\u00e9duction",
      ],
      tipsTitle: 'Conseils pour acheter malin',
      tips: [
        "Comparez toujours le prix sold\u00e9 avec le prix r\u00e9gulier chez d'autres d\u00e9taillants",
        "50% de remise signifie que vous payez la moiti\u00e9 ; 75% signifie un quart",
        "M\u00e9fiez-vous des promotions jusqu'\u00e0 X% de remise",
        "Calculez le co\u00fbt par utilisation pour d\u00e9terminer la vraie valeur",
        "Fixez un budget avant de faire les soldes",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: 'Comment calculer une remise en pourcentage ?', a: "Multipliez le prix original par le pourcentage de remise et divisez par 100. Soustrayez le r\u00e9sultat du prix original." },
        { q: 'Comment fonctionnent les remises cumul\u00e9es ?', a: "La deuxi\u00e8me remise s'applique au prix d\u00e9j\u00e0 r\u00e9duit. 20% puis 10% sur 100\u20ac donnent 72\u20ac, pas 70\u20ac." },
        { q: 'Une plus grande remise est-elle toujours meilleure ?', a: 'Pas n\u00e9cessairement. Comparez toujours le prix final avec des produits similaires.' },
      ],
    },
    'unit-converter': {
      heading: "Comprendre les conversions d'unit\u00e9s",
      paragraphs: [
        "La conversion d'unit\u00e9s est une comp\u00e9tence fondamentale utilis\u00e9e en science, ing\u00e9nierie, cuisine, voyage et vie quotidienne. Notre convertisseur prend en charge trois cat\u00e9gories : longueur, poids et temp\u00e9rature.",
        "Le syst\u00e8me m\u00e9trique, utilis\u00e9 par la grande majorit\u00e9 des pays, est bas\u00e9 sur des puissances de 10. Le syst\u00e8me imp\u00e9rial utilise des relations moins intuitives.",
        "La conversion de temp\u00e9rature est unique car les \u00e9chelles ne partagent pas un point z\u00e9ro commun. L'\u00e9chelle Celsius fixe 0 au point de cong\u00e9lation de l'eau et 100 au point d'\u00e9bullition.",
        "La conversion pr\u00e9cise des unit\u00e9s est critique dans des domaines comme la science, la m\u00e9decine et l'ing\u00e9nierie.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Cuisine : convertir les mesures de recettes entre syst\u00e8mes",
        "Voyages : comprendre les distances et temp\u00e9ratures \u00e0 l'\u00e9tranger",
        "Science et ing\u00e9nierie : convertir entre syst\u00e8mes de mesure",
        "Shopping : comparer les tailles et poids de produits internationaux",
        "Sant\u00e9 et fitness : convertir le poids corporel et les mesures",
      ],
      tipsTitle: 'Astuces de conversion rapide',
      tips: [
        "1 pouce \u00e9quivaut exactement \u00e0 2,54 cm",
        "1 kg \u00e9quivaut \u00e0 environ 2,2 livres",
        "Pour convertir approximativement Celsius en Fahrenheit, doublez et ajoutez 30",
        "1 mile \u00e9quivaut \u00e0 environ 1,6 km",
        "1 once \u00e9quivaut \u00e0 environ 28,35 grammes",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: 'Comment convertir Celsius en Fahrenheit ?', a: "Multipliez la temp\u00e9rature en Celsius par 9/5 et ajoutez 32." },
        { q: "Quelle est la diff\u00e9rence entre m\u00e9trique et imp\u00e9rial ?", a: "Le syst\u00e8me m\u00e9trique est bas\u00e9 sur des puissances de 10 (m\u00e8tres, grammes). Le syst\u00e8me imp\u00e9rial utilise pieds, livres et gallons." },
        { q: 'Quelle est la pr\u00e9cision de ces conversions ?', a: "Nos conversions utilisent des facteurs standard et sont pr\u00e9cises \u00e0 au moins 4 d\u00e9cimales." },
      ],
    },
    'fuel-cost': {
      heading: 'Comprendre les co\u00fbts de carburant',
      paragraphs: [
        "Un calculateur de co\u00fbt de carburant vous aide \u00e0 estimer la d\u00e9pense totale en carburant pour tout trajet bas\u00e9 sur trois facteurs cl\u00e9s : la distance, la consommation et le prix du carburant.",
        "La consommation de carburant est exprim\u00e9e en litres pour 100 kilom\u00e8tres (L/100km) en Europe, o\u00f9 des nombres plus bas sont meilleurs.",
        "Le prix du carburant peut varier consid\u00e9rablement selon la localisation, le type de carburant et les conditions du march\u00e9.",
        "Au-del\u00e0 de la planification de voyages, comprendre les co\u00fbts de carburant est important pour des d\u00e9cisions financi\u00e8res comme le choix entre v\u00e9hicules.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Budget de voyage : estimer le co\u00fbt du carburant avant un long trajet",
        "Co\u00fbts de trajet domicile-travail : calculer les d\u00e9penses mensuelles",
        "Comparaison de v\u00e9hicules : comparer les co\u00fbts entre diff\u00e9rents v\u00e9hicules",
        "Voyages d'affaires : calculer les frais de carburant remboursables",
        "Covoiturage : partager \u00e9quitablement les co\u00fbts",
      ],
      tipsTitle: '\u00c9conomiser du carburant',
      tips: [
        "Maintenir la bonne pression des pneus peut r\u00e9duire la consommation de 3%",
        "\u00c9viter la conduite agressive ; l'acc\u00e9l\u00e9ration brusque augmente la consommation",
        "Retirer le poids inutile du v\u00e9hicule",
        "Utiliser le r\u00e9gulateur de vitesse sur autoroute",
        "Planifier son itin\u00e9raire pour \u00e9viter les embouteillages",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: 'Comment trouver la consommation de ma voiture ?', a: "Consultez le manuel du propri\u00e9taire ou calculez-la vous-m\u00eame en faisant le plein, notant le kilom\u00e9trage, puis en divisant les litres par les kilom\u00e8tres parcourus fois 100." },
        { q: 'Pourquoi ma consommation r\u00e9elle diff\u00e8re-t-elle des sp\u00e9cifications ?', a: "Les sp\u00e9cifications sont mesur\u00e9es en conditions de laboratoire. La consommation r\u00e9elle varie selon le style de conduite, le trafic et le terrain." },
        { q: 'Comment la vitesse affecte-t-elle la consommation ?', a: "La plupart des v\u00e9hicules atteignent leur efficacit\u00e9 optimale entre 80-110 km/h. Au-del\u00e0, la consommation augmente significativement." },
      ],
    },
    'currency-converter': {
      heading: 'Comprendre la conversion de devises',
      paragraphs: [
        "Un convertisseur de devises est un outil essentiel pour les voyageurs internationaux, les acheteurs en ligne et les professionnels. Ce calculateur utilise des taux de r\u00e9f\u00e9rence de la Banque centrale europ\u00e9enne et de sources de march\u00e9, mis \u00e0 jour r\u00e9guli\u00e8rement, pour une r\u00e9f\u00e9rence rapide.",
        "Les taux de change sont d\u00e9termin\u00e9s par le march\u00e9 des changes (forex), le plus grand march\u00e9 financier au monde avec plus de 6 000 milliards de dollars de volume quotidien.",
        "Lors du change de devises, il est important de comprendre que vous obtiendrez rarement le taux interbancaire. Les banques et bureaux de change ajoutent une marge de 1-5%.",
        "Les principales devises mondiales comprennent le Dollar am\u00e9ricain (USD), l'Euro (EUR), la Livre sterling (GBP) et le Yen japonais (JPY).",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Planification de voyage : estimer les co\u00fbts dans votre devise locale",
        "Shopping en ligne : convertir les prix de sites internationaux",
        "Facturation professionnelle : convertir les montants entre devises",
        "Analyse d'investissement : comparer les rendements dans diff\u00e9rents march\u00e9s",
        "Virements : estimer le montant re\u00e7u lors d'envois \u00e0 l'\u00e9tranger",
      ],
      tipsTitle: 'Conseils de change',
      tips: [
        "\u00c9vitez le change \u00e0 l'a\u00e9roport ; les taux sont g\u00e9n\u00e9ralement 5-10% moins avantageux",
        "Utilisez des cartes bancaires sans frais de transaction \u00e0 l'\u00e9tranger",
        "Surveillez les taux de change avant un voyage",
        "Attention \u00e0 la conversion dynamique de devise (DCC) aux distributeurs \u00e9trangers",
        "Pour les gros virements, les services en ligne offrent souvent de meilleurs taux",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: 'Les taux de ce calculateur sont-ils pr\u00e9cis ?', a: 'Les taux sont approximatifs et fournis \u00e0 titre indicatif uniquement. Pour les transactions r\u00e9elles, v\u00e9rifiez toujours le taux actuel aupr\u00e8s de votre banque.' },
        { q: "Qu'est-ce que le taux interbancaire ?", a: "C'est le point m\u00e9dian entre les prix d'achat et de vente de deux devises. C'est le taux le plus \u00e9quitable mais rarement accessible aux particuliers." },
        { q: 'Pourquoi ai-je un taux diff\u00e9rent \u00e0 la banque ?', a: 'Les banques ajoutent une marge au taux interbancaire pour r\u00e9aliser un b\u00e9n\u00e9fice. Cette marge peut \u00eatre de 1-5%.' },
      ],
    },
    'timezone-converter': {
      heading: 'Comprendre les fuseaux horaires',
      paragraphs: [
        "Les fuseaux horaires sont des r\u00e9gions de la Terre qui observent la m\u00eame heure standard. Le monde est divis\u00e9 en 24 fuseaux horaires principaux.",
        "Le syst\u00e8me moderne de fuseaux horaires a \u00e9t\u00e9 \u00e9tabli \u00e0 la fin du XIXe si\u00e8cle pour standardiser les horaires de chemins de fer.",
        "L'heure d'\u00e9t\u00e9 ajoute de la complexit\u00e9 aux conversions. La plupart de l'Europe avance les horloges d'une heure au printemps et les recule en automne.",
        "Ce convertisseur utilise la base de donn\u00e9es IANA des fuseaux horaires via l'API Intl du navigateur pour une pr\u00e9cision optimale.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "T\u00e9l\u00e9travail : planifier des r\u00e9unions \u00e0 travers les fuseaux horaires",
        "Voyages : planifier votre emploi du temps dans un autre fuseau",
        "Appels internationaux : trouver le bon moment pour appeler",
        "\u00c9v\u00e9nements en direct : d\u00e9terminer l'heure locale de diffusion",
        "Affaires : coordonner les d\u00e9lais entre bureaux mondiaux",
      ],
      tipsTitle: 'Conseils sur les fuseaux horaires',
      tips: [
        "UTC est le standard mondial ; il ne change pas avec l'heure d'\u00e9t\u00e9",
        "La ligne de changement de date suit approximativement le 180e m\u00e9ridien",
        "L'Inde utilise un seul fuseau horaire (UTC+5:30) pour tout le pays",
        "La Chine utilise un seul fuseau (UTC+8) malgr\u00e9 son immense \u00e9tendue",
        "Pour les r\u00e9unions internationales, trouvez des heures dans les horaires de bureau de tous",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Qu'est-ce que l'UTC ?", a: "L'UTC (Temps universel coordonn\u00e9) est le standard de temps principal. Il ne change pas avec l'heure d'\u00e9t\u00e9." },
        { q: "Qu'est-ce que l'heure d'\u00e9t\u00e9 ?", a: "C'est la pratique d'avancer les horloges d'une heure pendant les mois chauds. Tous les pays ne l'observent pas." },
        { q: 'Pourquoi certains fuseaux ont-ils des d\u00e9calages de 30 minutes ?', a: "Plusieurs r\u00e9gions utilisent des d\u00e9calages de 30 ou 45 minutes par rapport \u00e0 l'UTC pour mieux s'aligner avec l'heure solaire." },
      ],
    },
    'retirement-calculator': {
      heading: "Comprendre la planification de la retraite",
      paragraphs: [
        "La planification de la retraite est l'une des activit\u00e9s financi\u00e8res les plus importantes. Ce calculateur projette la valeur future de votre \u00e9pargne bas\u00e9e sur vos \u00e9conomies actuelles, vos cotisations mensuelles et le rendement attendu.",
        "La puissance des int\u00e9r\u00eats compos\u00e9s est le moteur de la croissance de l'\u00e9pargne-retraite. Commencer t\u00f4t et cotiser r\u00e9guli\u00e8rement peut g\u00e9n\u00e9rer des sommes consid\u00e9rables sur des d\u00e9cennies.",
        "La r\u00e8gle des 4% sugg\u00e8re de retirer 4% de votre \u00e9pargne la premi\u00e8re ann\u00e9e de retraite et d'ajuster ce montant pour l'inflation chaque ann\u00e9e suivante.",
        "L'inflation \u00e9rode silencieusement le pouvoir d'achat. M\u00eame \u00e0 un taux mod\u00e9r\u00e9 de 3%, 1 000 000\u20ac dans 30 ans n'aura que le pouvoir d'achat d'environ 412 000\u20ac d'aujourd'hui.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Fixation d'objectifs : d\u00e9terminer combien \u00e9pargner",
        "Planification des cotisations : trouver le montant mensuel optimal",
        "Analyse de sc\u00e9narios : comparer diff\u00e9rents rendements et cotisations",
        "Retraite anticip\u00e9e : calculer si vos \u00e9conomies le permettent",
        "Abondement employeur : prendre en compte la contribution de l'employeur",
      ],
      tipsTitle: 'Conseils de planification',
      tips: [
        "Commencez \u00e0 \u00e9pargner le plus t\u00f4t possible ; le temps est le facteur le plus puissant",
        "Visez au moins 15% de vos revenus bruts pour la retraite",
        "Profitez pleinement de l'abondement de l'employeur",
        "Diversifiez vos investissements entre actions, obligations et autres classes d'actifs",
        "Augmentez vos cotisations d'au moins 1% chaque ann\u00e9e",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: "Combien faut-il \u00e9pargner pour la retraite ?", a: "Une r\u00e8gle g\u00e9n\u00e9rale est 25 fois vos d\u00e9penses annuelles. Si vous d\u00e9pensez 40 000\u20ac par an, il vous faudrait environ 1 000 000\u20ac." },
        { q: 'Quel rendement annuel est r\u00e9aliste ?', a: 'Historiquement, un portefeuille diversifi\u00e9 d\u2019actions a rapport\u00e9 environ 7-10% par an avant inflation.' },
        { q: "Qu'est-ce que la r\u00e8gle des 4% ?", a: "Elle sugg\u00e8re de retirer 4% de votre \u00e9pargne la premi\u00e8re ann\u00e9e de retraite, avec une haute probabilit\u00e9 de durer au moins 30 ans." },
      ],
    },
    'calorie-calculator': {
      heading: "Comprendre les besoins caloriques et l'\u00e9quation de Mifflin-St Jeor",
      paragraphs: [
        "Les calories sont l'unit\u00e9 d'\u00e9nergie que notre corps utilise pour fonctionner, des processus biologiques de base comme la respiration aux activit\u00e9s physiques comme la marche et l'exercice.",
        "Ce calculateur utilise l'\u00e9quation de Mifflin-St Jeor, consid\u00e9r\u00e9e comme la formule la plus pr\u00e9cise pour estimer le M\u00e9tabolisme de Base (MB) par l'Association di\u00e9t\u00e9tique am\u00e9ricaine.",
        "Votre D\u00e9pense \u00c9nerg\u00e9tique Journali\u00e8re Totale (TDEE) est votre MB multipli\u00e9 par un facteur d'activit\u00e9. Les multiplicateurs vont de 1,2 pour les personnes s\u00e9dentaires \u00e0 1,9 pour les tr\u00e8s actives.",
        "Pour perdre du poids, vous devez cr\u00e9er un d\u00e9ficit calorique. Un d\u00e9ficit de 500 kcal par jour entra\u00eene environ 0,45 kg de perte de poids par semaine.",
      ],
      useCasesTitle: 'Cas d\u2019utilisation courants',
      useCases: [
        "Perte de poids : d\u00e9terminer votre objectif calorique pour un d\u00e9ficit durable",
        "Prise de muscle : calculer votre surplus calorique pour une prise de masse maigre",
        "Maintien : d\u00e9couvrir combien de calories pour maintenir votre poids",
        "Planification de repas : utiliser votre objectif quotidien pour \u00e9quilibrer vos repas",
        "Suivi fitness : combiner la conscience calorique avec le suivi d'exercice",
      ],
      tipsTitle: 'Conseils nutritionnels',
      tips: [
        "Un d\u00e9ficit calorique mod\u00e9r\u00e9 de 250-500 kcal par jour est plus durable qu'une restriction extr\u00eame",
        "Un apport en prot\u00e9ines de 1,6-2,2g par kg de poids corporel soutient le maintien musculaire",
        "Ne descendez pas en dessous de 1 200 kcal/jour (femmes) ou 1 500 kcal/jour (hommes) sans suivi m\u00e9dical",
        "Suivez votre alimentation pendant au moins 2 semaines",
        "Concentrez-vous sur les aliments riches en nutriments plut\u00f4t que sur le simple comptage de calories",
      ],
      faqTitle: 'Questions fr\u00e9quentes',
      faqs: [
        { q: 'Quelle est la diff\u00e9rence entre MB et TDEE ?', a: "Le MB (M\u00e9tabolisme de Base) repr\u00e9sente les calories n\u00e9cessaires au repos complet. Le TDEE inclut le MB plus les calories br\u00fbl\u00e9es par les activit\u00e9s quotidiennes." },
        { q: 'Quelle est la pr\u00e9cision de ce calculateur ?', a: "L'\u00e9quation de Mifflin-St Jeor est la plus pr\u00e9cise, g\u00e9n\u00e9ralement dans les 10% des valeurs r\u00e9elles." },
        { q: 'Pourquoi les besoins caloriques diminuent-ils avec l\u2019\u00e2ge ?', a: "Principalement en raison de la perte naturelle de masse musculaire (sarcopenie). L'entra\u00eenement musculaire r\u00e9gulier peut ralentir ce d\u00e9clin." },
      ],
    },
  },
  cards: [
{ id: 'compound-interest', title: "Calculatrice d'int\u00e9r\u00eat compos\u00e9", description: 'Simulez vos investissements avec les int\u00e9r\u00eats compos\u00e9s et les versements mensuels.' },
    { id: 'loan', title: 'Calculatrice de pr\u00eat', description: "Calculez vos mensualit\u00e9s, le co\u00fbt total et consultez le tableau d'amortissement." },
    { id: 'percentage', title: 'Calculatrice de pourcentage', description: 'Calculez des pourcentages, des variations et des proportions en un instant.' },
    { id: 'salary', title: 'Calculatrice de salaire', description: 'Convertissez votre salaire entre horaire, journalier, mensuel et annuel.' },
    { id: 'bmi', title: 'Calculateur IMC', description: 'Calculez votre indice de masse corporelle et d\u00e9couvrez votre cat\u00e9gorie.' },
    { id: 'mortgage', title: 'Calculatrice hypoth\u00e9caire', description: "Simulez votre pr\u00eat immobilier avec tableau d'amortissement d\u00e9taill\u00e9." },
    { id: 'age-calculator', title: "Calculateur d'\u00e2ge", description: "Calculez votre \u00e2ge exact en ann\u00e9es, mois et jours." },
    { id: 'date-difference', title: 'Diff\u00e9rence entre dates', description: 'Calculez le nombre exact de jours, semaines et mois entre deux dates.' },
    { id: 'tip-calculator', title: 'Calculateur de pourboire', description: "Calculez le pourboire et divisez l'addition entre plusieurs personnes." },
    { id: 'discount-calculator', title: 'Calculateur de remise', description: "Calculez le prix final apr\u00e8s remise et combien vous \u00e9conomisez." },
    { id: 'unit-converter', title: "Convertisseur d'unit\u00e9s", description: "Convertissez entre unit\u00e9s de longueur, poids et temp\u00e9rature." },
    { id: 'fuel-cost', title: 'Calculateur carburant', description: "Estimez le co\u00fbt total du carburant selon la distance et la consommation." },
    { id: 'currency-converter', title: 'Convertisseur de devises', description: 'Convertissez entre 20 devises mondiales avec des taux approximatifs.' },
    { id: 'timezone-converter', title: 'Convertisseur de fuseau horaire', description: "Convertissez l'heure entre les principaux fuseaux horaires du monde." },
    { id: 'retirement-calculator', title: 'Calculateur retraite', description: "Projetez votre \u00e9pargne-retraite avec croissance compos\u00e9e et inflation." },
    { id: 'calorie-calculator', title: 'Calculateur de calories', description: "Calculez vos besoins caloriques quotidiens selon l'\u00e2ge, le poids et l'activit\u00e9." },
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
  ageCalculator: {
    seoTitle: "Calculateur d'\u00c2ge \u2014 Quel \u00e2ge ai-je ?",
    seoDescription: "Calculez votre \u00e2ge exact en ann\u00e9es, mois et jours. D\u00e9couvrez combien de jours vous avez v\u00e9cu.",
    seoKeywords: ["calculateur \u00e2ge", "quel \u00e2ge ai-je", "calculer \u00e2ge", "\u00e2ge en jours"],
    title: "Calculateur d'\u00c2ge",
    subtitle: "Entrez votre date de naissance pour calculer votre \u00e2ge exact en ann\u00e9es, mois et jours.",
    birthDate: 'Date de naissance',
    yourAge: 'Votre \u00e2ge',
    years: 'ans',
    months: 'mois',
    days: 'jours',
    totalMonths: 'Mois totaux',
    totalWeeks: 'Semaines totales',
    totalDays: 'Jours totaux',
    nextBirthday: "Jours avant l'anniversaire",
  },
  dateDifference: {
    seoTitle: 'Diff\u00e9rence entre Dates \u2014 Jours entre deux dates',
    seoDescription: 'Calculez le nombre de jours, semaines, mois et ann\u00e9es entre deux dates.',
    seoKeywords: ['diff\u00e9rence dates', 'jours entre dates', 'calculateur dates'],
    title: 'Diff\u00e9rence entre Dates',
    subtitle: 'Calculez le nombre exact de jours, semaines, mois et ann\u00e9es entre deux dates.',
    startDate: 'Date de d\u00e9but',
    endDate: 'Date de fin',
    difference: 'Diff\u00e9rence',
    years: 'ans',
    months: 'mois',
    days: 'jours',
    totalDays: 'Jours totaux',
    totalWeeks: 'Semaines totales',
    totalMonths: 'Mois totaux',
    weeksAnd: 'et',
    weeksAndDays: 'Semaines et Jours',
  },
  tipCalculator: {
    seoTitle: "Calculateur de Pourboire \u2014 Divisez l'addition",
    seoDescription: "Calculez le pourboire et divisez l'addition entre plusieurs personnes.",
    seoKeywords: ['calculateur pourboire', 'diviser addition', 'calcul pourboire'],
    title: 'Calculateur de Pourboire',
    subtitle: "Calculez le pourboire, le total et divisez entre n'importe quel nombre de personnes.",
    billAmount: "Montant de l'addition (\u20ac)",
    tipPercentage: 'Pourcentage de pourboire (%)',
    splitBetween: 'Diviser entre (personnes)',
    tipAmount: 'Montant du pourboire',
    totalAmount: 'Montant total',
    perPerson: 'Par personne',
    tipPerPerson: 'Pourboire par personne',
  },
  discountCalculator: {
    seoTitle: 'Calculateur de Remise \u2014 Prix final et \u00e9conomies',
    seoDescription: "Calculez le prix final apr\u00e8s remise et combien vous \u00e9conomisez.",
    seoKeywords: ['calculateur remise', 'prix apr\u00e8s remise', 'calcul remise'],
    title: 'Calculateur de Remise',
    subtitle: "Calculez le prix final apr\u00e8s une remise et voyez combien vous \u00e9conomisez.",
    originalPrice: 'Prix original (\u20ac)',
    discountPercent: 'Remise (%)',
    originalPriceLabel: 'Prix original',
    youSave: 'Vous \u00e9conomisez',
    finalPrice: 'Prix final',
  },
  unitConverter: {
    seoTitle: "Convertisseur d'Unit\u00e9s \u2014 Longueur, Poids et Temp\u00e9rature",
    seoDescription: "Convertissez entre unit\u00e9s m\u00e9triques et imp\u00e9riales pour la longueur, le poids et la temp\u00e9rature.",
    seoKeywords: ["convertisseur unit\u00e9s", "conversion unit\u00e9s", "cm en pouces", "kg en livres"],
    title: "Convertisseur d'Unit\u00e9s",
    subtitle: "Convertissez instantan\u00e9ment entre unit\u00e9s de longueur, poids et temp\u00e9rature.",
    length: 'Longueur',
    weight: 'Poids',
    temperature: 'Temp\u00e9rature',
    value: 'Valeur',
    from: 'De',
    to: '\u00c0',
    swap: '\u00c9changer',
    result: 'R\u00e9sultat',
  },
  fuelCost: {
    seoTitle: 'Calculateur de Carburant \u2014 Co\u00fbt de trajet',
    seoDescription: "Calculez le co\u00fbt du carburant pour tout trajet selon la distance, la consommation et le prix.",
    seoKeywords: ['calculateur carburant', 'co\u00fbt essence', 'consommation carburant'],
    title: 'Calculateur de Carburant',
    subtitle: "Estimez le co\u00fbt total du carburant selon la distance, la consommation et le prix.",
    distance: 'Distance (km)',
    fuelEfficiency: 'Consommation (L/100km)',
    fuelPrice: 'Prix du carburant (\u20ac/litre)',
    fuelNeeded: 'Carburant n\u00e9cessaire',
    fuelUnit: 'litres',
    costPerUnit: 'Co\u00fbt par km',
    totalCost: 'Co\u00fbt total',
  },
  currencyConverter: {
    seoTitle: 'Convertisseur de Devises \u2014 Taux de change',
    seoDescription: 'Convertissez entre 20 devises mondiales principales avec des taux de change approximatifs.',
    seoKeywords: ['convertisseur devises', 'taux de change', 'convertir monnaie', 'EUR en USD'],
    title: 'Convertisseur de Devises',
    subtitle: 'Convertissez entre les principales devises mondiales avec des taux approximatifs.',
    amount: 'Montant',
    from: 'De',
    to: '\u00c0',
    swap: '\u00c9changer les devises',
    result: 'Montant converti',
    disclaimer: "Les taux de change sont approximatifs et fournis \u00e0 titre indicatif uniquement. Ils ne refl\u00e8tent pas n\u00e9cessairement les taux actuels du march\u00e9. Ne pas utiliser pour des transactions financi\u00e8res.",
  },
  timezoneConverter: {
    seoTitle: 'Convertisseur de Fuseau Horaire \u2014 Horloge mondiale',
    seoDescription: "Convertissez l'heure entre les fuseaux horaires du monde. Convertisseur gratuit.",
    seoKeywords: ['convertisseur fuseau horaire', 'd\u00e9calage horaire', 'heure mondiale'],
    title: 'Convertisseur de Fuseau Horaire',
    subtitle: "Convertissez l'heure entre les principaux fuseaux horaires du monde.",
    date: 'Date',
    hour: 'Heure (0-23)',
    minute: 'Minute (0-59)',
    from: 'Fuseau horaire source',
    to: 'Fuseau horaire cible',
    swap: '\u00c9changer les fuseaux',
    convertedTime: 'Heure convertie',
    timeDifference: 'D\u00e9calage horaire',
  },
  retirementCalculator: {
    seoTitle: 'Calculateur Retraite \u2014 Projection d\u2019\u00e9pargne',
    seoDescription: "Projetez votre \u00e9pargne-retraite avec croissance compos\u00e9e et ajustement \u00e0 l'inflation.",
    seoKeywords: ['calculateur retraite', '\u00e9pargne retraite', 'planification retraite'],
    title: 'Calculateur Retraite',
    subtitle: "Projetez votre \u00e9pargne-retraite selon vos \u00e9conomies actuelles, vos cotisations et le rendement attendu.",
    currentSavings: '\u00c9pargne actuelle (\u20ac)',
    monthlyContribution: 'Cotisation mensuelle (\u20ac)',
    yearsToRetirement: "Ann\u00e9es jusqu'\u00e0 la retraite",
    annualReturn: 'Rendement annuel attendu (%)',
    inflationRate: "Taux d'inflation (%)",
    projectedSavings: '\u00c9pargne projet\u00e9e \u00e0 la retraite',
    inflationAdjusted: "Ajust\u00e9 \u00e0 l'inflation (euros d'aujourd'hui)",
    totalContributed: 'Total cotis\u00e9',
    totalInterest: 'Croissance des investissements',
    monthlyWithdrawal: 'Retrait mensuel (r\u00e8gle des 4%)',
    realMonthlyWithdrawal: 'Retrait mensuel r\u00e9el',
    withdrawalNote: "La r\u00e8gle des 4% sugg\u00e8re de retirer 4% de votre \u00e9pargne annuellement \u00e0 la retraite. C'est une estimation simplifi\u00e9e ; consultez un conseiller financier.",
  },
  calorieCalculator: {
    seoTitle: 'Calculateur de Calories \u2014 Besoins caloriques quotidiens',
    seoDescription: "Calculez vos besoins caloriques quotidiens avec l'\u00e9quation de Mifflin-St Jeor.",
    seoKeywords: ['calculateur calories', 'TDEE', 'MB', 'besoins caloriques', 'Mifflin-St Jeor'],
    title: 'Calculateur de Calories',
    subtitle: "Calculez vos besoins caloriques quotidiens selon l'\u00e2ge, le poids, la taille et le niveau d'activit\u00e9.",
    gender: 'Genre',
    male: 'Homme',
    female: 'Femme',
    age: '\u00c2ge (ans)',
    weight: 'Poids (kg)',
    height: 'Taille (cm)',
    activityLevel: "Niveau d'activit\u00e9",
    sedentary: 'S\u00e9dentaire (travail de bureau, peu d\u2019exercice)',
    light: 'L\u00e9g\u00e8rement actif (exercice l\u00e9ger 1-3 jours/semaine)',
    moderate: 'Mod\u00e9r\u00e9ment actif (exercice mod\u00e9r\u00e9 3-5 jours/semaine)',
    active: 'Tr\u00e8s actif (exercice intense 6-7 jours/semaine)',
    veryActive: 'Extr\u00eamement actif (exercice tr\u00e8s intense, travail physique)',
    dailyCalories: 'Besoins caloriques quotidiens',
    kcalPerDay: 'kcal/jour',
    bmrLabel: 'M\u00e9tabolisme de base (MB)',
    loseFast: 'Perdre vite (-500 kcal)',
    loseSlow: 'Perdre lentement (-250 kcal)',
    gainSlow: 'Prendre lentement (+250 kcal)',
    gainFast: 'Prendre vite (+500 kcal)',
    disclaimer: "Ce calculateur utilise l'\u00e9quation de Mifflin-St Jeor. Les r\u00e9sultats sont approximatifs et ne remplacent pas un avis m\u00e9dical ou nutritionnel professionnel.",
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
    editorialTitle: 'Sua su\u00edte completa de calculadoras gratuitas',
    editorialText: 'O CalcFree \u00e9 uma cole\u00e7\u00e3o de calculadoras gratuitas que funcionam diretamente no seu navegador. Seja para calcular INSS, simular imposto de renda, verificar seus direitos na rescis\u00e3o trabalhista, calcular juros compostos ou simular um financiamento, o CalcFree tem tudo o que voc\u00ea precisa. Todas as ferramentas rodam inteiramente no seu navegador, o que significa que seus dados nunca saem do seu dispositivo.',
    whyFreeTitle: 'Por que o CalcFree \u00e9 gr\u00e1tis?',
    whyFreeText: 'Acreditamos que ferramentas de c\u00e1lculo essenciais devem ser acess\u00edveis a todos. O CalcFree \u00e9 mantido por publicidade n\u00e3o intrusiva, o que nos permite oferecer cada calculadora gratuitamente, sem cadastro, sem assinaturas e sem custos ocultos.',
    whoTitle: 'Para quem \u00e9 o CalcFree?',
    whoText: 'O CalcFree \u00e9 para qualquer pessoa que precise de c\u00e1lculos r\u00e1pidos e confi\u00e1veis. Trabalhadores usam nossas calculadoras de INSS e rescis\u00e3o. Investidores usam a calculadora de juros compostos. Qualquer um que busque resultados precisos e instant\u00e2neos.',
    privacyBannerTitle: 'Sua privacidade importa',
    privacyBannerText: 'Todos os c\u00e1lculos acontecem no seu navegador. Nunca coletamos, armazenamos ou transmitimos seus dados pessoais.',
    howItWorksTitle: 'Como Funciona',
    howItWorksSteps: [
      { title: 'Escolha uma calculadora', description: 'Navegue pela nossa cole\u00e7\u00e3o de calculadoras gratuitas e selecione a que atende \u00e0s suas necessidades.' },
      { title: 'Insira seus valores', description: 'Preencha os campos obrigat\u00f3rios com seus n\u00fameros. Cada calculadora oferece r\u00f3tulos claros e orienta\u00e7\u00e3o.' },
      { title: 'Obtenha resultados instant\u00e2neos', description: 'Os resultados s\u00e3o calculados instantaneamente no seu navegador. Copie, compartilhe ou ajuste seus dados para explorar diferentes cen\u00e1rios.' },
    ],
    faqTitle: 'Perguntas Frequentes',
    faqs: [
      { q: 'O CalcFree \u00e9 realmente gr\u00e1tis?', a: 'Sim, o CalcFree \u00e9 100% gratuito. Somos mantidos por publicidade n\u00e3o intrusiva, ent\u00e3o voc\u00ea nunca precisa pagar, se cadastrar ou criar uma conta.' },
      { q: 'Os c\u00e1lculos s\u00e3o precisos?', a: 'Sim. Nossas calculadoras utilizam f\u00f3rmulas matem\u00e1ticas padr\u00e3o e s\u00e3o testadas regularmente para garantir a precis\u00e3o. No entanto, os resultados s\u00e3o informativos e n\u00e3o substituem orienta\u00e7\u00e3o financeira ou m\u00e9dica profissional.' },
      { q: 'Voc\u00eas armazenam meus dados?', a: 'N\u00e3o. Todos os c\u00e1lculos acontecem inteiramente no seu navegador. Nunca coletamos, armazenamos ou transmitimos seus dados pessoais ou entradas de c\u00e1lculo.' },
      { q: 'Quais calculadoras est\u00e3o dispon\u00edveis?', a: 'O CalcFree oferece calculadoras de INSS, imposto de renda, rescis\u00e3o, FGTS, juros compostos, financiamento e mais. Estamos constantemente adicionando novas ferramentas.' },
      { q: 'Preciso instalar algo?', a: 'N\u00e3o. O CalcFree funciona diretamente no seu navegador web em qualquer dispositivo. N\u00e3o h\u00e1 nada para baixar ou instalar.' },
    ],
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
    privacyPolicy: 'Pol\u00edtica de Privacidade',
    termsOfUse: 'Termos de Uso',
    aboutUs: 'Sobre N\u00f3s',
  },
  pages: {
    about: {
      metaTitle: 'Sobre o CalcFree',
      metaDescription: 'Conhe\u00e7a o CalcFree, uma su\u00edte gratuita de calculadoras online para finan\u00e7as, sa\u00fade e matem\u00e1tica.',
      title: 'Sobre o CalcFree',
      intro: 'O CalcFree \u00e9 uma plataforma gratuita e de acesso aberto que oferece calculadoras online de alta qualidade para finan\u00e7as, sa\u00fade e matem\u00e1tica do dia a dia. Nossa miss\u00e3o \u00e9 tornar ferramentas de c\u00e1lculo essenciais acess\u00edveis a todos, sem cadastro e sem custos ocultos.',
      missionTitle: 'Nossa Miss\u00e3o',
      missionText: 'Acreditamos que todos merecem acesso a ferramentas de c\u00e1lculo precisas e confi\u00e1veis. Nossas calculadoras s\u00e3o projetadas para serem intuitivas, r\u00e1pidas e confi\u00e1veis.',
      whatWeOfferTitle: 'O Que Oferecemos',
      whatWeOfferText: 'O CalcFree oferece uma cole\u00e7\u00e3o crescente de calculadoras em m\u00faltiplas categorias:',
      features: [
        'Calculadoras trabalhistas: INSS, Imposto de Renda, Rescis\u00e3o, FGTS',
        'Calculadoras financeiras: juros compostos, financiamento (SAC e Price)',
        'Sa\u00fade: IMC (\u00cdndice de Massa Corporal)',
        'Suporte multi-idioma: dispon\u00edvel em portugu\u00eas, ingl\u00eas, espanhol, alem\u00e3o e franc\u00eas',
        'Design responsivo para celular e qualquer dispositivo',
        'Modo escuro para uso confort\u00e1vel em qualquer condi\u00e7\u00e3o de luz',
      ],
      privacyTitle: 'Privacidade em Primeiro Lugar',
      privacyText: 'Todos os c\u00e1lculos s\u00e3o realizados inteiramente no seu navegador. Nunca coletamos, armazenamos ou transmitimos seus dados pessoais ou entradas de c\u00e1lculo.',
      contactTitle: 'Fale Conosco',
      contactText: 'Tem uma d\u00favida, sugest\u00e3o ou encontrou um erro? Adorar\u00edamos ouvir de voc\u00ea.',
    },
    privacy: {
      metaTitle: 'Pol\u00edtica de Privacidade',
      metaDescription: 'Pol\u00edtica de privacidade do CalcFree. Saiba como protegemos seus dados.',
      title: 'Pol\u00edtica de Privacidade',
      lastUpdated: '\u00daltima atualiza\u00e7\u00e3o: mar\u00e7o de 2026',
      intro: 'Esta Pol\u00edtica de Privacidade descreve como o CalcFree lida com informa\u00e7\u00f5es quando voc\u00ea utiliza nosso site calcfree.org. Estamos comprometidos com a prote\u00e7\u00e3o da sua privacidade.',
      dataCollectionTitle: 'Informa\u00e7\u00f5es que N\u00e3o Coletamos',
      dataCollectionText: 'O CalcFree n\u00e3o coleta, armazena ou processa nenhum dado pessoal que voc\u00ea insere em nossas calculadoras. N\u00e3o exigimos cria\u00e7\u00e3o de conta, endere\u00e7os de e-mail ou qualquer outra informa\u00e7\u00e3o pessoal identific\u00e1vel.',
      clientSideTitle: 'Processamento no Navegador',
      clientSideText: 'Todos os c\u00e1lculos no CalcFree s\u00e3o realizados inteiramente dentro do seu navegador web usando JavaScript. Seus dados nunca saem do seu dispositivo. Quando voc\u00ea insere n\u00fameros em nossas calculadoras, o processamento acontece localmente no seu computador ou celular.',
      cookiesTitle: 'Cookies e Armazenamento Local',
      cookiesText: 'O CalcFree utiliza armazenamento m\u00ednimo do navegador:',
      cookiesList: [
        'Prefer\u00eancia de tema (modo escuro/claro): armazenada no localStorage para lembrar sua prefer\u00eancia entre visitas.',
        'Cookies do Google AdSense: nosso parceiro de publicidade Google pode definir cookies para exibir an\u00fancios relevantes.',
      ],
      adsenseTitle: 'Google AdSense e Publicidade',
      adsenseText: 'O CalcFree exibe an\u00fancios atrav\u00e9s do Google AdSense para manter a disponibilidade gratuita de nossas ferramentas. O Google pode usar cookies para exibir an\u00fancios baseados em suas visitas anteriores.',
      adsenseOptOut: 'Voc\u00ea pode desativar a publicidade personalizada visitando',
      thirdPartyTitle: 'Servi\u00e7os de Terceiros',
      thirdPartyText: 'Al\u00e9m do Google AdSense, o CalcFree utiliza o Cloudflare para entrega de conte\u00fado e prote\u00e7\u00e3o DDoS.',
      childrenTitle: 'Privacidade de Crian\u00e7as',
      childrenText: 'O CalcFree n\u00e3o coleta conscientemente informa\u00e7\u00f5es pessoais de crian\u00e7as menores de 13 anos.',
      changesTitle: 'Altera\u00e7\u00f5es nesta Pol\u00edtica',
      changesText: 'Podemos atualizar esta Pol\u00edtica de Privacidade periodicamente. As altera\u00e7\u00f5es ser\u00e3o publicadas nesta p\u00e1gina.',
      contactTitle: 'Fale Conosco',
      contactText: 'Se voc\u00ea tiver d\u00favidas sobre esta Pol\u00edtica de Privacidade, entre em contato conosco:',
    },
    terms: {
      metaTitle: 'Termos de Uso',
      metaDescription: 'Termos de uso do CalcFree. Condi\u00e7\u00f5es para o uso de nossas calculadoras gratuitas.',
      title: 'Termos de Uso',
      lastUpdated: '\u00daltima atualiza\u00e7\u00e3o: mar\u00e7o de 2026',
      intro: 'Ao acessar e utilizar o CalcFree (calcfree.org), voc\u00ea concorda com os seguintes termos e condi\u00e7\u00f5es.',
      useTitle: 'Uso Aceit\u00e1vel',
      useText: 'O CalcFree fornece calculadoras online gratuitas para uso pessoal, educacional e profissional. Voc\u00ea pode usar nossas ferramentas para qualquer finalidade l\u00edcita.',
      accuracyTitle: 'Precis\u00e3o dos C\u00e1lculos',
      accuracyText: 'Embora nos esforcemos para garantir que todas as nossas calculadoras forneçam resultados precisos, o CalcFree \u00e9 fornecido apenas para fins informativos e educacionais. Os resultados n\u00e3o devem ser considerados como aconselhamento financeiro, m\u00e9dico ou jur\u00eddico profissional.',
      disclaimerTitle: 'Isen\u00e7\u00e3o de Responsabilidade',
      disclaimerText: 'O CalcFree \u00e9 fornecido "como est\u00e1" sem garantias de qualquer tipo, expressas ou impl\u00edcitas.',
      ipTitle: 'Propriedade Intelectual',
      ipText: 'Todo o conte\u00fado do CalcFree \u00e9 propriedade do CalcFree e est\u00e1 protegido por leis de direitos autorais.',
      limitationTitle: 'Limita\u00e7\u00e3o de Responsabilidade',
      limitationText: 'O CalcFree e seus operadores n\u00e3o ser\u00e3o respons\u00e1veis por quaisquer danos diretos, indiretos, incidentais ou consequentes decorrentes do uso de nossos servi\u00e7os.',
      changesTitle: 'Altera\u00e7\u00f5es nestes Termos',
      changesText: 'Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento.',
      contactTitle: 'Fale Conosco',
      contactText: 'Se voc\u00ea tiver d\u00favidas sobre estes Termos de Uso, entre em contato conosco:',
    },
  },
seoContent: {
    ...ptBrSeo1,
    ...ptBrSeo2,
    'inss': {
      heading: 'Entendendo o Desconto do INSS',
      paragraphs: [
        'O INSS (Instituto Nacional do Seguro Social) \u00e9 respons\u00e1vel pela previd\u00eancia social no Brasil. Todo trabalhador com carteira assinada tem contribui\u00e7\u00f5es descontadas mensalmente do sal\u00e1rio, seguindo al\u00edquotas progressivas que variam de 7,5% a 14%. Essas contribui\u00e7\u00f5es garantem direitos como aposentadoria, aux\u00edlio-doen\u00e7a, sal\u00e1rio-maternidade e pens\u00e3o por morte.',
        'Desde a reforma da previd\u00eancia de 2019, o c\u00e1lculo do INSS \u00e9 feito por faixas progressivas, similar ao imposto de renda. Isso significa que cada faixa salarial tem uma al\u00edquota diferente, e o desconto \u00e9 calculado proporcionalmente. Por exemplo, quem ganha R$ 3.000 n\u00e3o paga 12% sobre todo o sal\u00e1rio, mas sim 7,5% sobre a primeira faixa, 9% sobre a segunda, e assim por diante.',
        'As faixas de contribui\u00e7\u00e3o do INSS s\u00e3o atualizadas anualmente, geralmente em janeiro, acompanhando o reajuste do sal\u00e1rio m\u00ednimo e o teto do INSS. \u00c9 importante manter-se atualizado sobre esses valores para planejar suas finan\u00e7as corretamente. O teto de contribui\u00e7\u00e3o tamb\u00e9m limita o valor m\u00e1ximo de desconto, independentemente de quanto voc\u00ea ganhe acima desse teto.',
        'Al\u00e9m do desconto sobre o sal\u00e1rio, o INSS \u00e9 a porta de entrada para diversos benef\u00edcios previdenci\u00e1rios. O tempo de contribui\u00e7\u00e3o \u00e9 essencial para a aposentadoria, e manter suas contribui\u00e7\u00f5es em dia garante prote\u00e7\u00e3o em caso de doen\u00e7a, acidente ou maternidade. Trabalhadores aut\u00f4nomos e informais tamb\u00e9m podem contribuir voluntariamente.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Planejamento salarial: entenda quanto ser\u00e1 descontado do seu sal\u00e1rio bruto',
        'Negocia\u00e7\u00e3o de sal\u00e1rio: saiba o valor l\u00edquido antes de aceitar uma proposta',
        'Compara\u00e7\u00e3o de empregos: compare o sal\u00e1rio l\u00edquido entre diferentes propostas',
        'Planejamento de aposentadoria: estime suas contribui\u00e7\u00f5es acumuladas ao longo do tempo',
        'Confer\u00eancia do holerite: verifique se o desconto do INSS no seu contracheque est\u00e1 correto',
      ],
      tipsTitle: 'Dicas Importantes sobre o INSS',
      tips: [
        'O c\u00e1lculo \u00e9 progressivo: voc\u00ea n\u00e3o paga a al\u00edquota mais alta sobre todo o sal\u00e1rio, apenas sobre a faixa correspondente',
        'Existe um teto de contribui\u00e7\u00e3o: acima desse valor, o desconto n\u00e3o aumenta mais',
        'Trabalhadores aut\u00f4nomos pagam al\u00edquotas diferentes (5%, 11% ou 20%) dependendo do plano',
        'Mantenha seus dados no Meu INSS atualizados para facilitar a solicita\u00e7\u00e3o de benef\u00edcios',
        'O desconto do INSS \u00e9 dedut\u00edvel na base de c\u00e1lculo do Imposto de Renda',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Como funciona o c\u00e1lculo progressivo do INSS?', a: 'O c\u00e1lculo progressivo aplica al\u00edquotas diferentes para cada faixa salarial. A primeira faixa tem al\u00edquota de 7,5%, a segunda de 9%, a terceira de 12% e a quarta de 14%. Cada faixa s\u00f3 incide sobre a parcela do sal\u00e1rio dentro daquela faixa, n\u00e3o sobre o total.' },
        { q: 'Qual \u00e9 o teto do INSS?', a: 'O teto do INSS \u00e9 o valor m\u00e1ximo do sal\u00e1rio de contribui\u00e7\u00e3o. Quem ganha acima desse valor paga apenas at\u00e9 o teto. O valor \u00e9 atualizado anualmente pelo governo. Consulte nossa calculadora para ver o teto atual e calcular seu desconto.' },
        { q: 'Quais benef\u00edcios o INSS oferece?', a: 'O INSS oferece aposentadoria (por idade, tempo de contribui\u00e7\u00e3o, invalidez), aux\u00edlio-doen\u00e7a, aux\u00edlio-acidente, sal\u00e1rio-maternidade, pens\u00e3o por morte, aux\u00edlio-reclus\u00e3o e salário-fam\u00edlia. Cada benef\u00edcio tem requisitos espec\u00edficos de contribui\u00e7\u00e3o e car\u00eancia.' },
        { q: 'Aut\u00f4nomos precisam contribuir para o INSS?', a: 'Aut\u00f4nomos n\u00e3o s\u00e3o obrigados a contribuir, mas \u00e9 altamente recomendado para garantir acesso a benef\u00edcios previdenci\u00e1rios. Podem contribuir como contribuinte individual (20%) ou pelo plano simplificado (11% sobre o sal\u00e1rio m\u00ednimo). MEIs pagam 5% sobre o sal\u00e1rio m\u00ednimo.' },
      ],
    },
    'imposto-de-renda': {
      heading: 'Entendendo o Imposto de Renda',
      paragraphs: [
        'O Imposto de Renda Retido na Fonte (IRRF) \u00e9 um tributo federal cobrado sobre os rendimentos dos trabalhadores brasileiros. Assim como o INSS, ele \u00e9 calculado de forma progressiva, com al\u00edquotas que variam de 7,5% a 27,5%, dependendo da faixa de renda tribut\u00e1vel. Quem ganha abaixo da faixa de isen\u00e7\u00e3o n\u00e3o paga imposto.',
        'A base de c\u00e1lculo do IRRF \u00e9 o sal\u00e1rio bruto menos o desconto do INSS e outras dedu\u00e7\u00f5es permitidas, como dependentes (um valor fixo por dependente) e pens\u00e3o aliment\u00edcia judicial. Ap\u00f3s aplicar as dedu\u00e7\u00f5es, o valor restante \u00e9 tributado conforme a tabela progressiva, com cada faixa tendo sua al\u00edquota e parcela a deduzir.',
        // Added 2026-12: Lei 15.270/2025 (source: Receita Federal guidance, Dec/2025)
        'Desde janeiro de 2026, a Lei 15.270/2025 criou uma redução mensal do imposto: quem tem rendimentos tributáveis de até R$ 5.000 por mês fica, na prática, isento (redução de até R$ 312,89), e entre R$ 5.000,01 e R$ 7.350 a redução diminui gradualmente pela fórmula R$ 978,62 − 0,133145 × rendimento. Além disso, a fonte pagadora pode aplicar o desconto simplificado mensal de R$ 607,20 no lugar das deduções legais quando ele for mais vantajoso. Nossa calculadora já considera essas duas regras.',
        'A tabela do Imposto de Renda \u00e9 atualizada periodicamente pelo governo federal. \u00c9 fundamental acompanhar essas atualiza\u00e7\u00f5es, pois elas impactam diretamente o valor do desconto mensal e o resultado da declara\u00e7\u00e3o anual. A defasagem da tabela em rela\u00e7\u00e3o \u00e0 infla\u00e7\u00e3o tem sido tema recorrente de discuss\u00e3o pol\u00edtica.',
        'Al\u00e9m do imposto retido mensalmente na fonte, todo contribuinte que ultrapassar os limites de obrigatoriedade deve fazer a Declara\u00e7\u00e3o de Ajuste Anual do Imposto de Renda (DIRPF). Nessa declara\u00e7\u00e3o, \u00e9 poss\u00edvel incluir dedu\u00e7\u00f5es adicionais como gastos com sa\u00fade, educa\u00e7\u00e3o e previd\u00eancia privada, podendo resultar em restitui\u00e7\u00e3o.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Planejamento salarial: saiba quanto ser\u00e1 retido de IR do seu sal\u00e1rio mensal',
        'Compara\u00e7\u00e3o de propostas: avalie o impacto do IR em diferentes faixas salariais',
        'Inclus\u00e3o de dependentes: veja como dependentes reduzem seu imposto',
        'Simula\u00e7\u00e3o de aumento: calcule o impacto real de um aumento salarial ap\u00f3s descontos',
        'Confer\u00eancia do holerite: verifique se o desconto do IR est\u00e1 correto',
      ],
      tipsTitle: 'Dicas sobre Imposto de Renda',
      tips: [
        'O desconto do INSS \u00e9 deduzido antes de calcular o IR, reduzindo sua base tribut\u00e1vel',
        'Cada dependente cadastrado reduz a base de c\u00e1lculo em um valor fixo mensal',
        'Contribui\u00e7\u00f5es \u00e0 previd\u00eancia privada (PGBL) podem ser deduzidas at\u00e9 12% da renda bruta anual',
        'Guarde todos os comprovantes de gastos com sa\u00fade e educa\u00e7\u00e3o para a declara\u00e7\u00e3o anual',
        'Acompanhe as atualiza\u00e7\u00f5es da tabela do IR, pois os valores de isen\u00e7\u00e3o e al\u00edquotas podem mudar',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Como funciona a tabela progressiva do IR?', a: 'A tabela progressiva aplica al\u00edquotas crescentes conforme a faixa de renda tribut\u00e1vel. A primeira faixa \u00e9 isenta, e as demais t\u00eam al\u00edquotas de 7,5%, 15%, 22,5% e 27,5%. Cada faixa tem uma parcela a deduzir que simplifica o c\u00e1lculo, garantindo que voc\u00ea pague mais apenas sobre a parte que excede cada faixa.' },
        { q: 'Quem est\u00e1 isento do Imposto de Renda?', a: 'Est\u00e3o isentos os contribuintes cuja renda tribut\u00e1vel mensal fique abaixo da faixa de isen\u00e7\u00e3o da tabela. Desde 2026, com a redu\u00e7\u00e3o criada pela Lei 15.270/2025, quem recebe at\u00e9 R$ 5.000 por m\u00eas em rendimentos tribut\u00e1veis tamb\u00e9m n\u00e3o paga IR na fonte. Tamb\u00e9m s\u00e3o isentos portadores de doen\u00e7as graves (com laudo m\u00e9dico oficial) e aposentados com mais de 65 anos sobre uma parcela adicional de seus rendimentos.' },
        { q: 'O que \u00e9 a parcela a deduzir?', a: 'A parcela a deduzir \u00e9 um valor fixo subtra\u00eddo do imposto calculado em cada faixa. Ela existe para garantir a progressividade do sistema: sem ela, quem ganha R$ 1 acima de uma faixa pagaria al\u00edquota maior sobre toda a renda. A parcela a deduzir compensa essa diferen\u00e7a.' },
        { q: 'Como os dependentes reduzem o imposto?', a: 'Cada dependente cadastrado permite deduzir um valor fixo mensal da base de c\u00e1lculo do IR. Podem ser dependentes: c\u00f4njuge, filhos at\u00e9 21 anos (ou 24 se universit\u00e1rios), pais idosos sem renda, entre outros. A redu\u00e7\u00e3o \u00e9 aplic\u00e1vel tanto na fonte mensal quanto na declara\u00e7\u00e3o anual.' },
      ],
    },
    'rescisao': {
      heading: 'Entendendo a Rescis\u00e3o Trabalhista',
      paragraphs: [
        'A rescis\u00e3o trabalhista \u00e9 o encerramento formal do contrato de trabalho entre empregado e empregador. Dependendo do tipo de demiss\u00e3o (sem justa causa, com justa causa, pedido de demiss\u00e3o ou acordo m\u00fatuo), o trabalhador tem direito a diferentes verbas rescis\u00f3rias. Conhecer seus direitos \u00e9 fundamental para garantir que todos os valores sejam pagos corretamente.',
        'Na demiss\u00e3o sem justa causa, o trabalhador tem direito ao saldo de sal\u00e1rio, aviso pr\u00e9vio (trabalhado ou indenizado), f\u00e9rias vencidas e proporcionais com 1/3 constitucional, 13\u00ba sal\u00e1rio proporcional, multa de 40% sobre o saldo do FGTS e saque do FGTS. J\u00e1 no pedido de demiss\u00e3o, o trabalhador perde o direito \u00e0 multa do FGTS e ao saque.',
        'O aviso pr\u00e9vio \u00e9 proporcional ao tempo de servi\u00e7o. O m\u00ednimo \u00e9 de 30 dias, com acr\u00e9scimo de 3 dias por ano completo trabalhado na empresa, at\u00e9 o m\u00e1ximo de 90 dias. Se indenizado (n\u00e3o trabalhado), esse per\u00edodo \u00e9 pago em dinheiro e conta como tempo de servi\u00e7o para c\u00e1lculo das demais verbas.',
        'Desde a Reforma Trabalhista de 2017, existe a modalidade de demiss\u00e3o por acordo m\u00fatuo (art. 484-A da CLT). Nesse caso, o aviso pr\u00e9vio indenizado \u00e9 pago pela metade, a multa do FGTS \u00e9 de 20% (em vez de 40%), e o trabalhador pode sacar 80% do FGTS, mas n\u00e3o tem direito ao seguro-desemprego.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Demiss\u00e3o sem justa causa: calcule todas as verbas rescis\u00f3rias devidas pelo empregador',
        'Pedido de demiss\u00e3o: saiba quais valores voc\u00ea receber\u00e1 ao pedir para sair',
        'Acordo m\u00fatuo: simule os valores na nova modalidade de rescis\u00e3o por acordo',
        'Planejamento financeiro: estime o valor total que receber\u00e1 na rescis\u00e3o para se planejar',
        'Confer\u00eancia: verifique se os valores pagos pelo empregador est\u00e3o corretos',
      ],
      tipsTitle: 'Dicas sobre Rescis\u00e3o Trabalhista',
      tips: [
        'O empregador tem at\u00e9 10 dias corridos ap\u00f3s o t\u00e9rmino do contrato para pagar as verbas rescis\u00f3rias',
        'F\u00e9rias vencidas e n\u00e3o gozadas s\u00e3o pagas em dobro, acrescidas de 1/3 constitucional',
        'O aviso pr\u00e9vio proporcional s\u00f3 se aplica a favor do empregado, nunca do empregador',
        'Na justa causa, o trabalhador s\u00f3 recebe saldo de sal\u00e1rio e f\u00e9rias vencidas com 1/3',
        'Guarde todos os documentos: holerites, cart\u00e3o de ponto e contrato de trabalho',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Quais s\u00e3o os tipos de rescis\u00e3o trabalhista?', a: 'Os principais tipos s\u00e3o: demiss\u00e3o sem justa causa (pelo empregador), demiss\u00e3o por justa causa, pedido de demiss\u00e3o (pelo empregado) e demiss\u00e3o por acordo m\u00fatuo (consensual). Cada modalidade garante direitos diferentes ao trabalhador, especialmente quanto a FGTS, multa e seguro-desemprego.' },
        { q: 'O que \u00e9 o aviso pr\u00e9vio proporcional?', a: 'O aviso pr\u00e9vio proporcional garante 30 dias de aviso mais 3 dias por ano completo de trabalho na empresa, at\u00e9 o m\u00e1ximo de 90 dias. Esse direito \u00e9 exclusivo do empregado demitido sem justa causa. Pode ser trabalhado ou indenizado (pago em dinheiro).' },
        { q: 'Tenho direito ao FGTS na rescis\u00e3o?', a: 'Na demiss\u00e3o sem justa causa, voc\u00ea tem direito ao saque integral do FGTS mais multa de 40%. No acordo m\u00fatuo, saque de 80% com multa de 20%. No pedido de demiss\u00e3o, o FGTS fica depositado mas n\u00e3o pode ser sacado. Na justa causa, n\u00e3o h\u00e1 saque nem multa.' },
        { q: 'Como calcular o 13\u00ba proporcional na rescis\u00e3o?', a: 'O 13\u00ba proporcional \u00e9 calculado dividindo o sal\u00e1rio por 12 e multiplicando pelo n\u00famero de meses trabalhados no ano (contando meses com 15 dias ou mais). Por exemplo, se voc\u00ea trabalhou 8 meses e ganha R$ 3.000, o 13\u00ba proporcional ser\u00e1 R$ 2.000 (3.000 / 12 x 8).' },
      ],
    },
    'fgts': {
      heading: 'Entendendo o FGTS',
      paragraphs: [
        'O Fundo de Garantia do Tempo de Servi\u00e7o (FGTS) \u00e9 um direito de todo trabalhador brasileiro com carteira assinada. O empregador deposita mensalmente 8% do sal\u00e1rio bruto do empregado em uma conta vinculada na Caixa Econ\u00f4mica Federal. Esse fundo funciona como uma poupan\u00e7a for\u00e7ada, protegendo o trabalhador em caso de demiss\u00e3o sem justa causa.',
        'O saldo do FGTS \u00e9 remunerado com Taxa Referencial (TR) mais 3% ao ano, uma rentabilidade que historicamente fica abaixo da infla\u00e7\u00e3o. Por isso, muitos trabalhadores preferem sacar o FGTS quando poss\u00edvel e aplicar em investimentos mais rent\u00e1veis. Ap\u00f3s a Lei 13.932/2019, contas com saldo menor passaram a render mais.',
        'Al\u00e9m da demiss\u00e3o sem justa causa, existem outras hip\u00f3teses de saque do FGTS: aposentadoria, compra da casa pr\u00f3pria, doen\u00e7as graves, idade igual ou superior a 70 anos, desastres naturais e a modalidade de saque-anivers\u00e1rio (que permite saques anuais de parte do saldo no m\u00eas do anivers\u00e1rio).',
        'O FGTS tamb\u00e9m pode ser utilizado para amortizar ou quitar o saldo devedor de financiamentos habitacionais pelo SFH (Sistema Financeiro de Habita\u00e7\u00e3o). Essa \u00e9 uma das formas mais vantajosas de usar o FGTS, pois permite reduzir a d\u00edvida imobili\u00e1ria e os juros pagos ao longo do financiamento.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Estimativa de saldo: calcule quanto voc\u00ea acumulou de FGTS ao longo do tempo',
        'Planejamento da casa pr\u00f3pria: estime o valor dispon\u00edvel para entrada ou amortiza\u00e7\u00e3o',
        'Compara\u00e7\u00e3o salarial: veja o impacto do FGTS no custo total de um funcion\u00e1rio',
        'Demiss\u00e3o: calcule o valor do FGTS que poder\u00e1 sacar em caso de demiss\u00e3o sem justa causa',
        'Saque-anivers\u00e1rio: estime o valor que poder\u00e1 sacar anualmente nessa modalidade',
      ],
      tipsTitle: 'Dicas sobre o FGTS',
      tips: [
        'Confira regularmente seu extrato do FGTS pelo aplicativo da Caixa ou pelo site',
        'O empregador que n\u00e3o depositar o FGTS est\u00e1 cometendo irregularidade; denuncie ao Minist\u00e9rio do Trabalho',
        'O FGTS pode ser usado para compra de im\u00f3vel residencial, amortiza\u00e7\u00e3o de financiamento ou pagamento de presta\u00e7\u00f5es',
        'No saque-anivers\u00e1rio, voc\u00ea perde o direito ao saque integral em caso de demiss\u00e3o sem justa causa',
        'A multa de 40% do FGTS \u00e9 calculada sobre o total depositado durante o contrato de trabalho, incluindo rendimentos',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Quanto o empregador deposita de FGTS?', a: 'O empregador deposita mensalmente 8% do sal\u00e1rio bruto do empregado na conta do FGTS. Para aprendizes, a al\u00edquota \u00e9 de 2%. O dep\u00f3sito \u00e9 feito at\u00e9 o dia 7 de cada m\u00eas, referente ao m\u00eas anterior. N\u00e3o h\u00e1 desconto no sal\u00e1rio do trabalhador.' },
        { q: 'Quando posso sacar o FGTS?', a: 'As principais hip\u00f3teses de saque s\u00e3o: demiss\u00e3o sem justa causa, aposentadoria, compra de im\u00f3vel, doen\u00e7a grave, idade igual ou superior a 70 anos, conta inativa por 3 anos, desastre natural e saque-anivers\u00e1rio. Cada modalidade tem regras espec\u00edficas.' },
        { q: 'O que \u00e9 o saque-anivers\u00e1rio?', a: 'O saque-anivers\u00e1rio \u00e9 uma modalidade que permite sacar parte do saldo do FGTS todo ano, no m\u00eas do anivers\u00e1rio. O percentual varia conforme o saldo: de 50% (saldos at\u00e9 R$ 500) a 5% + parcela fixa (saldos maiores). Ao optar, voc\u00ea perde o direito ao saque integral em caso de demiss\u00e3o.' },
        { q: 'Como o FGTS rende?', a: 'O FGTS \u00e9 remunerado pela Taxa Referencial (TR) mais 3% ao ano, distribu\u00eddos mensalmente. Historicamente, essa rentabilidade fica abaixo da infla\u00e7\u00e3o, o que significa perda real de poder de compra. Por isso, \u00e9 recomendado sacar e investir em aplica\u00e7\u00f5es mais rent\u00e1veis quando poss\u00edvel.' },
      ],
    },
    'juros-compostos': {
      heading: 'Entendendo os Juros Compostos no Brasil',
      paragraphs: [
        'Os juros compostos s\u00e3o o principal mecanismo de crescimento de investimentos no mercado financeiro brasileiro. Diferente dos juros simples, onde a remunera\u00e7\u00e3o incide apenas sobre o valor inicial, nos juros compostos os rendimentos s\u00e3o calculados sobre o capital mais os juros j\u00e1 acumulados. Esse efeito de "juros sobre juros" faz seu dinheiro crescer exponencialmente ao longo do tempo.',
        'No contexto brasileiro, os principais indicadores de refer\u00eancia para investimentos s\u00e3o a taxa Selic (definida pelo Banco Central), o CDI (Certificado de Dep\u00f3sito Interbancario, que acompanha de perto a Selic) e a poupan\u00e7a. Investimentos em renda fixa como CDB, LCI, LCA e Tesouro Direto geralmente rendem um percentual do CDI, enquanto a poupan\u00e7a tem regra pr\u00f3pria de remunera\u00e7\u00e3o.',
        'A f\u00f3rmula dos juros compostos \u00e9: M = C(1 + i)^n + PMT[((1 + i)^n - 1) / i], onde C \u00e9 o capital inicial, i \u00e9 a taxa de juros por per\u00edodo, n \u00e9 o n\u00famero de per\u00edodos e PMT \u00e9 o aporte peri\u00f3dico. Para investimentos brasileiros, \u00e9 comum usar taxa mensal, j\u00e1 que a maioria dos investimentos de renda fixa tem rentabilidade mensal.',
        'O poder dos juros compostos \u00e9 frequentemente subestimado. Um investimento de R$ 500 por m\u00eas a uma taxa de 1% ao m\u00eas (aproximadamente CDI) resulta em mais de R$ 230.000 ap\u00f3s 20 anos, sendo que mais de R$ 110.000 s\u00e3o apenas de juros. Come\u00e7ar cedo e manter a disciplina de aportes regulares \u00e9 a chave para o sucesso financeiro.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Simula\u00e7\u00e3o de investimentos: projete o crescimento de aplica\u00e7\u00f5es em CDB, Tesouro Direto ou fundos',
        'Planejamento de aposentadoria: calcule quanto precisa investir mensalmente para atingir seu objetivo',
        'Compara\u00e7\u00e3o de investimentos: compare rendimentos de poupan\u00e7a, CDB, LCI e Tesouro Direto',
        'Metas financeiras: estime quanto tempo levar\u00e1 para alcan\u00e7ar objetivos como compra de im\u00f3vel ou carro',
        'Educa\u00e7\u00e3o financeira: entenda o impacto do tempo e da taxa de juros no crescimento do patrimônio',
      ],
      tipsTitle: 'Dicas para Investir com Juros Compostos',
      tips: [
        'Comece o mais cedo poss\u00edvel: o tempo \u00e9 o maior aliado dos juros compostos',
        'Fa\u00e7a aportes regulares: a consist\u00eancia \u00e9 mais importante que o valor individual de cada aporte',
        'Reinvista os rendimentos: n\u00e3o saque os juros; deixe-os trabalhar para voc\u00ea',
        'Compare taxas l\u00edquidas: considere IR, IOF e taxa de administra\u00e7\u00e3o ao comparar investimentos',
        'Diversifique: n\u00e3o coloque todo seu dinheiro em um \u00fanico investimento; distribua entre renda fixa e vari\u00e1vel',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Qual a diferen\u00e7a entre juros simples e compostos?', a: 'Nos juros simples, a remunera\u00e7\u00e3o \u00e9 sempre calculada sobre o valor inicial. Nos juros compostos, os rendimentos s\u00e3o calculados sobre o capital mais os juros acumulados. Com o tempo, a diferen\u00e7a \u00e9 enorme: R$ 10.000 a 10% ao ano rendem R$ 1.000/ano em juros simples, mas em juros compostos o montante dobra em cerca de 7 anos.' },
        { q: 'O que \u00e9 CDI e como ele afeta meus investimentos?', a: 'O CDI (Certificado de Dep\u00f3sito Interbanc\u00e1rio) \u00e9 a taxa de refer\u00eancia para a maioria dos investimentos de renda fixa no Brasil. Ele acompanha de perto a taxa Selic. Quando um CDB rende \u00ab100% do CDI\u00bb, significa que sua rentabilidade acompanha essa taxa. Quanto maior o percentual do CDI, melhor o investimento.' },
        { q: 'A poupan\u00e7a rende juros compostos?', a: 'Sim, a poupan\u00e7a rende juros compostos, por\u00e9m com uma taxa geralmente menor que outros investimentos. Quando a Selic est\u00e1 acima de 8,5%, a poupan\u00e7a rende 0,5% ao m\u00eas + TR. Abaixo de 8,5%, rende 70% da Selic + TR. CDBs e Tesouro Direto geralmente oferecem rendimentos superiores.' },
        { q: 'Como o Imposto de Renda afeta os juros compostos?', a: 'O IR sobre investimentos de renda fixa segue tabela regressiva: 22,5% (at\u00e9 180 dias), 20% (181-360 dias), 17,5% (361-720 dias) e 15% (acima de 720 dias). LCI, LCA e poupan\u00e7a s\u00e3o isentos de IR para pessoa f\u00edsica. Sempre compare a rentabilidade l\u00edquida (ap\u00f3s IR) dos investimentos.' },
      ],
    },
    'financiamento': {
      heading: 'Entendendo o Financiamento Imobili\u00e1rio no Brasil',
      paragraphs: [
        'O financiamento imobili\u00e1rio \u00e9 a forma mais comum de aquisi\u00e7\u00e3o da casa pr\u00f3pria no Brasil. Os principais sistemas de amortiza\u00e7\u00e3o s\u00e3o a Tabela SAC (Sistema de Amortiza\u00e7\u00e3o Constante) e a Tabela Price (presta\u00e7\u00f5es fixas). Na SAC, as presta\u00e7\u00f5es come\u00e7am mais altas e diminuem ao longo do tempo. Na Price, as presta\u00e7\u00f5es s\u00e3o fixas durante todo o financiamento.',
        'A Tabela SAC \u00e9 geralmente mais vantajosa no longo prazo, pois o total de juros pagos \u00e9 menor. Isso acontece porque a amortiza\u00e7\u00e3o do capital \u00e9 constante e os juros s\u00e3o calculados sobre o saldo devedor, que diminui mais rapidamente. J\u00e1 na Tabela Price, como as parcelas iniciais t\u00eam propor\u00e7\u00e3o maior de juros, o saldo devedor diminui mais lentamente.',
        'No Brasil, os financiamentos imobili\u00e1rios s\u00e3o oferecidos por bancos p\u00fablicos e privados, com taxas que variam conforme o programa (como o Minha Casa Minha Vida/Casa Verde e Amarela), o valor do im\u00f3vel e o perfil do comprador. O FGTS pode ser utilizado como parte da entrada ou para amortizar o saldo devedor, reduzindo significativamente o custo total.',
        'A entrada m\u00ednima exigida pelos bancos geralmente \u00e9 de 20% do valor do im\u00f3vel para im\u00f3veis usados e pode ser menor para novos, dependendo do programa. Al\u00e9m da entrada, \u00e9 preciso considerar custos adicionais como ITBI (Imposto de Transmiss\u00e3o de Bens Im\u00f3veis), registro em cart\u00f3rio, avalia\u00e7\u00e3o do im\u00f3vel e seguro habitacional obrigat\u00f3rio.',
      ],
      useCasesTitle: 'Quando Usar Este Simulador',
      useCases: [
        'Compra da casa pr\u00f3pria: simule as parcelas antes de fechar neg\u00f3cio',
        'Compara\u00e7\u00e3o SAC vs. Price: veja qual sistema de amortiza\u00e7\u00e3o \u00e9 mais vantajoso para voc\u00ea',
        'Planejamento da entrada: calcule quanto precisa economizar para a entrada',
        'Uso do FGTS: estime o impacto de usar o FGTS na entrada ou amortiza\u00e7\u00e3o',
        'Portabilidade: compare as condi\u00e7\u00f5es do seu financiamento atual com ofertas de outros bancos',
      ],
      tipsTitle: 'Dicas para seu Financiamento',
      tips: [
        'Prefira a Tabela SAC: embora as parcelas iniciais sejam maiores, o total de juros pagos \u00e9 significativamente menor',
        'D\u00ea a maior entrada poss\u00edvel: quanto menor o valor financiado, menos juros voc\u00ea pagar\u00e1',
        'Use o FGTS para amortizar o saldo devedor: isso reduz o prazo ou o valor das parcelas',
        'Compare taxas de pelo menos tr\u00eas bancos diferentes antes de fechar o financiamento',
        'A parcela n\u00e3o deve comprometer mais de 30% da renda familiar bruta (regra dos bancos)',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Qual a diferen\u00e7a entre SAC e Price?', a: 'Na Tabela SAC, a amortiza\u00e7\u00e3o \u00e9 constante e as parcelas diminuem ao longo do tempo. Na Tabela Price, as parcelas s\u00e3o fixas durante todo o financiamento. A SAC geralmente resulta em juros totais menores, pois o saldo devedor \u00e9 reduzido mais rapidamente.' },
        { q: 'Quanto de entrada preciso para financiar um im\u00f3vel?', a: 'Os bancos geralmente financiam at\u00e9 80% do valor do im\u00f3vel, exigindo 20% de entrada. Programas habitacionais podem ter condi\u00e7\u00f5es especiais. Al\u00e9m da entrada, reserve de 3 a 5% para custos com documenta\u00e7\u00e3o, ITBI, registro e avalia\u00e7\u00e3o.' },
        { q: 'Posso usar o FGTS no financiamento?', a: 'Sim. O FGTS pode ser usado como entrada, para amortizar o saldo devedor ou para pagar at\u00e9 80% das parcelas por 12 meses consecutivos. As principais condi\u00e7\u00f5es s\u00e3o: ter 3 anos de trabalho sob regime do FGTS, n\u00e3o ter outro financiamento ativo no SFH e o im\u00f3vel ser residencial urbano.' },
        { q: 'Vale a pena fazer amortiza\u00e7\u00e3o extraordin\u00e1ria?', a: 'Sim, amortiza\u00e7\u00f5es extraordin\u00e1rias podem economizar milhares de reais em juros. Voc\u00ea pode reduzir o prazo (mantendo a parcela) ou reduzir a parcela (mantendo o prazo). Reduzir o prazo geralmente gera maior economia. Use o FGTS ou recursos pr\u00f3prios para amortizar sempre que poss\u00edvel.' },
      ],
    },
    'compound-interest': {
      heading: 'Calculadora de Juros Compostos Internacional',
      paragraphs: [
        'Esta calculadora de juros compostos \u00e9 ideal para simular investimentos em moedas estrangeiras ou entender o conceito de juros compostos de forma gen\u00e9rica. Os juros compostos s\u00e3o o mecanismo fundamental que faz seu dinheiro crescer exponencialmente ao longo do tempo, sendo a base de pr\u00e1ticamente todos os investimentos financeiros.',
        'A f\u00f3rmula utilizada \u00e9: VF = P(1 + r/n)^(nt) + PMT[((1 + r/n)^(nt) - 1) / (r/n)], onde P \u00e9 o capital inicial, r \u00e9 a taxa anual, n \u00e9 o n\u00famero de capitaliza\u00e7\u00f5es por ano, t \u00e9 o n\u00famero de anos e PMT \u00e9 o aporte peri\u00f3dico. O calculador usa capitaliza\u00e7\u00e3o mensal para proje\u00e7\u00f5es mais realistas.',
        'O fator mais importante nos juros compostos \u00e9 o tempo. Come\u00e7ar 10 anos antes pode significar o dobro do patrim\u00f4nio na aposentadoria, mesmo com aportes menores. Por isso, especialistas em finan\u00e7as pessoais sempre recomendam come\u00e7ar a investir o mais cedo poss\u00edvel, mesmo que com valores pequenos.',
        'Para investidores brasileiros interessados em investimentos internacionais, \u00e9 importante considerar tamb\u00e9m a varia\u00e7\u00e3o cambial. Um investimento em d\u00f3lar com rendimento de 5% ao ano pode render mais ou menos em reais, dependendo da valoriza\u00e7\u00e3o ou desvaloriza\u00e7\u00e3o do real frente ao d\u00f3lar.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Investimentos internacionais: simule rendimentos em moedas estrangeiras',
        'Compara\u00e7\u00e3o global: compare taxas de juros de diferentes pa\u00edses',
        'Educa\u00e7\u00e3o financeira: entenda o conceito de juros compostos de forma visual',
        'Planejamento de longo prazo: projete o crescimento do seu patrim\u00f4nio',
        'Aposentadoria: calcule quanto investir mensalmente para atingir sua meta',
      ],
      tipsTitle: 'Dicas de Investimento',
      tips: [
        'Comece cedo: o tempo \u00e9 o ingrediente mais poderoso dos juros compostos',
        'Seja consistente: aportes regulares, mesmo pequenos, fazem grande diferen\u00e7a no longo prazo',
        'Reinvista os rendimentos: n\u00e3o resgate os juros; deixe-os compor seu patrim\u00f4nio',
        'Minimize custos: taxas de administra\u00e7\u00e3o e impostos reduzem o efeito dos juros compostos',
        'Diversifique: distribua seus investimentos entre diferentes classes de ativos',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'O que s\u00e3o juros compostos?', a: 'Juros compostos s\u00e3o juros calculados sobre o capital inicial mais os juros acumulados de per\u00edodos anteriores. Diferente dos juros simples (que incidem apenas sobre o valor original), os juros compostos geram o efeito de "juros sobre juros", fazendo seu dinheiro crescer exponencialmente.' },
        { q: 'Qual a diferen\u00e7a entre juros simples e compostos?', a: 'Nos juros simples, R$ 10.000 a 10% ao ano rendem R$ 1.000 por ano, sempre. Nos juros compostos, no segundo ano os juros s\u00e3o calculados sobre R$ 11.000, rendendo R$ 1.100. A diferen\u00e7a cresce exponencialmente com o tempo.' },
        { q: 'O que \u00e9 a Regra dos 72?', a: 'A Regra dos 72 \u00e9 um atalho para estimar quanto tempo leva para dobrar seu dinheiro. Divida 72 pela taxa de juros anual. Por exemplo, a 8% ao ano, seu dinheiro dobra em aproximadamente 9 anos (72 / 8 = 9).' },
        { q: 'Com que frequ\u00eancia os juros compostos s\u00e3o calculados?', a: 'Podem ser calculados diariamente, mensalmente, trimestralmente ou anualmente. Quanto mais frequente a capitaliza\u00e7\u00e3o, mais r\u00e1pido o crescimento. Este calculador usa capitaliza\u00e7\u00e3o mensal, que \u00e9 a frequ\u00eancia mais comum no mercado financeiro.' },
      ],
    },
    'loan': {
      heading: 'Entendendo Empr\u00e9stimos e Amortiza\u00e7\u00e3o',
      paragraphs: [
        'Uma calculadora de empr\u00e9stimos \u00e9 uma ferramenta essencial para quem est\u00e1 considerando tomar cr\u00e9dito, seja para comprar um im\u00f3vel, um carro, cobrir despesas pessoais ou necessidades empresariais. Entender suas obriga\u00e7\u00f5es de pagamento mensal antes de assumir uma d\u00edvida ajuda a tomar decis\u00f5es financeiras mais informadas.',
        'A f\u00f3rmula de amortiza\u00e7\u00e3o divide cada parcela mensal em duas partes: amortiza\u00e7\u00e3o (o valor que reduz seu saldo devedor) e juros (o custo do empr\u00e9stimo). Nos primeiros anos, uma parcela maior de cada pagamento vai para juros. Com o tempo, mais de cada parcela vai para reduzir o saldo devedor.',
        'As taxas de juros t\u00eam um efeito dram\u00e1tico no custo total de um empr\u00e9stimo. No Brasil, as taxas de juros costumam ser significativamente mais altas do que em pa\u00edses desenvolvidos, tornando ainda mais importante comparar ofertas e negociar condi\u00e7\u00f5es. A diferen\u00e7a de poucos pontos percentuais pode representar milhares de reais.',
        'Ao comparar op\u00e7\u00f5es de empr\u00e9stimo, sempre olhe al\u00e9m da parcela mensal. Um prazo mais longo significa parcelas menores, mas um custo total de juros significativamente maior. Use esta calculadora para comparar diferentes cen\u00e1rios e encontrar a melhor op\u00e7\u00e3o para sua situa\u00e7\u00e3o.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Financiamento de ve\u00edculo: estime as parcelas antes de comprar um carro',
        'Empr\u00e9stimo pessoal: compare ofertas de diferentes bancos e fintechs',
        'Cr\u00e9dito consignado: calcule o valor das parcelas que ser\u00e3o descontadas do sal\u00e1rio',
        'Renegocia\u00e7\u00e3o de d\u00edvidas: compare suas condi\u00e7\u00f5es atuais com novas ofertas',
        'Planejamento financeiro: entenda o impacto de um empr\u00e9stimo no seu or\u00e7amento',
      ],
      tipsTitle: 'Dicas para Gerenciar Empr\u00e9stimos',
      tips: [
        'Compare o Custo Efetivo Total (CET), n\u00e3o apenas a taxa de juros: o CET inclui todos os encargos',
        'Fa\u00e7a amortiza\u00e7\u00f5es antecipadas quando poss\u00edvel para reduzir o custo total',
        'Prefira prazos mais curtos: voc\u00ea pagar\u00e1 mais por m\u00eas, mas muito menos no total',
        'Cuidado com empr\u00e9stimos com juros pr\u00e9-fixados muito altos; compare com p\u00f3s-fixados',
        'Nunca comprometa mais de 30% da sua renda mensal com parcelas de empr\u00e9stimos',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Como \u00e9 calculada a parcela mensal?', a: 'A parcela mensal \u00e9 calculada pela f\u00f3rmula de amortiza\u00e7\u00e3o: M = P[r(1+r)^n] / [(1+r)^n - 1], onde P \u00e9 o valor do empr\u00e9stimo, r \u00e9 a taxa mensal (taxa anual / 12) e n \u00e9 o n\u00famero total de parcelas. Esta f\u00f3rmula garante parcelas iguais que cobrem juros e amortiza\u00e7\u00e3o.' },
        { q: 'O que \u00e9 CET?', a: 'O Custo Efetivo Total (CET) \u00e9 a taxa que representa o custo real do empr\u00e9stimo, incluindo juros, taxas, seguros e todos os encargos. \u00c9 obrigat\u00f3rio por lei que os bancos informem o CET. Sempre compare o CET entre diferentes ofertas, n\u00e3o apenas a taxa de juros nominal.' },
        { q: 'Qual \u00e9 a diferen\u00e7a entre juros pr\u00e9 e p\u00f3s-fixados?', a: 'Nos juros pr\u00e9-fixados, a taxa \u00e9 definida no momento da contrata\u00e7\u00e3o e n\u00e3o muda. Nos p\u00f3s-fixados, a taxa \u00e9 atrelada a um indicador (como CDI ou IPCA) e pode variar. Pr\u00e9-fixados oferecem previsibilidade; p\u00f3s-fixados podem ser mais baratos em cen\u00e1rios de queda de juros.' },
        { q: 'Vale a pena antecipar parcelas?', a: 'Geralmente sim, especialmente se os juros s\u00e3o altos. Ao antecipar parcelas, voc\u00ea reduz o saldo devedor e, consequentemente, os juros futuros. Alguns bancos oferecem desconto nos juros para antecipa\u00e7\u00e3o. Verifique se h\u00e1 taxas de pagamento antecipado no seu contrato.' },
      ],
    },
    'percentage': {
      heading: 'Entendendo os Porcentagens',
      paragraphs: [
        'As porcentagens est\u00e3o entre os conceitos matem\u00e1ticos mais utilizados no dia a dia. Desde calcular descontos em compras e impostos at\u00e9 entender estat\u00edsticas, rendimentos de investimentos e notas escolares, as porcentagens fornecem uma forma padronizada de expressar propor\u00e7\u00f5es e mudan\u00e7as. A palavra "porcentagem" vem do latim "per centum", que significa "por cem".',
        'Esta calculadora de porcentagem oferece tr\u00eas modos essenciais: encontrar a porcentagem de um n\u00famero (por exemplo, "Quanto \u00e9 25% de 200?"), determinar que porcentagem um n\u00famero \u00e9 de outro (por exemplo, "50 \u00e9 quantos por cento de 200?") e calcular a varia\u00e7\u00e3o percentual entre dois valores (por exemplo, "Qual a varia\u00e7\u00e3o de 80 para 100?").',
        'Entender a varia\u00e7\u00e3o percentual \u00e9 especialmente importante em finan\u00e7as e neg\u00f3cios. Ao analisar rendimentos de investimentos, crescimento de vendas, mudan\u00e7as de pre\u00e7os ou indicadores econ\u00f4micos como IPCA e IGPM, a varia\u00e7\u00e3o percentual fornece uma forma normalizada de comparar valores independentemente do tamanho absoluto.',
        'As porcentagens tamb\u00e9m desempenham um papel crucial na interpreta\u00e7\u00e3o de dados e alfabetiza\u00e7\u00e3o midi\u00e1tica. Os meios de comunica\u00e7\u00e3o citam frequentemente porcentagens ao falar de tend\u00eancias econ\u00f4micas, resultados de pesquisas e descobertas cient\u00edficas. Estar confort\u00e1vel com c\u00e1lculos de porcentagem ajuda a avaliar afirma\u00e7\u00f5es criticamente.',
      ],
      useCasesTitle: 'Casos de Uso Comuns',
      useCases: [
        'Compras: calcule pre\u00e7os com desconto e quanto voc\u00ea economiza em promo\u00e7\u00f5es',
        'Gorjetas: calcule rapidamente gorjetas em restaurantes com diferentes percentuais',
        'Finan\u00e7as: determine rendimentos de investimentos, taxas de juros e distribui\u00e7\u00e3o de carteira',
        'Escola e trabalho: calcule notas, m\u00e9tricas de desempenho e estat\u00edsticas',
        'Culin\u00e1ria: ajuste receitas aumentando ou diminuindo as quantidades em uma porcentagem',
      ],
      tipsTitle: 'Dicas R\u00e1pidas de Porcentagem',
      tips: [
        'Para encontrar 10% de qualquer n\u00famero, basta mover a v\u00edrgula uma casa para a esquerda',
        'Para encontrar 5%, calcule 10% e divida por 2',
        'Para encontrar 1%, mova a v\u00edrgula duas casas para a esquerda',
        'Para varia\u00e7\u00e3o percentual: (Novo - Antigo) / |Antigo| x 100',
        'Um aumento de 50% seguido de uma diminui\u00e7\u00e3o de 50% N\u00c3O volta ao valor original; resulta em 75% do original',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Como calcular a porcentagem de um n\u00famero?', a: 'Multiplique o n\u00famero pela porcentagem e divida por 100. Por exemplo, 25% de 200 \u00e9 (25 x 200) / 100 = 50. Voc\u00ea tamb\u00e9m pode converter a porcentagem em decimal (25% = 0,25) e multiplicar: 0,25 x 200 = 50.' },
        { q: 'Como descobrir que porcentagem um n\u00famero \u00e9 de outro?', a: 'Divida a parte pelo total e multiplique por 100. Por exemplo, para saber quantos por cento 50 \u00e9 de 200: (50 / 200) x 100 = 25%. Isso significa que 50 \u00e9 25% de 200.' },
        { q: 'Como calcular a varia\u00e7\u00e3o percentual?', a: 'Subtraia o valor antigo do novo, divida pelo valor absoluto do antigo e multiplique por 100. Por exemplo, de 80 para 100: (100 - 80) / 80 x 100 = 25% de aumento. Um resultado negativo indica diminui\u00e7\u00e3o.' },
        { q: 'Qual a diferen\u00e7a entre pontos percentuais e porcentagem?', a: 'Um ponto percentual \u00e9 uma diferen\u00e7a absoluta entre duas porcentagens. Se uma taxa de juros vai de 5% para 7%, isso \u00e9 um aumento de 2 pontos percentuais, mas um aumento relativo de 40%. Essa distin\u00e7\u00e3o \u00e9 importante em finan\u00e7as e estat\u00edstica.' },
      ],
    },
    'salary': {
      heading: 'Entendendo as Convers\u00f5es Salariais',
      paragraphs: [
        'Seja avaliando uma oferta de emprego, negociando um aumento ou comparando vagas com diferentes estruturas de pagamento, poder converter entre frequ\u00eancias salariais \u00e9 essencial. Esta calculadora converte instantaneamente entre sal\u00e1rio por hora, di\u00e1rio, semanal, quinzenal, mensal e anual.',
        'A convers\u00e3o entre per\u00edodos de pagamento depende de premissas-chave: o n\u00famero de horas trabalhadas por semana e o n\u00famero de semanas trabalhadas por ano. No Brasil, a jornada padr\u00e3o \u00e9 de 44 horas semanais (8 horas di\u00e1rias de segunda a sexta e 4 horas no s\u00e1bado), embora muitas empresas adotem 40 horas.',
        'Conhecer sua taxa hor\u00e1ria \u00e9 especialmente valioso ao avaliar o verdadeiro custo do seu tempo. Se voc\u00ea ganha R$ 5.000 por m\u00eas e trabalha 44 horas por semana, sua taxa hor\u00e1ria \u00e9 de aproximadamente R$ 26,14. Essa perspectiva ajuda a tomar melhores decis\u00f5es sobre horas extras e oportunidades freelance.',
        'Ao comparar ofertas de emprego, \u00e9 importante olhar al\u00e9m do n\u00famero do sal\u00e1rio. Dois empregos podem oferecer sal\u00e1rios anuais similares, mas diferir significativamente em horas, benef\u00edcios (vale-refei\u00e7\u00e3o, plano de sa\u00fade, PLR), custos de deslocamento e qualidade de vida.',
      ],
      useCasesTitle: 'Casos de Uso Comuns',
      useCases: [
        'Compara\u00e7\u00e3o de ofertas: converta diferentes estruturas salariais para uma frequ\u00eancia comum',
        'Trabalho aut\u00f4nomo: determine sua taxa hor\u00e1ria com base na renda anual desejada',
        'Or\u00e7amento: entenda sua renda mensal para planejar gastos',
        'Horas extras: conhe\u00e7a sua taxa hor\u00e1ria para verificar o pagamento de horas extras (50% a mais)',
        'Trabalho parcial: compare sal\u00e1rios hor\u00e1rios de meio per\u00edodo com equivalentes de per\u00edodo integral',
      ],
      tipsTitle: 'Dicas para Negocia\u00e7\u00e3o Salarial',
      tips: [
        'Sempre saiba sua taxa hor\u00e1ria, mesmo sendo CLT, para entender seus ganhos reais por hora de trabalho',
        'Ao comparar ofertas, converta tudo para sal\u00e1rio anual para compara\u00e7\u00e3o direta',
        'No Brasil, considere os encargos: 13\u00ba sal\u00e1rio, f\u00e9rias + 1/3 e FGTS aumentam a remunera\u00e7\u00e3o total em cerca de 30%',
        'Inclua o valor dos benef\u00edcios (VR, VA, plano de sa\u00fade, PLR) na compara\u00e7\u00e3o total',
        'Lembre-se que horas extras s\u00e3o pagas com adicional de no m\u00ednimo 50% (dias \u00fateis) ou 100% (domingos/feriados)',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'Como converter sal\u00e1rio mensal para hor\u00e1rio?', a: 'Divida seu sal\u00e1rio mensal pelas horas trabalhadas no m\u00eas. Para uma jornada de 44 horas semanais, s\u00e3o aproximadamente 220 horas mensais. Para 40 horas semanais, s\u00e3o 200 horas. Exemplo: R$ 5.000 / 220 = R$ 22,73 por hora.' },
        { q: 'Como converter sal\u00e1rio hor\u00e1rio para mensal?', a: 'Multiplique sua taxa hor\u00e1ria pelas horas trabalhadas no m\u00eas. Para 44 horas semanais: hor\u00e1rio x 220. Para 40 horas: hor\u00e1rio x 200. Exemplo: R$ 25/hora x 220 horas = R$ 5.500 por m\u00eas.' },
        { q: 'Quantas horas de trabalho h\u00e1 em um ano no Brasil?', a: 'Para a jornada de 44 horas semanais, s\u00e3o 2.640 horas anuais (220 horas x 12 meses). Para 40 horas semanais, s\u00e3o 2.400 horas (200 x 12). Descontando f\u00e9rias e feriados, o n\u00famero efetivo \u00e9 menor.' },
        { q: 'O que \u00e9 sal\u00e1rio l\u00edquido?', a: 'Sal\u00e1rio l\u00edquido \u00e9 o valor que voc\u00ea efetivamente recebe ap\u00f3s os descontos obrigat\u00f3rios (INSS, Imposto de Renda) e eventuais descontos (vale-transporte, plano de sa\u00fade). Para converter sal\u00e1rio bruto em l\u00edquido, use nossas calculadoras de INSS e Imposto de Renda.' },
      ],
    },
    'bmi': {
      heading: 'Entendendo o \u00cdndice de Massa Corporal (IMC)',
      paragraphs: [
        'O \u00cdndice de Massa Corporal (IMC) \u00e9 uma ferramenta de triagem simples que estima a gordura corporal com base no peso e na altura de uma pessoa. Foi desenvolvido pelo matem\u00e1tico belga Adolphe Quetelet na d\u00e9cada de 1830 e continua sendo um dos m\u00e9todos mais utilizados para categorizar o status de peso em adultos. A f\u00f3rmula divide o peso em quilogramas pela altura em metros ao quadrado (kg/m\u00b2).',
        'O IMC \u00e9 utilizado por profissionais de sa\u00fade em todo o mundo como ferramenta r\u00e1pida de triagem para identificar poss\u00edveis problemas de peso em adultos. A Organiza\u00e7\u00e3o Mundial da Sa\u00fade (OMS) define quatro categorias principais: abaixo do peso (IMC abaixo de 18,5), peso normal (18,5 a 24,9), sobrepeso (25 a 29,9) e obesidade (30 ou mais).',
        'Embora o IMC seja um ponto de partida \u00fatil, ele tem limita\u00e7\u00f5es importantes. N\u00e3o distingue entre massa muscular e massa de gordura, o que significa que atletas e pessoas muito musculosas podem ter um IMC alto apesar de terem pouca gordura corporal. Tamb\u00e9m n\u00e3o considera a distribui\u00e7\u00e3o da gordura; a gordura abdominal traz mais risco \u00e0 sa\u00fade.',
        'Apesar de suas limita\u00e7\u00f5es, o IMC continua sendo valioso como indicador de sa\u00fade populacional e ferramenta de triagem pessoal. Para a maioria dos adultos, o IMC fornece uma estimativa razo\u00e1vel do status de peso e dos riscos associados. Para um quadro mais completo, profissionais de sa\u00fade frequentemente combinam o IMC com outras medidas como circunfer\u00eancia da cintura e percentual de gordura corporal.',
      ],
      useCasesTitle: 'Quando Usar Esta Calculadora',
      useCases: [
        'Triagem de sa\u00fade geral: obtenha uma estimativa r\u00e1pida da sua categoria de peso',
        'Acompanhamento fitness: monitore mudan\u00e7as no seu IMC como parte de um plano de sa\u00fade',
        'Prepara\u00e7\u00e3o m\u00e9dica: saiba seu IMC antes de uma consulta m\u00e9dica',
        'Pesquisa: entenda as faixas de IMC para educa\u00e7\u00e3o em sa\u00fade e programas de bem-estar',
        'Estabelecimento de metas: use as categorias de IMC como refer\u00eancia para objetivos de controle de peso',
      ],
      tipsTitle: 'Dicas de Sa\u00fade',
      tips: [
        'O IMC \u00e9 uma ferramenta de triagem, n\u00e3o um diagn\u00f3stico; consulte sempre um profissional de sa\u00fade',
        'Acompanhe seu IMC ao longo do tempo em vez de focar em uma \u00fanica medi\u00e7\u00e3o',
        'Combine o IMC com a medida da cintura para uma melhor avalia\u00e7\u00e3o do risco \u00e0 sa\u00fade',
        'Lembre-se que o IMC n\u00e3o considera a massa muscular; atletas podem ter IMC alto sem excesso de gordura',
        'Foque em h\u00e1bitos saud\u00e1veis (nutri\u00e7\u00e3o, exerc\u00edcio, sono) em vez de apenas um n\u00famero na balan\u00e7a',
      ],
      faqTitle: 'Perguntas Frequentes',
      faqs: [
        { q: 'O que \u00e9 o IMC e como \u00e9 calculado?', a: 'O IMC (\u00cdndice de Massa Corporal) \u00e9 uma medida da gordura corporal baseada na altura e no peso. \u00c9 calculado dividindo seu peso em quilogramas pela sua altura em metros ao quadrado (kg/m\u00b2). Por exemplo, uma pessoa com 1,75 m e 70 kg tem IMC de 22,9 (70 / 1,75\u00b2).' },
        { q: 'Quais s\u00e3o as categorias do IMC?', a: 'As categorias padr\u00e3o do IMC definidas pela OMS s\u00e3o: Abaixo do peso (inferior a 18,5), Peso normal (18,5 a 24,9), Sobrepeso (25 a 29,9) e Obesidade (30 ou mais). Essas faixas se aplicam a adultos de 20 anos ou mais.' },
        { q: 'O IMC \u00e9 uma medida precisa de sa\u00fade?', a: 'O IMC \u00e9 uma ferramenta de triagem \u00fatil, mas tem limita\u00e7\u00f5es. N\u00e3o distingue entre m\u00fasculo e gordura, ent\u00e3o atletas podem ter IMC alto estando saud\u00e1veis. Tamb\u00e9m n\u00e3o considera idade, sexo, densidade \u00f3ssea ou distribui\u00e7\u00e3o de gordura. Consulte um profissional de sa\u00fade para avalia\u00e7\u00e3o completa.' },
        { q: 'Qual \u00e9 a faixa de IMC saud\u00e1vel?', a: 'Um IMC saud\u00e1vel geralmente est\u00e1 entre 18,5 e 24,9. Essa faixa est\u00e1 associada ao menor risco de problemas de sa\u00fade relacionados ao peso. No entanto, o IMC ideal pode variar conforme fatores individuais como idade, sexo, etnia e massa muscular.' },
      ],
    },
  },
  cards: [
    { id: 'inss', title: 'Calculadora de INSS', description: 'Calcule o desconto do INSS com as al\u00edquotas progressivas atualizadas.' },
    { id: 'imposto-de-renda', title: 'Calculadora de Imposto de Renda', description: 'Simule o c\u00e1lculo do IR sobre seu sal\u00e1rio com dedu\u00e7\u00f5es.' },
    { id: 'rescisao', title: 'Calculadora de Rescis\u00e3o Trabalhista', description: 'Calcule todos os valores da sua rescis\u00e3o de contrato.' },
    { id: 'fgts', title: 'Calculadora de FGTS', description: 'Simule o saldo acumulado do seu FGTS.' },
    { id: 'juros-compostos', title: 'Calculadora de Juros Compostos', description: 'Simule investimentos com juros compostos e aportes mensais.' },
    { id: 'financiamento', title: 'Simulador de Financiamento', description: 'Compare tabelas SAC e Price para seu financiamento.' },
    { id: 'age-calculator', title: 'Calculadora de Idade', description: 'Calcule sua idade exata em anos, meses e dias.' },
    { id: 'date-difference', title: 'Diferença entre Datas', description: 'Calcule a diferença em dias entre duas datas.' },
    { id: 'tip-calculator', title: 'Calculadora de Gorjeta', description: 'Calcule a gorjeta e divida entre as pessoas.' },
    { id: 'discount-calculator', title: 'Calculadora de Desconto', description: 'Calcule o preço final com desconto percentual.' },
    { id: 'unit-converter', title: 'Conversor de Unidades', description: 'Converta comprimento, peso e temperatura.' },
    { id: 'fuel-cost', title: 'Calculadora de Combustível', description: 'Calcule o custo de combustível para sua viagem.' },
    { id: 'currency-converter', title: 'Conversor de Moedas', description: 'Converta entre as principais moedas do mundo.' },
    { id: 'timezone-converter', title: 'Conversor de Fuso Horário', description: 'Converta horários entre fusos horários.' },
    { id: 'retirement-calculator', title: 'Calculadora de Aposentadoria', description: 'Planeje sua aposentadoria com projeções de investimento.' },
    { id: 'calorie-calculator', title: 'Calculadora de Calorias', description: 'Calcule suas necessidades calóricas diárias.' },
  ],
  // PT-BR uses its own components with hardcoded text, so these are minimal
  compoundInterest: { ...en.compoundInterest },
  loan: { ...en.loan },
  percentage: { ...en.percentage },
  salary: { ...en.salary },
  bmi: { ...en.bmi },
  mortgage: { ...en.mortgage },
  // Generic tools available in PT-BR: native translations (previously copied from English)
  ...ptBrToolDicts,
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
