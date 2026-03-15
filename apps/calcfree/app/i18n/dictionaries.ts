import { type Locale } from './config';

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
    editorialTitle: 'Tu suite de calculadoras gratuitas',
    editorialText: 'CalcFree es una colecci\u00f3n de calculadoras gratuitas que funcionan directamente en tu navegador. Ya sea que necesites calcular inter\u00e9s compuesto, simular un pr\u00e9stamo, convertir tu salario entre diferentes per\u00edodos de pago o verificar tu IMC, CalcFree tiene lo que necesitas. Todas las herramientas se ejecutan completamente en tu navegador, lo que significa que tus datos nunca salen de tu dispositivo.',
    whyFreeTitle: '\u00bfPor qu\u00e9 es gratis CalcFree?',
    whyFreeText: 'Creemos que las herramientas de c\u00e1lculo esenciales deben ser accesibles para todos. CalcFree se mantiene gracias a publicidad no intrusiva, lo que nos permite ofrecer cada calculadora de forma gratuita, sin registro, sin suscripciones y sin costes ocultos.',
    whoTitle: '\u00bfPara qui\u00e9n es CalcFree?',
    whoText: 'CalcFree es para cualquier persona que necesite c\u00e1lculos r\u00e1pidos y fiables. Estudiantes, profesionales, inversores y cualquiera que busque resultados precisos al instante.',
    privacyBannerTitle: 'Tu privacidad importa',
    privacyBannerText: 'Todos los c\u00e1lculos se realizan en tu navegador. Nunca recopilamos, almacenamos ni transmitimos tus datos personales.',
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
  seoContent: {},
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
    editorialTitle: 'Ihre kostenlose Rechner-Suite',
    editorialText: 'CalcFree ist eine Sammlung kostenloser, browserbasierter Rechner f\u00fcr allt\u00e4gliche Finanz-, Mathematik- und Gesundheitsberechnungen. Ob Zinseszinsberechnung, Kreditkalkulation, Gehaltsumrechnung oder BMI-Check \u2013 alle Werkzeuge laufen vollst\u00e4ndig in Ihrem Browser, sodass Ihre Daten Ihr Ger\u00e4t nie verlassen.',
    whyFreeTitle: 'Warum ist CalcFree kostenlos?',
    whyFreeText: 'Wir glauben, dass wesentliche Berechnungswerkzeuge f\u00fcr jeden zug\u00e4nglich sein sollten. CalcFree wird durch unaufdringliche Werbung finanziert, sodass wir jeden Rechner kostenlos, ohne Anmeldung und ohne versteckte Kosten anbieten k\u00f6nnen.',
    whoTitle: 'F\u00fcr wen ist CalcFree?',
    whoText: 'CalcFree ist f\u00fcr alle, die schnelle und zuverl\u00e4ssige Berechnungen ben\u00f6tigen. Studenten, Berufst\u00e4tige, Investoren und alle, die sofortige, pr\u00e4zise Ergebnisse suchen.',
    privacyBannerTitle: 'Ihre Privatsph\u00e4re z\u00e4hlt',
    privacyBannerText: 'Alle Berechnungen erfolgen in Ihrem Browser. Wir erheben, speichern oder \u00fcbertragen niemals Ihre pers\u00f6nlichen Daten.',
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
  seoContent: {},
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
    editorialTitle: 'Votre suite de calculatrices gratuites',
    editorialText: 'CalcFree est une collection de calculatrices gratuites fonctionnant directement dans votre navigateur. Que vous ayez besoin de calculer des int\u00e9r\u00eats compos\u00e9s, de simuler un pr\u00eat, de convertir votre salaire ou de v\u00e9rifier votre IMC, CalcFree a ce qu\'il vous faut. Tous nos outils fonctionnent enti\u00e8rement dans votre navigateur, ce qui signifie que vos donn\u00e9es ne quittent jamais votre appareil.',
    whyFreeTitle: 'Pourquoi CalcFree est-il gratuit ?',
    whyFreeText: 'Nous croyons que les outils de calcul essentiels doivent \u00eatre accessibles \u00e0 tous. CalcFree est financ\u00e9 par de la publicit\u00e9 non intrusive, ce qui nous permet de garder chaque calculatrice gratuite, sans inscription et sans frais cach\u00e9s.',
    whoTitle: '\u00c0 qui s\'adresse CalcFree ?',
    whoText: 'CalcFree s\'adresse \u00e0 quiconque a besoin de calculs rapides et fiables. \u00c9tudiants, professionnels, investisseurs et tous ceux qui recherchent des r\u00e9sultats pr\u00e9cis instantan\u00e9ment.',
    privacyBannerTitle: 'Votre vie priv\u00e9e compte',
    privacyBannerText: 'Tous les calculs sont effectu\u00e9s dans votre navigateur. Nous ne collectons, ne stockons ni ne transmettons jamais vos donn\u00e9es personnelles.',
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
  seoContent: {},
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
    editorialTitle: 'Sua su\u00edte completa de calculadoras gratuitas',
    editorialText: 'O CalcFree \u00e9 uma cole\u00e7\u00e3o de calculadoras gratuitas que funcionam diretamente no seu navegador. Seja para calcular INSS, simular imposto de renda, verificar seus direitos na rescis\u00e3o trabalhista, calcular juros compostos ou simular um financiamento, o CalcFree tem tudo o que voc\u00ea precisa. Todas as ferramentas rodam inteiramente no seu navegador, o que significa que seus dados nunca saem do seu dispositivo.',
    whyFreeTitle: 'Por que o CalcFree \u00e9 gr\u00e1tis?',
    whyFreeText: 'Acreditamos que ferramentas de c\u00e1lculo essenciais devem ser acess\u00edveis a todos. O CalcFree \u00e9 mantido por publicidade n\u00e3o intrusiva, o que nos permite oferecer cada calculadora gratuitamente, sem cadastro, sem assinaturas e sem custos ocultos.',
    whoTitle: 'Para quem \u00e9 o CalcFree?',
    whoText: 'O CalcFree \u00e9 para qualquer pessoa que precise de c\u00e1lculos r\u00e1pidos e confi\u00e1veis. Trabalhadores usam nossas calculadoras de INSS e rescis\u00e3o. Investidores usam a calculadora de juros compostos. Qualquer um que busque resultados precisos e instant\u00e2neos.',
    privacyBannerTitle: 'Sua privacidade importa',
    privacyBannerText: 'Todos os c\u00e1lculos acontecem no seu navegador. Nunca coletamos, armazenamos ou transmitimos seus dados pessoais.',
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
  seoContent: {},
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
