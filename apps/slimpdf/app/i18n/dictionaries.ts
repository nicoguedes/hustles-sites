import type { Locale } from './config';

export interface PageTranslations {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  title: string;
  content: string;
}

export interface HomeEditorialContent {
  whyTitle: string;
  whyText: string;
  privacyTitle: string;
  privacyText: string;
  howTitle: string;
  howText: string;
  freeTitle: string;
  freeText: string;
}

export interface ToolEditorialContent {
  heading: string;
  sections: { heading: string; text: string }[];
  faq: { question: string; answer: string }[];
}

export interface SiteTranslations {
  site: {
    title: string;
    description: string;
    heroTitle1: string;
    heroTitle2: string;
    heroSubtitle: string;
    privacyBadge: string;
    useTool: string;
    privacyFooter: string;
    copyright: string;
    pdfTools: string;
    imageTools: string;
    about: string;
    privacy: string;
    terms: string;
  };
  tools: {
    'compress-pdf': ToolTranslations;
    'merge-pdf': MergeToolTranslations;
    'compress-image': CompressImageTranslations;
    'resize-image': ResizeImageTranslations;
    'convert-image': ConvertImageTranslations;
  };
  pages: {
    about: PageTranslations;
    privacy: PageTranslations;
    terms: PageTranslations;
  };
  editorial: {
    home: HomeEditorialContent;
    'compress-pdf': ToolEditorialContent;
    'merge-pdf': ToolEditorialContent;
    'compress-image': ToolEditorialContent;
    'resize-image': ToolEditorialContent;
    'convert-image': ToolEditorialContent;
  };
}

export interface ToolTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  privacyNote: string;
  changeFile: string;
  compressionLevel: string;
  low: string;
  lowDesc: string;
  medium: string;
  mediumDesc: string;
  high: string;
  highDesc: string;
  compressing: string;
  errorInvalid: string;
  errorFailed: string;
  compressionComplete: string;
  original: string;
  compressed: string;
  saved: string;
  compressBtn: string;
  downloadBtn: string;
  page: string;
  pages: string;
}

export interface MergeToolTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  privacyNote: string;
  filesCount: string;
  file: string;
  clearAll: string;
  merging: string;
  errorInvalid: string;
  errorMinFiles: string;
  errorFailed: string;
  mergeComplete: string;
  mergedInfo: string;
  mergeBtn: string;
  downloadBtn: string;
}

export interface CompressImageTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  privacyNote: string;
  quality: string;
  smallerFile: string;
  betterQuality: string;
  compressing: string;
  errorInvalid: string;
  errorFailed: string;
  compressBtn: string;
  downloadBtn: string;
  downloadAll: string;
  image: string;
  images: string;
}

export interface ResizeImageTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  privacyNote: string;
  changeFile: string;
  socialPresets: string;
  widthPx: string;
  heightPx: string;
  format: string;
  quality: string;
  preview: string;
  errorInvalid: string;
  errorFailed: string;
  resizeBtn: string;
  downloadBtn: string;
  presets: { label: string; w: number; h: number }[];
}

export interface ConvertImageTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  privacyNote: string;
  convertTo: string;
  quality: string;
  converting: string;
  errorInvalid: string;
  errorFailed: string;
  convertBtn: string;
  downloadBtn: string;
  downloadAll: string;
  startOver: string;
  image: string;
  images: string;
}

const dictionaries: Record<Locale, SiteTranslations> = {
  en: {
    site: {
      title: 'SlimPDF — Free PDF & Image Tools Online',
      description: 'Free online PDF and image tools. Compress, merge, resize, and convert files directly in your browser. 100% private — your files never leave your device.',
      heroTitle1: 'Free PDF & Image Tools',
      heroTitle2: 'No Upload, 100% Private',
      heroSubtitle: 'Compress, merge, resize, and convert your files directly in your browser. Your files never leave your device — completely free and private.',
      privacyBadge: 'All processing happens in your browser — files never leave your device',
      useTool: 'Use tool',
      privacyFooter: 'Your files never leave your browser',
      copyright: 'SlimPDF. All rights reserved.',
      pdfTools: 'PDF Tools',
      imageTools: 'Image Tools',
      about: 'About',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    tools: {
      'compress-pdf': {
        title: 'Compress PDF',
        description: 'Reduce your PDF file size for easy sharing and uploading. 100% free and private.',
        metaTitle: 'Compress PDF — Reduce PDF File Size Free',
        metaDescription: 'Reduce your PDF file size for easy sharing and uploading. 100% free and private — files never leave your browser.',
        metaKeywords: ['compress pdf', 'reduce pdf size', 'pdf compressor', 'free pdf compression', 'shrink pdf'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        privacyNote: 'Files are processed locally and never uploaded',
        changeFile: 'Change file',
        compressionLevel: 'Compression Level',
        low: 'Low',
        lowDesc: 'Better quality',
        medium: 'Medium',
        mediumDesc: 'Balanced',
        high: 'High',
        highDesc: 'Smaller size',
        compressing: 'Compressing...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to compress PDF. The file may be corrupted or password-protected.',
        compressionComplete: 'Compression Complete!',
        original: 'Original',
        compressed: 'Compressed',
        saved: 'Saved',
        compressBtn: 'Compress PDF',
        downloadBtn: 'Download Compressed PDF',
        page: 'page',
        pages: 'pages',
      },
      'merge-pdf': {
        title: 'Merge PDF',
        description: 'Combine multiple PDF files into one document. Reorder as needed.',
        metaTitle: 'Merge PDF — Combine PDF Files Free',
        metaDescription: 'Combine multiple PDF files into one document. Drag to reorder pages. 100% free and private.',
        metaKeywords: ['merge pdf', 'combine pdf', 'join pdf', 'pdf merger', 'free pdf merge'],
        dropLabel: 'Drop your PDF files here',
        dropSublabel: 'or click to browse — add multiple files',
        privacyNote: 'Files are processed locally and never uploaded',
        filesCount: 'files',
        file: 'file',
        clearAll: 'Clear all',
        merging: 'Merging PDFs...',
        errorInvalid: 'Please select valid PDF files.',
        errorMinFiles: 'Please add at least 2 PDF files to merge.',
        errorFailed: 'Failed to merge PDFs. One or more files may be corrupted or password-protected.',
        mergeComplete: 'Merge Complete!',
        mergedInfo: 'Merged {count} files into one PDF ({size})',
        mergeBtn: 'Merge {count} PDFs',
        downloadBtn: 'Download Merged PDF',
      },
      'compress-image': {
        title: 'Compress Images',
        description: 'Reduce JPEG, PNG, and WebP file sizes while preserving visual quality.',
        metaTitle: 'Compress Images — Reduce Image File Size Free',
        metaDescription: 'Reduce JPEG, PNG, and WebP file sizes while preserving visual quality. 100% free and private.',
        metaKeywords: ['compress image', 'reduce image size', 'image compressor', 'jpeg compressor', 'png compressor'],
        dropLabel: 'Drop your images here',
        dropSublabel: 'JPEG, PNG, or WebP — multiple files supported',
        privacyNote: 'Files are processed locally and never uploaded',
        quality: 'Quality',
        smallerFile: 'Smaller file',
        betterQuality: 'Better quality',
        compressing: 'Compressing images...',
        errorInvalid: 'Please select valid image files (JPEG, PNG, WebP).',
        errorFailed: 'Failed to compress one or more images.',
        compressBtn: 'Compress {count} Image',
        downloadBtn: 'Download',
        downloadAll: 'Download All',
        image: 'Image',
        images: 'Images',
      },
      'resize-image': {
        title: 'Resize Image',
        description: 'Resize images to exact dimensions with presets for social media platforms.',
        metaTitle: 'Resize Image — Resize Images Free Online',
        metaDescription: 'Resize images to exact dimensions with presets for social media platforms. 100% free and private.',
        metaKeywords: ['resize image', 'image resizer', 'resize photo', 'social media image size', 'free image resize'],
        dropLabel: 'Drop your image here',
        dropSublabel: 'JPEG, PNG, or WebP',
        privacyNote: 'Files are processed locally and never uploaded',
        changeFile: 'Change',
        socialPresets: 'Social Media Presets',
        widthPx: 'Width (px)',
        heightPx: 'Height (px)',
        format: 'Format',
        quality: 'Quality',
        preview: 'Preview',
        errorInvalid: 'Please select a valid image file.',
        errorFailed: 'Failed to resize image.',
        resizeBtn: 'Resize Image',
        downloadBtn: 'Download Resized Image',
        presets: [
          { label: 'Instagram Post', w: 1080, h: 1080 },
          { label: 'Instagram Story', w: 1080, h: 1920 },
          { label: 'Twitter Post', w: 1200, h: 675 },
          { label: 'Twitter Header', w: 1500, h: 500 },
          { label: 'Facebook Post', w: 1200, h: 630 },
          { label: 'Facebook Cover', w: 820, h: 312 },
          { label: 'LinkedIn Post', w: 1200, h: 627 },
          { label: 'LinkedIn Banner', w: 1584, h: 396 },
        ],
      },
      'convert-image': {
        title: 'Convert Image Format',
        description: 'Convert images between JPEG, PNG, WebP, and BMP formats instantly.',
        metaTitle: 'Convert Image — Change Image Format Free',
        metaDescription: 'Convert images between JPEG, PNG, WebP, and BMP formats instantly. 100% free and private.',
        metaKeywords: ['convert image', 'image converter', 'png to jpg', 'webp to png', 'free image converter'],
        dropLabel: 'Drop your images here',
        dropSublabel: 'JPEG, PNG, WebP, BMP — batch conversion supported',
        privacyNote: 'Files are processed locally and never uploaded',
        convertTo: 'Convert to',
        quality: 'Quality',
        converting: 'Converting images...',
        errorInvalid: 'Please select valid image files.',
        errorFailed: 'Failed to convert one or more images.',
        convertBtn: 'Convert {count} Image',
        downloadBtn: 'Download',
        downloadAll: 'Download All',
        startOver: 'Start Over',
        image: 'Image',
        images: 'Images',
      },
    },
    pages: {
      about: {
        metaTitle: 'About SlimPDF — Free PDF & Image Tools',
        metaDescription: 'Learn about SlimPDF, a free suite of PDF and image tools that process everything in your browser for complete privacy. No uploads, no servers, no tracking.',
        metaKeywords: ['about slimpdf', 'free pdf tools', 'privacy pdf tool', 'browser pdf compressor', 'about us'],
        title: 'About SlimPDF',
        content: `<h2>What Is SlimPDF?</h2>
<p>SlimPDF is a free collection of online tools for working with PDF documents and images. Our tools include a PDF compressor, PDF merger, image compressor, image resizer, and image format converter. Every tool is designed to be fast, easy to use, and completely free — no sign-up, no watermarks, no file size limits.</p>

<h2>Our Privacy-First Approach</h2>
<p>What sets SlimPDF apart from nearly every other online PDF and image tool is our approach to privacy. <strong>Your files never leave your device.</strong> All processing happens directly in your web browser using client-side JavaScript technology. No files are uploaded to any server — ever.</p>
<p>Most online PDF and image tools require you to upload your files to their servers for processing. This means your sensitive documents, personal photos, and private files pass through third-party infrastructure. With SlimPDF, that risk simply does not exist. Once the page loads, the tools even work offline.</p>

<h2>How It Works</h2>
<p>SlimPDF uses modern browser APIs to handle file processing. PDF operations are powered by the <strong>pdf-lib</strong> library, which can create, modify, and compress PDF documents entirely in JavaScript. Image operations use the browser's built-in <strong>Canvas API</strong>, which provides high-performance image manipulation without external dependencies.</p>
<p>When you select a file, it is read into your browser's memory. The tool performs the requested operation (compression, merging, resizing, or format conversion) using these client-side libraries. The result is then available for download — all without any network request to a remote server.</p>

<h2>Why We Built SlimPDF</h2>
<p>We believe that basic file tools should be free, private, and accessible to everyone. Many existing services impose artificial limits, require account creation, add watermarks, or charge subscription fees for simple operations like compressing a PDF or resizing an image. Worse, most of them upload your files to their servers, creating unnecessary privacy risks.</p>
<p>SlimPDF was built to be the alternative: a set of powerful, no-compromise tools that respect your privacy and cost nothing to use. Whether you are a student, professional, or casual user, SlimPDF is here to help.</p>

<h2>Technology</h2>
<p>SlimPDF is built with <strong>Next.js</strong>, a modern web framework for fast, SEO-friendly applications. The site is statically generated and deployed to a global CDN for fast loading times worldwide. All tools run entirely in your browser — there is no backend server processing your files.</p>

<h2>Contact</h2>
<p>Questions, feedback, or partnership inquiries? Reach us at <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Privacy Policy — SlimPDF',
        metaDescription: 'SlimPDF privacy policy. Learn how we protect your data. Your files never leave your browser — all processing is done client-side with no server uploads.',
        metaKeywords: ['slimpdf privacy', 'privacy policy', 'data protection', 'no upload pdf tool', 'client-side processing'],
        title: 'Privacy Policy',
        content: `<p><em>Last updated: March 15, 2026</em></p>

<h2>Overview</h2>
<p>SlimPDF ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we handle your information when you use our website at <strong>slimpdf.org</strong>.</p>

<h2>File Processing</h2>
<p><strong>Your files never leave your device.</strong> All PDF and image processing on SlimPDF happens entirely in your web browser using client-side JavaScript. No files are uploaded to our servers or any third-party servers. We do not have access to any files you process using our tools.</p>
<p>This means:</p>
<ul>
<li>We cannot see, access, or store your files</li>
<li>No file data is transmitted over the internet</li>
<li>Your files remain on your device at all times</li>
<li>The tools work offline once the page has loaded</li>
</ul>

<h2>Information We Collect</h2>
<p>We do not collect any personal information such as names, email addresses, or account credentials. There is no user registration or login system.</p>
<p>We may collect anonymous, aggregated usage data through the following services:</p>

<h3>Google AdSense</h3>
<p>We use Google AdSense to display advertisements. Google may use cookies and similar technologies to serve ads based on your prior visits to this and other websites. You can opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google Ads Settings</a>.</p>

<h3>Analytics</h3>
<p>We may use analytics services to understand how visitors use our website. This data is anonymous and aggregated, and may include information such as pages visited, time spent on site, browser type, and device type. No personally identifiable information is collected.</p>

<h2>Cookies</h2>
<p>SlimPDF itself uses only a single localStorage entry to remember your dark/light mode preference. Third-party services (such as Google AdSense) may set their own cookies. You can manage cookie preferences in your browser settings.</p>

<h2>Third-Party Links</h2>
<p>Our website may contain links to external websites. We are not responsible for the privacy practices of those websites. We recommend reviewing their privacy policies separately.</p>

<h2>Children's Privacy</h2>
<p>SlimPDF is not directed at children under the age of 13. We do not knowingly collect any information from children.</p>

<h2>Data Security</h2>
<p>Since we do not collect or store your files or personal data, there is no risk of data breach involving your documents. The website is served over HTTPS to ensure secure communication.</p>

<h2>Changes to This Policy</h2>
<p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated date. Continued use of the website after changes constitutes acceptance of the updated policy.</p>

<h2>Contact</h2>
<p>If you have questions about this Privacy Policy, contact us at <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Terms of Use — SlimPDF',
        metaDescription: 'SlimPDF terms of use. Understand the terms and conditions for using our free PDF and image processing tools.',
        metaKeywords: ['slimpdf terms', 'terms of use', 'terms of service', 'usage policy', 'free pdf tool terms'],
        title: 'Terms of Use',
        content: `<p><em>Last updated: March 15, 2026</em></p>

<h2>Acceptance of Terms</h2>
<p>By accessing and using SlimPDF ("the Service"), available at <strong>slimpdf.org</strong>, you agree to be bound by these Terms of Use. If you do not agree with any part of these terms, please do not use the Service.</p>

<h2>Description of Service</h2>
<p>SlimPDF provides free online tools for processing PDF documents and images, including compression, merging, resizing, and format conversion. All file processing is performed locally in your web browser. No files are uploaded to our servers.</p>

<h2>Use of the Service</h2>
<p>You may use SlimPDF for personal and commercial purposes, subject to the following conditions:</p>
<ul>
<li>You will not use the Service for any unlawful purpose</li>
<li>You will not attempt to interfere with or disrupt the Service</li>
<li>You will not attempt to access the Service through automated means (bots, scrapers) at a rate that could impair the Service for other users</li>
<li>You will not redistribute or resell the Service as your own</li>
</ul>

<h2>Intellectual Property</h2>
<p>The SlimPDF name, logo, website design, and original content are the property of SlimPDF. You may not copy, modify, or distribute our branding or website content without permission. The tools themselves use open-source libraries, each governed by their respective licenses.</p>

<h2>User Files</h2>
<p>You retain full ownership of any files you process using SlimPDF. Since all processing happens in your browser, we never have access to your files. You are responsible for ensuring you have the right to process the files you use with our tools.</p>

<h2>Disclaimer of Warranties</h2>
<p>SlimPDF is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not guarantee that:</p>
<ul>
<li>The Service will be uninterrupted or error-free</li>
<li>Results from the tools will meet your specific requirements</li>
<li>Any defects in the Service will be corrected</li>
</ul>
<p>While we strive for accuracy and reliability, file processing results may vary depending on the input file. We recommend verifying the output before relying on it for critical purposes.</p>

<h2>Limitation of Liability</h2>
<p>To the maximum extent permitted by law, SlimPDF and its operators shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from the use or inability to use the Service, including but not limited to loss of data or profits.</p>

<h2>Advertisements</h2>
<p>SlimPDF displays advertisements through Google AdSense to support the free operation of the Service. Ad content is provided by Google and its partners and is not endorsed by SlimPDF.</p>

<h2>Changes to Terms</h2>
<p>We may modify these Terms of Use at any time. Changes will be effective immediately upon posting on this page. Your continued use of the Service after changes constitutes acceptance of the updated terms.</p>

<h2>Governing Law</h2>
<p>These Terms shall be governed by and construed in accordance with the laws of Brazil, without regard to its conflict of law provisions.</p>

<h2>Contact</h2>
<p>If you have questions about these Terms, contact us at <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
    },
    editorial: {
      home: {
        whyTitle: 'Why Choose SlimPDF?',
        whyText: 'SlimPDF offers a complete suite of free tools for working with PDFs and images. Unlike most online tools that require you to upload files to remote servers, SlimPDF processes everything locally in your browser. This means faster results, zero privacy risk, and no file size limits. Whether you need to compress a large PDF for email, merge multiple documents into one, resize photos for social media, or convert images between formats, SlimPDF has you covered.',
        privacyTitle: 'Privacy by Design',
        privacyText: 'Every file you process with SlimPDF stays on your device. Our tools use client-side JavaScript libraries like pdf-lib and the Canvas API to handle all operations directly in your browser. No files are ever transmitted to a server. This privacy-first approach means your sensitive documents, personal photos, and confidential files are never exposed to third parties. The tools even work offline once the page has loaded.',
        howTitle: 'How It Works',
        howText: 'Using SlimPDF is simple: select a tool, drag and drop your file, adjust settings if needed, and download the result. There is no account to create, no software to install, and no subscription to pay. SlimPDF works on any modern browser across desktops, tablets, and mobile devices. The entire process takes seconds.',
        freeTitle: 'Free Forever, No Strings Attached',
        freeText: 'SlimPDF is completely free with no hidden costs. There are no watermarks on your processed files, no daily limits on how many files you can process, and no premium tier locking features behind a paywall. We sustain the service through unobtrusive advertisements and keep the tools fast, reliable, and accessible to everyone around the world.',
      },
      'compress-pdf': {
        heading: 'Everything You Need to Know About PDF Compression',
        sections: [
          {
            heading: 'How PDF Compression Works',
            text: 'PDF files can contain a variety of elements: text, fonts, images, vector graphics, metadata, and internal cross-reference tables. Over time, as documents are edited and saved, PDFs can accumulate redundant data that inflates file size without adding any visible content. SlimPDF\'s compression tool works by rebuilding the PDF\'s internal structure from scratch. It copies all pages into a new, clean document, uses object stream compression to reduce the file\'s internal overhead, and optionally strips metadata. The result is a leaner PDF that looks identical to the original.',
          },
          {
            heading: 'Why File Size Matters',
            text: 'Large PDF files cause problems in many everyday situations. Email providers typically limit attachment sizes to 10-25 MB. File upload forms on websites, job applications, and government portals often have even stricter limits. Large PDFs take longer to download on slow connections and consume more storage on your device. By compressing your PDFs, you make them easier to share, upload, and store — without sacrificing the content or visual quality of your documents.',
          },
          {
            heading: 'Complete Privacy with Client-Side Processing',
            text: 'Most online PDF tools require you to upload your file to a remote server where the compression happens. This means your sensitive documents — contracts, medical records, financial statements, personal IDs — pass through third-party infrastructure. With SlimPDF, this risk does not exist. The entire compression process runs in your browser using the pdf-lib JavaScript library. Your PDF is read into local memory, processed, and the result is available for download — all without a single byte being sent to any server. The tool even works offline once the page has loaded.',
          },
          {
            heading: 'Choosing the Right Compression Level',
            text: 'SlimPDF offers three compression levels. Low compression preserves all metadata and uses minimal internal optimization, ideal when you need the smallest possible change to the file. Medium compression applies object stream encoding for a good balance of size reduction and metadata preservation. High compression strips all metadata (title, author, subject, keywords, producer, creator) in addition to full structural optimization, yielding the maximum file size reduction. For most use cases, medium compression provides the best trade-off.',
          },
          {
            heading: 'Tips for Best Results',
            text: 'PDF compression works best on files with redundant internal structures or extensive metadata. Scanned documents (which are essentially large images embedded in a PDF) may see smaller reductions because the image data is already compressed. For the best results with scanned PDFs, consider scanning at a lower DPI or using a dedicated image compression step before creating the PDF. If you need to reduce a PDF that contains many high-resolution images, try the high compression level to maximize savings.',
          },
        ],
        faq: [
          { question: 'How does PDF compression work?', answer: 'SlimPDF compresses your PDF by rebuilding its internal structure, removing redundant data, and using object streams to reduce file size. Everything happens directly in your browser — your file is never uploaded to any server.' },
          { question: 'Is my file secure when compressing?', answer: 'Yes, 100%. Your PDF never leaves your browser. All compression is performed locally using client-side JavaScript. No data is sent to any server, making it completely private and secure.' },
          { question: 'How much can I reduce my PDF file size?', answer: 'Results vary depending on the PDF content. PDFs with lots of metadata or redundant internal structures can see significant reductions. The high compression level strips metadata for maximum savings. Typical reductions range from 5% to 40%.' },
          { question: 'Is this PDF compressor free?', answer: 'Yes, SlimPDF is completely free to use with no sign-up required. There are no file limits, no watermarks, and no hidden fees. It even works offline once the page has loaded.' },
          { question: 'Can I compress password-protected PDFs?', answer: 'SlimPDF can attempt to open PDFs that are encrypted, but results depend on the type of protection. Some encryption methods will prevent the file from being processed. If your PDF fails to compress, try removing the password protection first.' },
        ],
      },
      'merge-pdf': {
        heading: 'Everything You Need to Know About Merging PDFs',
        sections: [
          {
            heading: 'How PDF Merging Works',
            text: 'SlimPDF\'s PDF merger creates a new blank document and copies pages from each of your source PDFs into it, preserving the original page content, dimensions, and formatting. The tool uses the pdf-lib library to handle this process entirely in your browser. You can add any number of files and reorder them before merging to get the exact sequence you need. The resulting merged PDF contains all pages in your chosen order.',
          },
          {
            heading: 'When You Need to Merge PDFs',
            text: 'Combining PDF documents is a common need in many contexts. You might need to merge multiple scanned pages into a single document, combine chapters of a report, consolidate invoices for record-keeping, or assemble a portfolio of work samples. Instead of printing and re-scanning, or paying for expensive PDF software, SlimPDF lets you merge PDFs instantly and for free.',
          },
          {
            heading: 'Privacy and Security',
            text: 'When you merge PDFs with SlimPDF, your documents stay entirely on your device. This is especially important when dealing with sensitive materials like legal contracts, financial records, or personal identification documents. Unlike server-based tools, SlimPDF never transmits your files over the internet. The merge operation runs locally in your browser, and the combined PDF is generated in your device\'s memory.',
          },
          {
            heading: 'Reordering and Organizing',
            text: 'After adding files, use the up and down arrows to rearrange them in the order you want. The final merged PDF will follow this exact sequence. This is particularly useful when combining documents that need to follow a specific order, such as chapters in a book, pages of a form, or sections of a presentation.',
          },
          {
            heading: 'Tips for Best Results',
            text: 'For the smoothest merging experience, make sure all your PDF files are not password-protected. If a file has restrictions, try removing them before adding it to the merge queue. There is no hard limit on the number of files you can merge, but very large merges (hundreds of files or thousands of pages) may be limited by your device\'s available memory. For best performance, close other browser tabs to free up resources.',
          },
        ],
        faq: [
          { question: 'How do I merge multiple PDFs into one?', answer: 'Simply drag and drop your PDF files onto SlimPDF, arrange them in the order you want, and click Merge. The combined PDF is created instantly in your browser and ready to download.' },
          { question: 'Is there a limit on how many PDFs I can merge?', answer: 'There is no fixed limit. You can add as many PDF files as you need. Since all processing happens in your browser, the only constraint is your device\'s available memory.' },
          { question: 'Are my files uploaded to a server?', answer: 'No. SlimPDF merges PDFs entirely in your browser using client-side JavaScript. Your files never leave your device, ensuring complete privacy and security.' },
          { question: 'Can I reorder pages before merging?', answer: 'Yes. After adding your PDF files, you can reorder them using the up and down arrows. The final merged PDF will follow the order you set.' },
          { question: 'Does merging affect the quality of my PDFs?', answer: 'No. Merging copies pages as-is from the source documents into the new combined PDF. The content, formatting, and resolution of each page remain unchanged.' },
        ],
      },
      'compress-image': {
        heading: 'Everything You Need to Know About Image Compression',
        sections: [
          {
            heading: 'How Image Compression Works',
            text: 'SlimPDF\'s image compressor uses your browser\'s built-in Canvas API to re-encode images at your chosen quality level. When you lower the quality percentage, the encoder discards more visual data that the human eye is less likely to notice, resulting in a smaller file. JPEG and WebP are lossy formats, meaning some data is permanently removed during compression. PNG images at high quality settings are kept as PNG (lossless); at lower settings they are converted to JPEG for maximum size reduction.',
          },
          {
            heading: 'Why Image Compression Matters',
            text: 'Uncompressed or high-resolution images are one of the biggest causes of slow website loading times. A single unoptimized photo can be 5-10 MB, while the compressed version at comparable visual quality might be only 200-500 KB. Image compression is essential for web developers, bloggers, e-commerce sellers, and anyone who shares images online. Smaller images mean faster page loads, better SEO rankings, lower bandwidth costs, and a smoother user experience.',
          },
          {
            heading: 'Complete Privacy — No Server Uploads',
            text: 'When you compress images with SlimPDF, your photos and graphics never leave your device. Every compression operation runs locally in your browser using the Canvas API. This is critical for photographers, businesses, and anyone dealing with sensitive or proprietary images. Unlike most online compressors that upload your images to a server for processing, SlimPDF ensures your files remain 100% private.',
          },
          {
            heading: 'Batch Processing for Efficiency',
            text: 'SlimPDF supports batch image compression, allowing you to add multiple images and compress them all at once. This is a major time-saver when you need to optimize an entire gallery, a set of product photos, or a collection of screenshots. After compression, you can download each image individually or use the Download All button to get everything at once.',
          },
          {
            heading: 'Finding the Right Quality Balance',
            text: 'The quality slider ranges from 1% to 100%. For most use cases, a quality setting between 60-80% provides excellent results — visually indistinguishable from the original to most viewers, but with significantly smaller file sizes. For web images, 70-75% is often the sweet spot. For print or archival purposes, use 85-95%. The lower you go, the smaller the file but the more visible artifacts become, especially in areas of smooth gradients or fine detail.',
          },
        ],
        faq: [
          { question: 'How does image compression work?', answer: 'SlimPDF uses your browser\'s built-in Canvas API to re-encode images at your chosen quality level. Lowering the quality percentage removes more visual data, resulting in smaller files. Everything is processed locally — your images never leave your device.' },
          { question: 'What image formats can I compress?', answer: 'You can compress JPEG, PNG, and WebP images. PNG images at high quality settings are kept as PNG; otherwise they are converted to JPEG for maximum compression.' },
          { question: 'Are my images uploaded to a server?', answer: 'No. All image compression happens entirely in your browser. Your files are never sent to any server, making SlimPDF 100% private and secure. It even works offline after the page loads.' },
          { question: 'Can I compress multiple images at once?', answer: 'Yes. You can add multiple images and compress them all in one batch. After compression, download each image individually or all at once. The tool is completely free with no sign-up required.' },
          { question: 'What quality setting should I use?', answer: 'For web use, 70-75% provides an excellent balance between visual quality and file size. For print, use 85-95%. The quality slider gives you full control to find the right trade-off for your needs.' },
        ],
      },
      'resize-image': {
        heading: 'Everything You Need to Know About Image Resizing',
        sections: [
          {
            heading: 'How Image Resizing Works',
            text: 'SlimPDF\'s image resizer uses the browser\'s Canvas API to redraw your image at new dimensions. When you specify a width and height, the tool creates a new canvas of that size and scales your original image to fit. The aspect ratio lock (enabled by default) ensures proportional scaling — change the width and the height adjusts automatically. For custom aspect ratios, unlock the constraint and enter dimensions freely.',
          },
          {
            heading: 'Why Resizing Matters',
            text: 'Images often need to be resized for different purposes. Social media platforms have specific dimension requirements for profile pictures, cover photos, and posts. Websites need optimized images that load quickly without being larger than necessary. Email clients may struggle with oversized images. Resizing to the exact dimensions you need avoids wasting bandwidth and storage while ensuring your images display correctly across all platforms.',
          },
          {
            heading: 'Social Media Presets',
            text: 'SlimPDF includes built-in presets for the most popular social media platforms: Instagram (posts, stories), Twitter/X (posts, headers), Facebook (posts, covers), and LinkedIn (posts, banners). These presets set the exact pixel dimensions each platform recommends, saving you the trouble of looking up the specifications. Simply click a preset and resize — your image will be perfectly sized for that platform.',
          },
          {
            heading: 'Privacy and Offline Use',
            text: 'Like all SlimPDF tools, the image resizer processes your files entirely in your browser. Your images are never uploaded to any server. This is especially important for professionals resizing client photos, medical images, or confidential documents. The tool works offline once the page has loaded, making it ideal for use on the go or in environments without reliable internet access.',
          },
          {
            heading: 'Output Format and Quality Options',
            text: 'After resizing, you can choose your output format: JPEG, PNG, or WebP. For JPEG and WebP, a quality slider lets you control the balance between file size and visual fidelity. PNG output is lossless, preserving every pixel but resulting in larger files. For web use, JPEG or WebP at 80-90% quality typically provides the best results. A live preview shows you exactly how the resized image will look before downloading.',
          },
        ],
        faq: [
          { question: 'How do I resize an image online?', answer: 'Upload your image to SlimPDF, enter your desired width and height in pixels (or use a social media preset), choose your output format, and click Resize. The resized image is generated instantly in your browser and ready to download.' },
          { question: 'Can I maintain the aspect ratio while resizing?', answer: 'Yes. The aspect ratio lock is enabled by default. When you change the width, the height adjusts automatically to keep the proportions. You can unlock it to set custom dimensions freely.' },
          { question: 'Is my image uploaded to a server?', answer: 'No. SlimPDF resizes images entirely in your browser using the Canvas API. Your files never leave your device, ensuring 100% privacy.' },
          { question: 'What output formats are supported?', answer: 'You can export your resized image as JPEG, PNG, or WebP. For JPEG and WebP, you can also adjust the output quality.' },
          { question: 'What are the social media preset sizes?', answer: 'SlimPDF includes presets for Instagram Post (1080x1080), Instagram Story (1080x1920), Twitter Post (1200x675), Twitter Header (1500x500), Facebook Post (1200x630), Facebook Cover (820x312), LinkedIn Post (1200x627), and LinkedIn Banner (1584x396).' },
        ],
      },
      'convert-image': {
        heading: 'Everything You Need to Know About Image Format Conversion',
        sections: [
          {
            heading: 'Understanding Image Formats',
            text: 'Different image formats serve different purposes. JPEG uses lossy compression and is ideal for photographs and complex images where small quality loss is acceptable. PNG uses lossless compression and supports transparency, making it perfect for logos, icons, and graphics. WebP is a modern format that offers both lossy and lossless compression with smaller file sizes than JPEG or PNG. BMP is an uncompressed format used primarily in legacy applications.',
          },
          {
            heading: 'When to Convert Between Formats',
            text: 'Format conversion is necessary in many situations. You might need to convert a PNG to JPEG to reduce file size for a website. WebP is not supported by all applications, so converting to JPEG or PNG ensures broader compatibility. Converting JPEG to PNG is useful when you need to add an image to a design that requires transparency support. BMP files from older systems often need to be converted to a modern format for web or email use.',
          },
          {
            heading: 'Quality Control for Lossy Formats',
            text: 'When converting to JPEG or WebP (lossy formats), SlimPDF provides a quality slider that lets you control the trade-off between file size and visual quality. Higher quality settings produce larger files with more detail, while lower settings create smaller files with some visible artifacts. For most conversions, 80-90% quality provides excellent results. PNG and BMP conversions are lossless — no quality slider is needed because no data is discarded.',
          },
          {
            heading: 'Batch Conversion',
            text: 'SlimPDF supports batch conversion, allowing you to convert multiple images to the same target format in one operation. This is particularly useful when migrating a collection of images from one format to another, such as converting an entire folder of PNGs to JPEG for web optimization or converting WebP images to PNG for compatibility with older software.',
          },
          {
            heading: 'Privacy and Client-Side Processing',
            text: 'All format conversion happens locally in your browser using the Canvas API. Your images are never uploaded to any server. This privacy-first approach means you can safely convert sensitive photos, proprietary graphics, or confidential documents without any risk of data exposure. The tool works offline once loaded and supports any number of images without server-imposed limits.',
          },
        ],
        faq: [
          { question: 'What image formats can I convert between?', answer: 'SlimPDF supports conversion between JPEG, PNG, WebP, and BMP formats. Simply select your target format and the tool handles the rest. All processing happens in your browser.' },
          { question: 'Will converting my image reduce quality?', answer: 'For lossy formats like JPEG and WebP, you can control the quality with a slider. PNG and BMP are lossless, so no quality is lost during conversion. Choose the format and quality level that best suits your needs.' },
          { question: 'Are my images uploaded to a server?', answer: 'No. All image conversion is performed entirely in your browser using the Canvas API. Your files never leave your device, ensuring complete privacy and security.' },
          { question: 'Can I convert multiple images at once?', answer: 'Yes. Add as many images as you like and convert them all to your chosen format in one batch. Download individually or all at once.' },
          { question: 'Which format should I choose?', answer: 'Use JPEG for photographs and complex images (best file size). Use PNG for graphics, logos, and images needing transparency. Use WebP for modern web optimization (smallest files). Use BMP only for legacy application compatibility.' },
        ],
      },
    },
  },

  'pt-br': {
    site: {
      title: 'SlimPDF — Ferramentas Grátis de PDF e Imagem Online',
      description: 'Ferramentas online gratuitas de PDF e imagem. Comprima, una, redimensione e converta arquivos diretamente no seu navegador. 100% privado.',
      heroTitle1: 'Ferramentas Grátis de PDF e Imagem',
      heroTitle2: 'Sem Upload, 100% Privado',
      heroSubtitle: 'Comprima, una, redimensione e converta seus arquivos diretamente no navegador. Seus arquivos nunca saem do seu dispositivo — totalmente grátis e privado.',
      privacyBadge: 'Todo o processamento acontece no seu navegador — os arquivos nunca saem do seu dispositivo',
      useTool: 'Usar ferramenta',
      privacyFooter: 'Seus arquivos nunca saem do seu navegador',
      copyright: 'SlimPDF. Todos os direitos reservados.',
      pdfTools: 'Ferramentas PDF',
      imageTools: 'Ferramentas de Imagem',
      about: 'Sobre',
      privacy: 'Política de Privacidade',
      terms: 'Termos de Uso',
    },
    tools: {
      'compress-pdf': {
        title: 'Comprimir PDF',
        description: 'Reduza o tamanho do seu arquivo PDF para compartilhar e enviar facilmente. 100% grátis e privado.',
        metaTitle: 'Comprimir PDF — Reduza o Tamanho do PDF Grátis',
        metaDescription: 'Reduza o tamanho do seu arquivo PDF para compartilhar e enviar facilmente. 100% grátis e privado — os arquivos nunca saem do seu navegador.',
        metaKeywords: ['comprimir pdf', 'reduzir tamanho pdf', 'compressor de pdf', 'diminuir pdf', 'pdf menor'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        privacyNote: 'Os arquivos são processados localmente e nunca enviados',
        changeFile: 'Trocar arquivo',
        compressionLevel: 'Nível de Compressão',
        low: 'Baixo',
        lowDesc: 'Melhor qualidade',
        medium: 'Médio',
        mediumDesc: 'Equilibrado',
        high: 'Alto',
        highDesc: 'Menor tamanho',
        compressing: 'Comprimindo...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao comprimir o PDF. O arquivo pode estar corrompido ou protegido por senha.',
        compressionComplete: 'Compressão Concluída!',
        original: 'Original',
        compressed: 'Comprimido',
        saved: 'Economia',
        compressBtn: 'Comprimir PDF',
        downloadBtn: 'Baixar PDF Comprimido',
        page: 'página',
        pages: 'páginas',
      },
      'merge-pdf': {
        title: 'Unir PDF',
        description: 'Combine múltiplos arquivos PDF em um único documento. Reordene conforme necessário.',
        metaTitle: 'Unir PDF — Combine Arquivos PDF Grátis',
        metaDescription: 'Combine múltiplos arquivos PDF em um único documento. Arraste para reordenar. 100% grátis e privado.',
        metaKeywords: ['unir pdf', 'combinar pdf', 'juntar pdf', 'mesclar pdf', 'fusão de pdf'],
        dropLabel: 'Arraste seus arquivos PDF aqui',
        dropSublabel: 'ou clique para procurar — adicione múltiplos arquivos',
        privacyNote: 'Os arquivos são processados localmente e nunca enviados',
        filesCount: 'arquivos',
        file: 'arquivo',
        clearAll: 'Limpar tudo',
        merging: 'Unindo PDFs...',
        errorInvalid: 'Por favor, selecione arquivos PDF válidos.',
        errorMinFiles: 'Por favor, adicione pelo menos 2 arquivos PDF para unir.',
        errorFailed: 'Falha ao unir os PDFs. Um ou mais arquivos podem estar corrompidos ou protegidos por senha.',
        mergeComplete: 'União Concluída!',
        mergedInfo: '{count} arquivos unidos em um PDF ({size})',
        mergeBtn: 'Unir {count} PDFs',
        downloadBtn: 'Baixar PDF Unido',
      },
      'compress-image': {
        title: 'Comprimir Imagens',
        description: 'Reduza o tamanho de arquivos JPEG, PNG e WebP preservando a qualidade visual.',
        metaTitle: 'Comprimir Imagens — Reduza o Tamanho de Imagens Grátis',
        metaDescription: 'Reduza o tamanho de arquivos JPEG, PNG e WebP preservando a qualidade visual. 100% grátis e privado.',
        metaKeywords: ['comprimir imagem', 'reduzir tamanho imagem', 'compressor de imagem', 'comprimir jpeg', 'comprimir png'],
        dropLabel: 'Arraste suas imagens aqui',
        dropSublabel: 'JPEG, PNG ou WebP — múltiplos arquivos suportados',
        privacyNote: 'Os arquivos são processados localmente e nunca enviados',
        quality: 'Qualidade',
        smallerFile: 'Arquivo menor',
        betterQuality: 'Melhor qualidade',
        compressing: 'Comprimindo imagens...',
        errorInvalid: 'Por favor, selecione arquivos de imagem válidos (JPEG, PNG, WebP).',
        errorFailed: 'Falha ao comprimir uma ou mais imagens.',
        compressBtn: 'Comprimir {count} Imagem',
        downloadBtn: 'Baixar',
        downloadAll: 'Baixar Tudo',
        image: 'Imagem',
        images: 'Imagens',
      },
      'resize-image': {
        title: 'Redimensionar Imagem',
        description: 'Redimensione imagens para dimensões exatas com presets para redes sociais.',
        metaTitle: 'Redimensionar Imagem — Redimensione Imagens Grátis Online',
        metaDescription: 'Redimensione imagens para dimensões exatas com presets para redes sociais. 100% grátis e privado.',
        metaKeywords: ['redimensionar imagem', 'redimensionador de imagem', 'redimensionar foto', 'tamanho imagem redes sociais'],
        dropLabel: 'Arraste sua imagem aqui',
        dropSublabel: 'JPEG, PNG ou WebP',
        privacyNote: 'Os arquivos são processados localmente e nunca enviados',
        changeFile: 'Trocar',
        socialPresets: 'Presets para Redes Sociais',
        widthPx: 'Largura (px)',
        heightPx: 'Altura (px)',
        format: 'Formato',
        quality: 'Qualidade',
        preview: 'Pré-visualização',
        errorInvalid: 'Por favor, selecione um arquivo de imagem válido.',
        errorFailed: 'Falha ao redimensionar a imagem.',
        resizeBtn: 'Redimensionar Imagem',
        downloadBtn: 'Baixar Imagem Redimensionada',
        presets: [
          { label: 'Post do Instagram', w: 1080, h: 1080 },
          { label: 'Story do Instagram', w: 1080, h: 1920 },
          { label: 'Post do Twitter', w: 1200, h: 675 },
          { label: 'Capa do Twitter', w: 1500, h: 500 },
          { label: 'Post do Facebook', w: 1200, h: 630 },
          { label: 'Capa do Facebook', w: 820, h: 312 },
          { label: 'Post do LinkedIn', w: 1200, h: 627 },
          { label: 'Banner do LinkedIn', w: 1584, h: 396 },
        ],
      },
      'convert-image': {
        title: 'Converter Formato de Imagem',
        description: 'Converta imagens entre os formatos JPEG, PNG, WebP e BMP instantaneamente.',
        metaTitle: 'Converter Imagem — Mude o Formato de Imagem Grátis',
        metaDescription: 'Converta imagens entre os formatos JPEG, PNG, WebP e BMP instantaneamente. 100% grátis e privado.',
        metaKeywords: ['converter imagem', 'conversor de imagem', 'png para jpg', 'webp para png', 'conversor de imagem grátis'],
        dropLabel: 'Arraste suas imagens aqui',
        dropSublabel: 'JPEG, PNG, WebP, BMP — conversão em lote suportada',
        privacyNote: 'Os arquivos são processados localmente e nunca enviados',
        convertTo: 'Converter para',
        quality: 'Qualidade',
        converting: 'Convertendo imagens...',
        errorInvalid: 'Por favor, selecione arquivos de imagem válidos.',
        errorFailed: 'Falha ao converter uma ou mais imagens.',
        convertBtn: 'Converter {count} Imagem',
        downloadBtn: 'Baixar',
        downloadAll: 'Baixar Tudo',
        startOver: 'Recomeçar',
        image: 'Imagem',
        images: 'Imagens',
      },
    },
    pages: {
      about: {
        metaTitle: 'Sobre o SlimPDF — Ferramentas Grátis de PDF e Imagem',
        metaDescription: 'Saiba mais sobre o SlimPDF, um conjunto gratuito de ferramentas de PDF e imagem que processa tudo no seu navegador para total privacidade.',
        metaKeywords: ['sobre slimpdf', 'ferramentas pdf grátis', 'ferramenta pdf privacidade', 'compressor pdf navegador'],
        title: 'Sobre o SlimPDF',
        content: `<h2>O que é o SlimPDF?</h2>
<p>O SlimPDF é uma coleção gratuita de ferramentas online para trabalhar com documentos PDF e imagens. Nossas ferramentas incluem compressor de PDF, mesclador de PDF, compressor de imagens, redimensionador de imagens e conversor de formato de imagem. Todas as ferramentas são rápidas, fáceis de usar e completamente gratuitas — sem cadastro, sem marcas d'água, sem limites de tamanho de arquivo.</p>

<h2>Nossa Abordagem de Privacidade</h2>
<p>O que diferencia o SlimPDF de quase todas as outras ferramentas online de PDF e imagem é nossa abordagem à privacidade. <strong>Seus arquivos nunca saem do seu dispositivo.</strong> Todo o processamento acontece diretamente no seu navegador usando tecnologia JavaScript do lado do cliente. Nenhum arquivo é enviado para qualquer servidor — jamais.</p>
<p>A maioria das ferramentas online exige que você envie seus arquivos para servidores remotos. Isso significa que seus documentos sensíveis passam por infraestrutura de terceiros. Com o SlimPDF, esse risco simplesmente não existe. Uma vez que a página carrega, as ferramentas funcionam até offline.</p>

<h2>Como Funciona</h2>
<p>O SlimPDF utiliza APIs modernas do navegador para processar arquivos. As operações de PDF são alimentadas pela biblioteca <strong>pdf-lib</strong>, que pode criar, modificar e comprimir documentos PDF inteiramente em JavaScript. As operações de imagem usam a <strong>Canvas API</strong> nativa do navegador.</p>

<h2>Por que Criamos o SlimPDF</h2>
<p>Acreditamos que ferramentas básicas de arquivo devem ser gratuitas, privadas e acessíveis a todos. Muitos serviços existentes impõem limites artificiais, exigem criação de conta, adicionam marcas d'água ou cobram assinaturas por operações simples. O SlimPDF foi construído para ser a alternativa: um conjunto de ferramentas poderosas que respeitam sua privacidade e não custam nada.</p>

<h2>Contato</h2>
<p>Dúvidas, sugestões ou parcerias? Entre em contato pelo e-mail <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Política de Privacidade — SlimPDF',
        metaDescription: 'Política de privacidade do SlimPDF. Seus arquivos nunca saem do navegador — todo o processamento é feito localmente, sem envio para servidores.',
        metaKeywords: ['slimpdf privacidade', 'política de privacidade', 'proteção de dados', 'ferramenta pdf sem upload'],
        title: 'Política de Privacidade',
        content: `<p><em>Última atualização: 15 de março de 2026</em></p>

<h2>Visão Geral</h2>
<p>O SlimPDF ("nós") está comprometido em proteger sua privacidade. Esta Política de Privacidade explica como tratamos suas informações quando você usa nosso site em <strong>slimpdf.org</strong>.</p>

<h2>Processamento de Arquivos</h2>
<p><strong>Seus arquivos nunca saem do seu dispositivo.</strong> Todo o processamento de PDF e imagem no SlimPDF acontece inteiramente no seu navegador usando JavaScript do lado do cliente. Nenhum arquivo é enviado para nossos servidores ou servidores de terceiros.</p>
<ul>
<li>Não podemos ver, acessar ou armazenar seus arquivos</li>
<li>Nenhum dado de arquivo é transmitido pela internet</li>
<li>Seus arquivos permanecem no seu dispositivo em todos os momentos</li>
<li>As ferramentas funcionam offline após o carregamento da página</li>
</ul>

<h2>Informações que Coletamos</h2>
<p>Não coletamos informações pessoais como nomes, endereços de e-mail ou credenciais de conta. Não há sistema de registro ou login.</p>

<h3>Google AdSense</h3>
<p>Utilizamos o Google AdSense para exibir anúncios. O Google pode usar cookies para exibir anúncios com base em suas visitas anteriores. Você pode desativar a publicidade personalizada visitando as <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Configurações de Anúncios do Google</a>.</p>

<h2>Cookies</h2>
<p>O SlimPDF utiliza apenas uma entrada no localStorage para lembrar sua preferência de modo escuro/claro. Serviços de terceiros (como o Google AdSense) podem definir seus próprios cookies.</p>

<h2>Contato</h2>
<p>Dúvidas sobre esta Política de Privacidade? Entre em contato pelo e-mail <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Termos de Uso — SlimPDF',
        metaDescription: 'Termos de uso do SlimPDF. Entenda os termos e condições para utilização das nossas ferramentas gratuitas de processamento de PDF e imagem.',
        metaKeywords: ['slimpdf termos', 'termos de uso', 'termos de serviço', 'política de uso'],
        title: 'Termos de Uso',
        content: `<p><em>Última atualização: 15 de março de 2026</em></p>

<h2>Aceitação dos Termos</h2>
<p>Ao acessar e usar o SlimPDF ("o Serviço"), disponível em <strong>slimpdf.org</strong>, você concorda em estar vinculado a estes Termos de Uso.</p>

<h2>Descrição do Serviço</h2>
<p>O SlimPDF fornece ferramentas online gratuitas para processamento de documentos PDF e imagens. Todo o processamento é realizado localmente no seu navegador. Nenhum arquivo é enviado para nossos servidores.</p>

<h2>Uso do Serviço</h2>
<p>Você pode usar o SlimPDF para fins pessoais e comerciais, sujeito às seguintes condições:</p>
<ul>
<li>Você não usará o Serviço para qualquer finalidade ilegal</li>
<li>Você não tentará interferir ou interromper o Serviço</li>
<li>Você não redistribuirá ou revenderá o Serviço como seu</li>
</ul>

<h2>Propriedade Intelectual</h2>
<p>O nome, logo, design e conteúdo original do SlimPDF são de nossa propriedade. As ferramentas utilizam bibliotecas de código aberto, cada uma regida por suas respectivas licenças.</p>

<h2>Isenção de Garantias</h2>
<p>O SlimPDF é fornecido "como está" sem garantias de qualquer tipo. Não garantimos que o Serviço será ininterrupto ou livre de erros, ou que os resultados atenderão suas necessidades específicas.</p>

<h2>Limitação de Responsabilidade</h2>
<p>Na máxima extensão permitida por lei, o SlimPDF não será responsável por quaisquer danos diretos, indiretos, incidentais ou consequentes decorrentes do uso do Serviço.</p>

<h2>Contato</h2>
<p>Dúvidas sobre estes Termos? Entre em contato pelo e-mail <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
    },
    editorial: {
      home: {
        whyTitle: 'Por que Escolher o SlimPDF?',
        whyText: 'O SlimPDF oferece um conjunto completo de ferramentas gratuitas para trabalhar com PDFs e imagens. Diferente da maioria das ferramentas online que exigem upload de arquivos para servidores remotos, o SlimPDF processa tudo localmente no seu navegador. Isso significa resultados mais rápidos, zero risco à privacidade e sem limites de tamanho de arquivo.',
        privacyTitle: 'Privacidade por Design',
        privacyText: 'Cada arquivo que você processa com o SlimPDF permanece no seu dispositivo. Nossas ferramentas usam bibliotecas JavaScript do lado do cliente como pdf-lib e a Canvas API para realizar todas as operações diretamente no seu navegador. Nenhum arquivo é transmitido para um servidor. As ferramentas funcionam até offline após o carregamento da página.',
        howTitle: 'Como Funciona',
        howText: 'Usar o SlimPDF é simples: selecione uma ferramenta, arraste e solte seu arquivo, ajuste as configurações se necessário e baixe o resultado. Não há conta para criar, software para instalar ou assinatura para pagar. O SlimPDF funciona em qualquer navegador moderno em desktops, tablets e dispositivos móveis.',
        freeTitle: 'Grátis Para Sempre, Sem Pegadinhas',
        freeText: 'O SlimPDF é completamente gratuito sem custos ocultos. Não há marcas d\'água nos seus arquivos processados, sem limites diários de quantos arquivos você pode processar, e sem plano premium bloqueando recursos. Mantemos as ferramentas rápidas, confiáveis e acessíveis a todos.',
      },
      'compress-pdf': {
        heading: 'Tudo Sobre Compressão de PDF',
        sections: [
          { heading: 'Como a Compressão de PDF Funciona', text: 'Arquivos PDF podem conter texto, fontes, imagens, gráficos vetoriais, metadados e tabelas de referência interna. O compressor do SlimPDF reconstrói a estrutura interna do PDF do zero, copia todas as páginas para um novo documento limpo, usa compressão de fluxo de objetos e opcionalmente remove metadados. O resultado é um PDF mais leve que parece idêntico ao original.' },
          { heading: 'Por que o Tamanho do Arquivo Importa', text: 'PDFs grandes causam problemas em muitas situações do dia a dia. Provedores de e-mail limitam anexos a 10-25 MB. Formulários de upload em sites, candidaturas a emprego e portais governamentais frequentemente têm limites ainda mais rígidos. Comprimir seus PDFs os torna mais fáceis de compartilhar, enviar e armazenar.' },
          { heading: 'Privacidade Total com Processamento Local', text: 'A maioria das ferramentas online exige que você envie seu arquivo para um servidor remoto. Com o SlimPDF, todo o processo de compressão roda no seu navegador usando a biblioteca pdf-lib. Seu PDF é lido na memória local, processado, e o resultado fica disponível para download — tudo sem enviar um único byte para qualquer servidor.' },
          { heading: 'Escolhendo o Nível de Compressão Certo', text: 'O SlimPDF oferece três níveis de compressão. Baixo preserva todos os metadados. Médio aplica codificação de fluxo de objetos para um bom equilíbrio. Alto remove todos os metadados além da otimização estrutural completa, gerando a maior redução de tamanho. Para a maioria dos casos, a compressão média oferece o melhor custo-benefício.' },
        ],
        faq: [
          { question: 'Como funciona a compressão de PDF?', answer: 'O SlimPDF comprime seu PDF reconstruindo sua estrutura interna, removendo dados redundantes e usando fluxos de objetos. Tudo acontece diretamente no seu navegador — seu arquivo nunca é enviado para nenhum servidor.' },
          { question: 'Meu arquivo está seguro?', answer: 'Sim, 100%. Seu PDF nunca sai do seu navegador. Toda a compressão é realizada localmente usando JavaScript do lado do cliente.' },
          { question: 'Quanto posso reduzir o tamanho do meu PDF?', answer: 'Os resultados variam dependendo do conteúdo. Reduções típicas vão de 5% a 40%. O nível alto de compressão remove metadados para máxima economia.' },
          { question: 'Este compressor de PDF é gratuito?', answer: 'Sim, o SlimPDF é completamente gratuito sem necessidade de cadastro. Sem limites de arquivo, sem marcas d\'água e sem taxas ocultas.' },
        ],
      },
      'merge-pdf': {
        heading: 'Tudo Sobre Mesclagem de PDFs',
        sections: [
          { heading: 'Como a Mesclagem de PDF Funciona', text: 'O mesclador de PDF do SlimPDF cria um novo documento em branco e copia as páginas de cada um dos seus PDFs de origem, preservando o conteúdo, dimensões e formatação originais. A ferramenta usa a biblioteca pdf-lib para realizar este processo inteiramente no seu navegador.' },
          { heading: 'Quando Você Precisa Mesclar PDFs', text: 'Combinar documentos PDF é uma necessidade comum em muitos contextos: mesclar páginas digitalizadas, combinar capítulos de um relatório, consolidar faturas ou montar um portfólio de trabalhos. O SlimPDF permite mesclar PDFs instantaneamente e de graça.' },
          { heading: 'Privacidade e Segurança', text: 'Quando você mescla PDFs com o SlimPDF, seus documentos permanecem inteiramente no seu dispositivo. Diferente de ferramentas baseadas em servidor, o SlimPDF nunca transmite seus arquivos pela internet.' },
          { heading: 'Dicas para Melhores Resultados', text: 'Certifique-se de que seus arquivos PDF não estão protegidos por senha. Não há limite fixo no número de arquivos, mas mesclagens muito grandes podem ser limitadas pela memória disponível do seu dispositivo. Para melhor desempenho, feche outras abas do navegador.' },
        ],
        faq: [
          { question: 'Como mesclar múltiplos PDFs em um?', answer: 'Arraste e solte seus arquivos PDF no SlimPDF, organize na ordem desejada e clique em Unir. O PDF combinado é criado instantaneamente no seu navegador.' },
          { question: 'Existe limite de quantos PDFs posso mesclar?', answer: 'Não há limite fixo. Como todo o processamento acontece no navegador, a única restrição é a memória disponível do seu dispositivo.' },
          { question: 'Meus arquivos são enviados para um servidor?', answer: 'Não. O SlimPDF mescla PDFs inteiramente no seu navegador. Seus arquivos nunca saem do seu dispositivo.' },
          { question: 'Posso reordenar os arquivos antes de mesclar?', answer: 'Sim. Após adicionar seus arquivos PDF, você pode reordená-los usando as setas para cima e para baixo.' },
        ],
      },
      'compress-image': {
        heading: 'Tudo Sobre Compressão de Imagens',
        sections: [
          { heading: 'Como a Compressão de Imagens Funciona', text: 'O compressor de imagens do SlimPDF usa a Canvas API nativa do navegador para recodificar imagens no nível de qualidade escolhido. Ao diminuir a porcentagem de qualidade, o codificador descarta mais dados visuais, resultando em arquivos menores. JPEG e WebP são formatos com perda. Imagens PNG em configurações de alta qualidade são mantidas como PNG.' },
          { heading: 'Por que a Compressão de Imagens Importa', text: 'Imagens não otimizadas são uma das maiores causas de tempos lentos de carregamento de sites. Uma única foto não otimizada pode ter 5-10 MB, enquanto a versão comprimida pode ter apenas 200-500 KB. A compressão é essencial para desenvolvedores web, blogueiros, vendedores de e-commerce e qualquer pessoa que compartilha imagens online.' },
          { heading: 'Privacidade Total — Sem Upload para Servidores', text: 'Quando você comprime imagens com o SlimPDF, suas fotos e gráficos nunca saem do seu dispositivo. Cada operação de compressão roda localmente no seu navegador usando a Canvas API. Diferente da maioria dos compressores online, o SlimPDF garante que seus arquivos permanecem 100% privados.' },
          { heading: 'Encontrando o Equilíbrio de Qualidade Certo', text: 'O controle de qualidade vai de 1% a 100%. Para a maioria dos casos, uma configuração entre 60-80% fornece excelentes resultados — visualmente indistinguíveis do original para a maioria dos visualizadores, mas com tamanhos de arquivo significativamente menores. Para uso na web, 70-75% é geralmente o ponto ideal.' },
        ],
        faq: [
          { question: 'Como funciona a compressão de imagens?', answer: 'O SlimPDF usa a Canvas API do navegador para recodificar imagens no nível de qualidade escolhido. Diminuir a qualidade remove mais dados visuais, resultando em arquivos menores. Tudo é processado localmente.' },
          { question: 'Quais formatos de imagem posso comprimir?', answer: 'Você pode comprimir imagens JPEG, PNG e WebP. Imagens PNG em alta qualidade são mantidas como PNG; caso contrário, são convertidas para JPEG.' },
          { question: 'Minhas imagens são enviadas para um servidor?', answer: 'Não. Toda a compressão acontece inteiramente no seu navegador. Seus arquivos nunca são enviados para nenhum servidor.' },
          { question: 'Posso comprimir múltiplas imagens de uma vez?', answer: 'Sim. Adicione várias imagens e comprima todas de uma vez. Após a compressão, baixe individualmente ou todas de uma vez.' },
        ],
      },
      'resize-image': {
        heading: 'Tudo Sobre Redimensionamento de Imagens',
        sections: [
          { heading: 'Como o Redimensionamento Funciona', text: 'O redimensionador do SlimPDF usa a Canvas API do navegador para redesenhar sua imagem em novas dimensões. O bloqueio de proporção (ativado por padrão) garante escalonamento proporcional. Para proporções personalizadas, desbloqueie a restrição e insira dimensões livremente.' },
          { heading: 'Por que Redimensionar Importa', text: 'Imagens frequentemente precisam ser redimensionadas para diferentes propósitos. Plataformas de redes sociais têm requisitos específicos de dimensão. Sites precisam de imagens otimizadas que carreguem rapidamente. Redimensionar para as dimensões exatas evita desperdício de banda e armazenamento.' },
          { heading: 'Presets para Redes Sociais', text: 'O SlimPDF inclui presets para as plataformas mais populares: Instagram (posts, stories), Twitter/X (posts, cabeçalhos), Facebook (posts, capas) e LinkedIn (posts, banners). Basta clicar em um preset e redimensionar.' },
          { heading: 'Privacidade e Uso Offline', text: 'Como todas as ferramentas do SlimPDF, o redimensionador processa seus arquivos inteiramente no navegador. Suas imagens nunca são enviadas para nenhum servidor. A ferramenta funciona offline após o carregamento da página.' },
        ],
        faq: [
          { question: 'Como redimensionar uma imagem online?', answer: 'Envie sua imagem para o SlimPDF, insira a largura e altura desejadas (ou use um preset de rede social), escolha o formato de saída e clique em Redimensionar.' },
          { question: 'Posso manter a proporção ao redimensionar?', answer: 'Sim. O bloqueio de proporção está ativado por padrão. Ao mudar a largura, a altura se ajusta automaticamente.' },
          { question: 'Minha imagem é enviada para um servidor?', answer: 'Não. O SlimPDF redimensiona imagens inteiramente no seu navegador. Seus arquivos nunca saem do seu dispositivo.' },
          { question: 'Quais formatos de saída são suportados?', answer: 'Você pode exportar como JPEG, PNG ou WebP. Para JPEG e WebP, você também pode ajustar a qualidade.' },
        ],
      },
      'convert-image': {
        heading: 'Tudo Sobre Conversão de Formato de Imagem',
        sections: [
          { heading: 'Entendendo os Formatos de Imagem', text: 'Diferentes formatos servem diferentes propósitos. JPEG usa compressão com perda e é ideal para fotografias. PNG usa compressão sem perda e suporta transparência, perfeito para logos e ícones. WebP é um formato moderno que oferece tamanhos menores. BMP é um formato não comprimido usado principalmente em aplicações legadas.' },
          { heading: 'Quando Converter Entre Formatos', text: 'A conversão de formato é necessária em muitas situações: converter PNG para JPEG para reduzir tamanho para um site, converter WebP para PNG para compatibilidade com aplicações mais antigas, ou converter JPEG para PNG quando você precisa de suporte a transparência.' },
          { heading: 'Controle de Qualidade para Formatos com Perda', text: 'Ao converter para JPEG ou WebP, o SlimPDF oferece um controle de qualidade que permite controlar o equilíbrio entre tamanho de arquivo e qualidade visual. Para a maioria das conversões, 80-90% de qualidade fornece excelentes resultados.' },
          { heading: 'Privacidade e Processamento Local', text: 'Toda a conversão de formato acontece localmente no seu navegador usando a Canvas API. Suas imagens nunca são enviadas para nenhum servidor. A ferramenta funciona offline após o carregamento e suporta qualquer número de imagens.' },
        ],
        faq: [
          { question: 'Quais formatos de imagem posso converter?', answer: 'O SlimPDF suporta conversão entre JPEG, PNG, WebP e BMP. Basta selecionar o formato de destino e a ferramenta faz o resto.' },
          { question: 'Converter minha imagem reduz a qualidade?', answer: 'Para formatos com perda como JPEG e WebP, você controla a qualidade com um controle deslizante. PNG e BMP são sem perda.' },
          { question: 'Minhas imagens são enviadas para um servidor?', answer: 'Não. Toda a conversão é realizada inteiramente no seu navegador. Seus arquivos nunca saem do seu dispositivo.' },
          { question: 'Posso converter múltiplas imagens de uma vez?', answer: 'Sim. Adicione quantas imagens quiser e converta todas para o formato escolhido de uma vez.' },
        ],
      },
    },
  },

  es: {
    site: {
      title: 'SlimPDF — Herramientas Gratis de PDF e Imagen Online',
      description: 'Herramientas online gratuitas de PDF e imagen. Comprime, une, redimensiona y convierte archivos directamente en tu navegador. 100% privado.',
      heroTitle1: 'Herramientas Gratis de PDF e Imagen',
      heroTitle2: 'Sin Subida, 100% Privado',
      heroSubtitle: 'Comprime, une, redimensiona y convierte tus archivos directamente en tu navegador. Tus archivos nunca salen de tu dispositivo — completamente gratis y privado.',
      privacyBadge: 'Todo el procesamiento ocurre en tu navegador — los archivos nunca salen de tu dispositivo',
      useTool: 'Usar herramienta',
      privacyFooter: 'Tus archivos nunca salen de tu navegador',
      copyright: 'SlimPDF. Todos los derechos reservados.',
      pdfTools: 'Herramientas PDF',
      imageTools: 'Herramientas de Imagen',
      about: 'Acerca de',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Uso',
    },
    tools: {
      'compress-pdf': {
        title: 'Comprimir PDF',
        description: 'Reduce el tamaño de tu archivo PDF para compartir y subir fácilmente. 100% gratis y privado.',
        metaTitle: 'Comprimir PDF — Reduce el Tamaño del PDF Gratis',
        metaDescription: 'Reduce el tamaño de tu archivo PDF para compartir y subir fácilmente. 100% gratis y privado — los archivos nunca salen de tu navegador.',
        metaKeywords: ['comprimir pdf', 'reducir tamaño pdf', 'compresor de pdf', 'achicar pdf', 'pdf más pequeño'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        privacyNote: 'Los archivos se procesan localmente y nunca se suben',
        changeFile: 'Cambiar archivo',
        compressionLevel: 'Nivel de Compresión',
        low: 'Bajo',
        lowDesc: 'Mejor calidad',
        medium: 'Medio',
        mediumDesc: 'Equilibrado',
        high: 'Alto',
        highDesc: 'Menor tamaño',
        compressing: 'Comprimiendo...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al comprimir el PDF. El archivo puede estar corrupto o protegido con contraseña.',
        compressionComplete: '¡Compresión Completada!',
        original: 'Original',
        compressed: 'Comprimido',
        saved: 'Ahorro',
        compressBtn: 'Comprimir PDF',
        downloadBtn: 'Descargar PDF Comprimido',
        page: 'página',
        pages: 'páginas',
      },
      'merge-pdf': {
        title: 'Unir PDF',
        description: 'Combina múltiples archivos PDF en un solo documento. Reordena según necesites.',
        metaTitle: 'Unir PDF — Combina Archivos PDF Gratis',
        metaDescription: 'Combina múltiples archivos PDF en un solo documento. Arrastra para reordenar. 100% gratis y privado.',
        metaKeywords: ['unir pdf', 'combinar pdf', 'juntar pdf', 'fusionar pdf', 'mezclar pdf'],
        dropLabel: 'Arrastra tus archivos PDF aquí',
        dropSublabel: 'o haz clic para buscar — agrega múltiples archivos',
        privacyNote: 'Los archivos se procesan localmente y nunca se suben',
        filesCount: 'archivos',
        file: 'archivo',
        clearAll: 'Limpiar todo',
        merging: 'Uniendo PDFs...',
        errorInvalid: 'Por favor, selecciona archivos PDF válidos.',
        errorMinFiles: 'Por favor, agrega al menos 2 archivos PDF para unir.',
        errorFailed: 'Error al unir los PDFs. Uno o más archivos pueden estar corruptos o protegidos con contraseña.',
        mergeComplete: '¡Unión Completada!',
        mergedInfo: '{count} archivos unidos en un PDF ({size})',
        mergeBtn: 'Unir {count} PDFs',
        downloadBtn: 'Descargar PDF Unido',
      },
      'compress-image': {
        title: 'Comprimir Imágenes',
        description: 'Reduce el tamaño de archivos JPEG, PNG y WebP preservando la calidad visual.',
        metaTitle: 'Comprimir Imágenes — Reduce el Tamaño de Imágenes Gratis',
        metaDescription: 'Reduce el tamaño de archivos JPEG, PNG y WebP preservando la calidad visual. 100% gratis y privado.',
        metaKeywords: ['comprimir imagen', 'reducir tamaño imagen', 'compresor de imagen', 'comprimir jpeg', 'comprimir png'],
        dropLabel: 'Arrastra tus imágenes aquí',
        dropSublabel: 'JPEG, PNG o WebP — múltiples archivos soportados',
        privacyNote: 'Los archivos se procesan localmente y nunca se suben',
        quality: 'Calidad',
        smallerFile: 'Archivo más pequeño',
        betterQuality: 'Mejor calidad',
        compressing: 'Comprimiendo imágenes...',
        errorInvalid: 'Por favor, selecciona archivos de imagen válidos (JPEG, PNG, WebP).',
        errorFailed: 'Error al comprimir una o más imágenes.',
        compressBtn: 'Comprimir {count} Imagen',
        downloadBtn: 'Descargar',
        downloadAll: 'Descargar Todo',
        image: 'Imagen',
        images: 'Imágenes',
      },
      'resize-image': {
        title: 'Redimensionar Imagen',
        description: 'Redimensiona imágenes a dimensiones exactas con presets para redes sociales.',
        metaTitle: 'Redimensionar Imagen — Redimensiona Imágenes Gratis Online',
        metaDescription: 'Redimensiona imágenes a dimensiones exactas con presets para redes sociales. 100% gratis y privado.',
        metaKeywords: ['redimensionar imagen', 'redimensionador de imagen', 'cambiar tamaño imagen', 'tamaño imagen redes sociales'],
        dropLabel: 'Arrastra tu imagen aquí',
        dropSublabel: 'JPEG, PNG o WebP',
        privacyNote: 'Los archivos se procesan localmente y nunca se suben',
        changeFile: 'Cambiar',
        socialPresets: 'Presets para Redes Sociales',
        widthPx: 'Ancho (px)',
        heightPx: 'Alto (px)',
        format: 'Formato',
        quality: 'Calidad',
        preview: 'Vista previa',
        errorInvalid: 'Por favor, selecciona un archivo de imagen válido.',
        errorFailed: 'Error al redimensionar la imagen.',
        resizeBtn: 'Redimensionar Imagen',
        downloadBtn: 'Descargar Imagen Redimensionada',
        presets: [
          { label: 'Post de Instagram', w: 1080, h: 1080 },
          { label: 'Historia de Instagram', w: 1080, h: 1920 },
          { label: 'Post de Twitter', w: 1200, h: 675 },
          { label: 'Encabezado de Twitter', w: 1500, h: 500 },
          { label: 'Post de Facebook', w: 1200, h: 630 },
          { label: 'Portada de Facebook', w: 820, h: 312 },
          { label: 'Post de LinkedIn', w: 1200, h: 627 },
          { label: 'Banner de LinkedIn', w: 1584, h: 396 },
        ],
      },
      'convert-image': {
        title: 'Convertir Formato de Imagen',
        description: 'Convierte imágenes entre los formatos JPEG, PNG, WebP y BMP al instante.',
        metaTitle: 'Convertir Imagen — Cambia el Formato de Imagen Gratis',
        metaDescription: 'Convierte imágenes entre los formatos JPEG, PNG, WebP y BMP al instante. 100% gratis y privado.',
        metaKeywords: ['convertir imagen', 'conversor de imagen', 'png a jpg', 'webp a png', 'conversor de imagen gratis'],
        dropLabel: 'Arrastra tus imágenes aquí',
        dropSublabel: 'JPEG, PNG, WebP, BMP — conversión por lotes soportada',
        privacyNote: 'Los archivos se procesan localmente y nunca se suben',
        convertTo: 'Convertir a',
        quality: 'Calidad',
        converting: 'Convirtiendo imágenes...',
        errorInvalid: 'Por favor, selecciona archivos de imagen válidos.',
        errorFailed: 'Error al convertir una o más imágenes.',
        convertBtn: 'Convertir {count} Imagen',
        downloadBtn: 'Descargar',
        downloadAll: 'Descargar Todo',
        startOver: 'Empezar de nuevo',
        image: 'Imagen',
        images: 'Imágenes',
      },
    },
    pages: {
      about: {
        metaTitle: 'Acerca de SlimPDF — Herramientas Gratis de PDF e Imagen',
        metaDescription: 'Conoce SlimPDF, un conjunto gratuito de herramientas de PDF e imagen que procesa todo en tu navegador para total privacidad.',
        metaKeywords: ['acerca de slimpdf', 'herramientas pdf gratis', 'herramienta pdf privacidad', 'compresor pdf navegador'],
        title: 'Acerca de SlimPDF',
        content: `<h2>¿Qué es SlimPDF?</h2>
<p>SlimPDF es una colección gratuita de herramientas en línea para trabajar con documentos PDF e imágenes. Nuestras herramientas incluyen compresor de PDF, fusionador de PDF, compresor de imágenes, redimensionador de imágenes y conversor de formato. Todas son rápidas, fáciles de usar y completamente gratuitas — sin registro, sin marcas de agua, sin límites de tamaño.</p>

<h2>Nuestro Enfoque de Privacidad</h2>
<p><strong>Tus archivos nunca salen de tu dispositivo.</strong> Todo el procesamiento ocurre directamente en tu navegador usando JavaScript del lado del cliente. Ningún archivo se sube a ningún servidor.</p>

<h2>Cómo Funciona</h2>
<p>SlimPDF utiliza APIs modernas del navegador. Las operaciones de PDF son impulsadas por la biblioteca <strong>pdf-lib</strong>. Las operaciones de imagen usan la <strong>Canvas API</strong> nativa del navegador.</p>

<h2>Contacto</h2>
<p>¿Preguntas o sugerencias? Contáctanos en <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Política de Privacidad — SlimPDF',
        metaDescription: 'Política de privacidad de SlimPDF. Tus archivos nunca salen del navegador — todo el procesamiento se hace localmente.',
        metaKeywords: ['slimpdf privacidad', 'política de privacidad', 'protección de datos', 'herramienta pdf sin subida'],
        title: 'Política de Privacidad',
        content: `<p><em>Última actualización: 15 de marzo de 2026</em></p>

<h2>Resumen</h2>
<p>SlimPDF está comprometido con proteger tu privacidad. Esta Política explica cómo manejamos tu información al usar <strong>slimpdf.org</strong>.</p>

<h2>Procesamiento de Archivos</h2>
<p><strong>Tus archivos nunca salen de tu dispositivo.</strong> Todo el procesamiento ocurre en tu navegador. No tenemos acceso a ningún archivo que proceses.</p>

<h2>Información que Recopilamos</h2>
<p>No recopilamos información personal. Usamos Google AdSense para mostrar anuncios. Google puede usar cookies para publicidad personalizada.</p>

<h2>Cookies</h2>
<p>SlimPDF solo usa localStorage para recordar tu preferencia de modo oscuro/claro.</p>

<h2>Contacto</h2>
<p>¿Preguntas? Contáctanos en <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Términos de Uso — SlimPDF',
        metaDescription: 'Términos de uso de SlimPDF. Comprende los términos y condiciones para usar nuestras herramientas gratuitas.',
        metaKeywords: ['slimpdf términos', 'términos de uso', 'términos de servicio', 'política de uso'],
        title: 'Términos de Uso',
        content: `<p><em>Última actualización: 15 de marzo de 2026</em></p>

<h2>Aceptación de los Términos</h2>
<p>Al acceder y usar SlimPDF, disponible en <strong>slimpdf.org</strong>, aceptas estos Términos de Uso.</p>

<h2>Descripción del Servicio</h2>
<p>SlimPDF proporciona herramientas en línea gratuitas para procesamiento de PDF e imágenes. Todo se procesa localmente en tu navegador.</p>

<h2>Uso del Servicio</h2>
<p>Puedes usar SlimPDF para fines personales y comerciales. No debes usar el Servicio para fines ilegales ni intentar interferir con su funcionamiento.</p>

<h2>Exención de Garantías</h2>
<p>SlimPDF se proporciona "tal cual" sin garantías de ningún tipo.</p>

<h2>Contacto</h2>
<p>¿Preguntas? Contáctanos en <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
    },
    editorial: {
      home: {
        whyTitle: '¿Por qué Elegir SlimPDF?',
        whyText: 'SlimPDF ofrece un conjunto completo de herramientas gratuitas para trabajar con PDFs e imágenes. A diferencia de la mayoría de las herramientas en línea que requieren subir archivos a servidores remotos, SlimPDF procesa todo localmente en tu navegador. Esto significa resultados más rápidos, cero riesgo de privacidad y sin límites de tamaño.',
        privacyTitle: 'Privacidad por Diseño',
        privacyText: 'Cada archivo que procesas con SlimPDF permanece en tu dispositivo. Nuestras herramientas usan bibliotecas JavaScript del lado del cliente como pdf-lib y la Canvas API para realizar todas las operaciones directamente en tu navegador. Ningún archivo se transmite a un servidor.',
        howTitle: 'Cómo Funciona',
        howText: 'Usar SlimPDF es simple: selecciona una herramienta, arrastra y suelta tu archivo, ajusta las configuraciones y descarga el resultado. No hay cuenta que crear, software que instalar ni suscripción que pagar.',
        freeTitle: 'Gratis Para Siempre, Sin Compromisos',
        freeText: 'SlimPDF es completamente gratuito sin costos ocultos. No hay marcas de agua, sin límites diarios y sin plan premium. Mantenemos las herramientas rápidas, confiables y accesibles para todos.',
      },
      'compress-pdf': {
        heading: 'Todo Sobre la Compresión de PDF',
        sections: [
          { heading: 'Cómo Funciona la Compresión', text: 'El compresor de SlimPDF reconstruye la estructura interna del PDF, elimina datos redundantes y usa compresión de flujo de objetos. El resultado es un PDF más ligero que se ve idéntico al original. Todo ocurre en tu navegador.' },
          { heading: 'Por qué Importa el Tamaño', text: 'Los PDF grandes causan problemas al compartir por correo electrónico, subir a sitios web o almacenar. La compresión los hace más fáciles de manejar sin sacrificar calidad.' },
          { heading: 'Privacidad Total', text: 'Todo el proceso de compresión se ejecuta en tu navegador usando la biblioteca pdf-lib. Tu PDF nunca se envía a ningún servidor.' },
        ],
        faq: [
          { question: '¿Cómo funciona la compresión de PDF?', answer: 'SlimPDF comprime tu PDF reconstruyendo su estructura interna y usando flujos de objetos. Todo ocurre en tu navegador.' },
          { question: '¿Mi archivo está seguro?', answer: 'Sí, 100%. Tu PDF nunca sale de tu navegador.' },
          { question: '¿Este compresor es gratuito?', answer: 'Sí, completamente gratuito sin registro necesario.' },
        ],
      },
      'merge-pdf': {
        heading: 'Todo Sobre la Fusión de PDFs',
        sections: [
          { heading: 'Cómo Funciona', text: 'El fusionador crea un nuevo documento y copia las páginas de cada PDF fuente, preservando contenido y formato original. Todo se procesa en tu navegador.' },
          { heading: 'Privacidad', text: 'Tus documentos permanecen en tu dispositivo. SlimPDF nunca transmite tus archivos por internet.' },
        ],
        faq: [
          { question: '¿Cómo fusionar múltiples PDFs?', answer: 'Arrastra y suelta tus archivos, ordénalos y haz clic en Unir.' },
          { question: '¿Mis archivos se suben a un servidor?', answer: 'No. Todo se procesa en tu navegador.' },
        ],
      },
      'compress-image': {
        heading: 'Todo Sobre la Compresión de Imágenes',
        sections: [
          { heading: 'Cómo Funciona', text: 'El compresor usa la Canvas API del navegador para recodificar imágenes al nivel de calidad elegido. JPEG y WebP son formatos con pérdida. PNG en alta calidad se mantiene como PNG.' },
          { heading: 'Privacidad', text: 'Tus imágenes nunca salen de tu dispositivo. Todo se procesa localmente en tu navegador.' },
        ],
        faq: [
          { question: '¿Cómo funciona la compresión?', answer: 'SlimPDF usa la Canvas API para recodificar imágenes. Todo es local.' },
          { question: '¿Mis imágenes se suben a un servidor?', answer: 'No. Todo ocurre en tu navegador.' },
        ],
      },
      'resize-image': {
        heading: 'Todo Sobre el Redimensionamiento de Imágenes',
        sections: [
          { heading: 'Cómo Funciona', text: 'El redimensionador usa la Canvas API para redibujar tu imagen en nuevas dimensiones con bloqueo de proporción opcional.' },
          { heading: 'Presets para Redes Sociales', text: 'Incluye presets para Instagram, Twitter/X, Facebook y LinkedIn.' },
        ],
        faq: [
          { question: '¿Cómo redimensionar una imagen?', answer: 'Sube tu imagen, ingresa dimensiones o usa un preset, y haz clic en Redimensionar.' },
          { question: '¿Mi imagen se sube a un servidor?', answer: 'No. Todo se procesa en tu navegador.' },
        ],
      },
      'convert-image': {
        heading: 'Todo Sobre la Conversión de Formato de Imagen',
        sections: [
          { heading: 'Formatos Soportados', text: 'SlimPDF soporta conversión entre JPEG, PNG, WebP y BMP. Para formatos con pérdida, un control de calidad permite ajustar el equilibrio.' },
          { heading: 'Privacidad', text: 'Toda la conversión ocurre localmente en tu navegador. Tus imágenes nunca se envían a ningún servidor.' },
        ],
        faq: [
          { question: '¿Qué formatos puedo convertir?', answer: 'JPEG, PNG, WebP y BMP.' },
          { question: '¿Mis imágenes se suben a un servidor?', answer: 'No. Todo se procesa en tu navegador.' },
        ],
      },
    },
  },

  de: {
    site: {
      title: 'SlimPDF — Kostenlose PDF- & Bild-Tools Online',
      description: 'Kostenlose Online-PDF- und Bild-Tools. Komprimieren, zusammenführen, skalieren und konvertieren Sie Dateien direkt in Ihrem Browser. 100% privat.',
      heroTitle1: 'Kostenlose PDF- & Bild-Tools',
      heroTitle2: 'Kein Upload, 100% Privat',
      heroSubtitle: 'Komprimieren, zusammenführen, skalieren und konvertieren Sie Ihre Dateien direkt im Browser. Ihre Dateien verlassen niemals Ihr Gerät — völlig kostenlos und privat.',
      privacyBadge: 'Alle Verarbeitung findet in Ihrem Browser statt — Dateien verlassen niemals Ihr Gerät',
      useTool: 'Tool verwenden',
      privacyFooter: 'Ihre Dateien verlassen niemals Ihren Browser',
      copyright: 'SlimPDF. Alle Rechte vorbehalten.',
      pdfTools: 'PDF-Tools',
      imageTools: 'Bild-Tools',
      about: 'Über uns',
      privacy: 'Datenschutzerklärung',
      terms: 'Nutzungsbedingungen',
    },
    tools: {
      'compress-pdf': {
        title: 'PDF komprimieren',
        description: 'Reduzieren Sie die Dateigröße Ihres PDFs zum einfachen Teilen und Hochladen. 100% kostenlos und privat.',
        metaTitle: 'PDF komprimieren — PDF-Dateigröße kostenlos reduzieren',
        metaDescription: 'Reduzieren Sie die Dateigröße Ihres PDFs zum einfachen Teilen und Hochladen. 100% kostenlos und privat — Dateien verlassen niemals Ihren Browser.',
        metaKeywords: ['pdf komprimieren', 'pdf verkleinern', 'pdf kompressor', 'pdf größe reduzieren', 'pdf kleiner machen'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        privacyNote: 'Dateien werden lokal verarbeitet und nie hochgeladen',
        changeFile: 'Datei ändern',
        compressionLevel: 'Komprimierungsstufe',
        low: 'Niedrig',
        lowDesc: 'Bessere Qualität',
        medium: 'Mittel',
        mediumDesc: 'Ausgewogen',
        high: 'Hoch',
        highDesc: 'Kleinere Größe',
        compressing: 'Komprimiere...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Komprimierung fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        compressionComplete: 'Komprimierung abgeschlossen!',
        original: 'Original',
        compressed: 'Komprimiert',
        saved: 'Gespart',
        compressBtn: 'PDF komprimieren',
        downloadBtn: 'Komprimiertes PDF herunterladen',
        page: 'Seite',
        pages: 'Seiten',
      },
      'merge-pdf': {
        title: 'PDF zusammenführen',
        description: 'Kombinieren Sie mehrere PDF-Dateien zu einem Dokument. Ordnen Sie nach Bedarf um.',
        metaTitle: 'PDF zusammenführen — PDF-Dateien kostenlos kombinieren',
        metaDescription: 'Kombinieren Sie mehrere PDF-Dateien zu einem Dokument. Ziehen zum Umordnen. 100% kostenlos und privat.',
        metaKeywords: ['pdf zusammenführen', 'pdf kombinieren', 'pdf verbinden', 'pdf merger', 'pdf zusammenfügen'],
        dropLabel: 'PDF-Dateien hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen — mehrere Dateien hinzufügen',
        privacyNote: 'Dateien werden lokal verarbeitet und nie hochgeladen',
        filesCount: 'Dateien',
        file: 'Datei',
        clearAll: 'Alles löschen',
        merging: 'PDFs werden zusammengeführt...',
        errorInvalid: 'Bitte wählen Sie gültige PDF-Dateien.',
        errorMinFiles: 'Bitte fügen Sie mindestens 2 PDF-Dateien hinzu.',
        errorFailed: 'Zusammenführen fehlgeschlagen. Eine oder mehrere Dateien sind möglicherweise beschädigt oder passwortgeschützt.',
        mergeComplete: 'Zusammenführen abgeschlossen!',
        mergedInfo: '{count} Dateien zu einem PDF zusammengeführt ({size})',
        mergeBtn: '{count} PDFs zusammenführen',
        downloadBtn: 'Zusammengeführtes PDF herunterladen',
      },
      'compress-image': {
        title: 'Bilder komprimieren',
        description: 'Reduzieren Sie die Dateigröße von JPEG, PNG und WebP bei erhaltener visueller Qualität.',
        metaTitle: 'Bilder komprimieren — Bildgröße kostenlos reduzieren',
        metaDescription: 'Reduzieren Sie die Dateigröße von JPEG, PNG und WebP bei erhaltener visueller Qualität. 100% kostenlos und privat.',
        metaKeywords: ['bild komprimieren', 'bildgröße reduzieren', 'bildkompressor', 'jpeg komprimieren', 'png komprimieren'],
        dropLabel: 'Bilder hier ablegen',
        dropSublabel: 'JPEG, PNG oder WebP — mehrere Dateien unterstützt',
        privacyNote: 'Dateien werden lokal verarbeitet und nie hochgeladen',
        quality: 'Qualität',
        smallerFile: 'Kleinere Datei',
        betterQuality: 'Bessere Qualität',
        compressing: 'Bilder werden komprimiert...',
        errorInvalid: 'Bitte wählen Sie gültige Bilddateien (JPEG, PNG, WebP).',
        errorFailed: 'Komprimierung eines oder mehrerer Bilder fehlgeschlagen.',
        compressBtn: '{count} Bild komprimieren',
        downloadBtn: 'Herunterladen',
        downloadAll: 'Alle herunterladen',
        image: 'Bild',
        images: 'Bilder',
      },
      'resize-image': {
        title: 'Bild skalieren',
        description: 'Skalieren Sie Bilder auf exakte Abmessungen mit Vorlagen für Social-Media-Plattformen.',
        metaTitle: 'Bild skalieren — Bilder kostenlos online skalieren',
        metaDescription: 'Skalieren Sie Bilder auf exakte Abmessungen mit Vorlagen für Social-Media-Plattformen. 100% kostenlos und privat.',
        metaKeywords: ['bild skalieren', 'bildgröße ändern', 'foto skalieren', 'social media bildgröße', 'bild verkleinern'],
        dropLabel: 'Bild hier ablegen',
        dropSublabel: 'JPEG, PNG oder WebP',
        privacyNote: 'Dateien werden lokal verarbeitet und nie hochgeladen',
        changeFile: 'Ändern',
        socialPresets: 'Social-Media-Vorlagen',
        widthPx: 'Breite (px)',
        heightPx: 'Höhe (px)',
        format: 'Format',
        quality: 'Qualität',
        preview: 'Vorschau',
        errorInvalid: 'Bitte wählen Sie eine gültige Bilddatei.',
        errorFailed: 'Bildskalierung fehlgeschlagen.',
        resizeBtn: 'Bild skalieren',
        downloadBtn: 'Skaliertes Bild herunterladen',
        presets: [
          { label: 'Instagram-Beitrag', w: 1080, h: 1080 },
          { label: 'Instagram-Story', w: 1080, h: 1920 },
          { label: 'Twitter-Beitrag', w: 1200, h: 675 },
          { label: 'Twitter-Header', w: 1500, h: 500 },
          { label: 'Facebook-Beitrag', w: 1200, h: 630 },
          { label: 'Facebook-Cover', w: 820, h: 312 },
          { label: 'LinkedIn-Beitrag', w: 1200, h: 627 },
          { label: 'LinkedIn-Banner', w: 1584, h: 396 },
        ],
      },
      'convert-image': {
        title: 'Bildformat konvertieren',
        description: 'Konvertieren Sie Bilder sofort zwischen JPEG, PNG, WebP und BMP.',
        metaTitle: 'Bild konvertieren — Bildformat kostenlos ändern',
        metaDescription: 'Konvertieren Sie Bilder sofort zwischen JPEG, PNG, WebP und BMP. 100% kostenlos und privat.',
        metaKeywords: ['bild konvertieren', 'bildkonverter', 'png zu jpg', 'webp zu png', 'kostenloser bildkonverter'],
        dropLabel: 'Bilder hier ablegen',
        dropSublabel: 'JPEG, PNG, WebP, BMP — Stapelkonvertierung unterstützt',
        privacyNote: 'Dateien werden lokal verarbeitet und nie hochgeladen',
        convertTo: 'Konvertieren zu',
        quality: 'Qualität',
        converting: 'Bilder werden konvertiert...',
        errorInvalid: 'Bitte wählen Sie gültige Bilddateien.',
        errorFailed: 'Konvertierung eines oder mehrerer Bilder fehlgeschlagen.',
        convertBtn: '{count} Bild konvertieren',
        downloadBtn: 'Herunterladen',
        downloadAll: 'Alle herunterladen',
        startOver: 'Neu beginnen',
        image: 'Bild',
        images: 'Bilder',
      },
    },
    pages: {
      about: {
        metaTitle: 'Über SlimPDF — Kostenlose PDF- & Bild-Tools',
        metaDescription: 'Erfahren Sie mehr über SlimPDF, eine kostenlose Suite von PDF- und Bild-Tools, die alles in Ihrem Browser verarbeitet.',
        metaKeywords: ['über slimpdf', 'kostenlose pdf-tools', 'pdf-tool datenschutz', 'browser pdf-kompressor'],
        title: 'Über SlimPDF',
        content: `<h2>Was ist SlimPDF?</h2>
<p>SlimPDF ist eine kostenlose Sammlung von Online-Tools für die Arbeit mit PDF-Dokumenten und Bildern. Unsere Tools umfassen PDF-Kompressor, PDF-Zusammenführung, Bildkompressor, Bildskalierer und Bildformat-Konverter. Alle Tools sind schnell, einfach zu bedienen und völlig kostenlos — keine Anmeldung, keine Wasserzeichen, keine Dateigrößenbeschränkungen.</p>

<h2>Unser Datenschutz-Ansatz</h2>
<p><strong>Ihre Dateien verlassen niemals Ihr Gerät.</strong> Die gesamte Verarbeitung erfolgt direkt in Ihrem Webbrowser mit clientseitiger JavaScript-Technologie.</p>

<h2>Wie es funktioniert</h2>
<p>SlimPDF nutzt moderne Browser-APIs. PDF-Operationen werden von der <strong>pdf-lib</strong>-Bibliothek angetrieben. Bildoperationen verwenden die native <strong>Canvas API</strong> des Browsers.</p>

<h2>Kontakt</h2>
<p>Fragen oder Anregungen? Kontaktieren Sie uns unter <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Datenschutzerklärung — SlimPDF',
        metaDescription: 'SlimPDF Datenschutzerklärung. Ihre Dateien verlassen niemals Ihren Browser — alle Verarbeitung erfolgt clientseitig.',
        metaKeywords: ['slimpdf datenschutz', 'datenschutzerklärung', 'datenschutz', 'pdf-tool ohne upload'],
        title: 'Datenschutzerklärung',
        content: `<p><em>Letzte Aktualisierung: 15. März 2026</em></p>

<h2>Übersicht</h2>
<p>SlimPDF ist dem Schutz Ihrer Privatsphäre verpflichtet. Diese Datenschutzerklärung erläutert, wie wir mit Ihren Informationen umgehen.</p>

<h2>Dateiverarbeitung</h2>
<p><strong>Ihre Dateien verlassen niemals Ihr Gerät.</strong> Die gesamte PDF- und Bildverarbeitung erfolgt vollständig in Ihrem Webbrowser. Keine Dateien werden auf unsere oder Drittanbieter-Server hochgeladen.</p>

<h2>Erhobene Informationen</h2>
<p>Wir erheben keine personenbezogenen Daten. Wir verwenden Google AdSense für Werbung. Google kann Cookies für personalisierte Werbung verwenden.</p>

<h2>Kontakt</h2>
<p>Fragen? Kontaktieren Sie uns unter <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Nutzungsbedingungen — SlimPDF',
        metaDescription: 'SlimPDF Nutzungsbedingungen. Verstehen Sie die Bedingungen für die Nutzung unserer kostenlosen PDF- und Bild-Tools.',
        metaKeywords: ['slimpdf nutzungsbedingungen', 'nutzungsbedingungen', 'agb', 'nutzungsrichtlinie'],
        title: 'Nutzungsbedingungen',
        content: `<p><em>Letzte Aktualisierung: 15. März 2026</em></p>

<h2>Annahme der Bedingungen</h2>
<p>Durch den Zugriff auf SlimPDF, verfügbar unter <strong>slimpdf.org</strong>, stimmen Sie diesen Nutzungsbedingungen zu.</p>

<h2>Beschreibung des Dienstes</h2>
<p>SlimPDF bietet kostenlose Online-Tools zur Verarbeitung von PDF-Dokumenten und Bildern. Alle Verarbeitung erfolgt lokal in Ihrem Browser.</p>

<h2>Haftungsausschluss</h2>
<p>SlimPDF wird "wie besehen" ohne Gewährleistungen jeglicher Art bereitgestellt.</p>

<h2>Kontakt</h2>
<p>Fragen? Kontaktieren Sie uns unter <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
    },
    editorial: {
      home: {
        whyTitle: 'Warum SlimPDF wählen?',
        whyText: 'SlimPDF bietet eine komplette Suite kostenloser Tools für die Arbeit mit PDFs und Bildern. Anders als die meisten Online-Tools, die das Hochladen von Dateien auf Remote-Server erfordern, verarbeitet SlimPDF alles lokal in Ihrem Browser. Das bedeutet schnellere Ergebnisse, kein Datenschutzrisiko und keine Dateigrößenbeschränkungen.',
        privacyTitle: 'Datenschutz durch Design',
        privacyText: 'Jede Datei, die Sie mit SlimPDF verarbeiten, bleibt auf Ihrem Gerät. Unsere Tools verwenden clientseitige JavaScript-Bibliotheken wie pdf-lib und die Canvas API, um alle Operationen direkt in Ihrem Browser durchzuführen. Keine Dateien werden jemals an einen Server übertragen.',
        howTitle: 'Wie es funktioniert',
        howText: 'Die Nutzung von SlimPDF ist einfach: Wählen Sie ein Tool, ziehen Sie Ihre Datei per Drag & Drop, passen Sie die Einstellungen an und laden Sie das Ergebnis herunter. Kein Konto erforderlich, keine Software zu installieren, kein Abonnement zu bezahlen.',
        freeTitle: 'Für immer kostenlos, ohne Haken',
        freeText: 'SlimPDF ist völlig kostenlos ohne versteckte Kosten. Keine Wasserzeichen, keine täglichen Limits und kein Premium-Plan. Wir halten die Tools schnell, zuverlässig und für alle zugänglich.',
      },
      'compress-pdf': {
        heading: 'Alles über PDF-Komprimierung',
        sections: [
          { heading: 'Wie die Komprimierung funktioniert', text: 'Der SlimPDF-Kompressor baut die interne Struktur des PDFs neu auf, entfernt redundante Daten und verwendet Objekt-Stream-Komprimierung. Das Ergebnis ist ein schlankeres PDF, das identisch zum Original aussieht.' },
          { heading: 'Warum die Dateigröße wichtig ist', text: 'Große PDFs verursachen Probleme beim Teilen per E-Mail, Hochladen auf Websites oder Speichern. Komprimierung macht sie einfacher zu handhaben.' },
          { heading: 'Vollständiger Datenschutz', text: 'Der gesamte Komprimierungsprozess läuft in Ihrem Browser mit der pdf-lib-Bibliothek. Ihr PDF wird niemals an einen Server gesendet.' },
        ],
        faq: [
          { question: 'Wie funktioniert die PDF-Komprimierung?', answer: 'SlimPDF komprimiert Ihr PDF durch Neuaufbau der internen Struktur. Alles geschieht in Ihrem Browser.' },
          { question: 'Ist meine Datei sicher?', answer: 'Ja, 100%. Ihr PDF verlässt niemals Ihren Browser.' },
          { question: 'Ist dieser Kompressor kostenlos?', answer: 'Ja, völlig kostenlos ohne Anmeldung.' },
        ],
      },
      'merge-pdf': {
        heading: 'Alles über PDF-Zusammenführung',
        sections: [
          { heading: 'Wie es funktioniert', text: 'Der Zusammenführer erstellt ein neues Dokument und kopiert die Seiten aus jeder Quell-PDF, wobei Inhalt und Formatierung erhalten bleiben.' },
          { heading: 'Datenschutz', text: 'Ihre Dokumente bleiben auf Ihrem Gerät. SlimPDF überträgt niemals Ihre Dateien über das Internet.' },
        ],
        faq: [
          { question: 'Wie führe ich mehrere PDFs zusammen?', answer: 'Ziehen Sie Ihre Dateien per Drag & Drop, ordnen Sie sie an und klicken Sie auf Zusammenführen.' },
          { question: 'Werden meine Dateien auf einen Server hochgeladen?', answer: 'Nein. Alles wird in Ihrem Browser verarbeitet.' },
        ],
      },
      'compress-image': {
        heading: 'Alles über Bildkomprimierung',
        sections: [
          { heading: 'Wie es funktioniert', text: 'Der Kompressor verwendet die Canvas API des Browsers, um Bilder mit dem gewählten Qualitätsniveau neu zu kodieren.' },
          { heading: 'Datenschutz', text: 'Ihre Bilder verlassen niemals Ihr Gerät. Alles wird lokal in Ihrem Browser verarbeitet.' },
        ],
        faq: [
          { question: 'Wie funktioniert die Komprimierung?', answer: 'SlimPDF verwendet die Canvas API. Alles ist lokal.' },
          { question: 'Werden meine Bilder hochgeladen?', answer: 'Nein. Alles geschieht in Ihrem Browser.' },
        ],
      },
      'resize-image': {
        heading: 'Alles über Bildskalierung',
        sections: [
          { heading: 'Wie es funktioniert', text: 'Der Skalierer verwendet die Canvas API, um Ihr Bild in neuen Dimensionen neu zu zeichnen, mit optionaler Seitenverhältnis-Sperre.' },
          { heading: 'Social-Media-Vorlagen', text: 'Enthält Vorlagen für Instagram, Twitter/X, Facebook und LinkedIn.' },
        ],
        faq: [
          { question: 'Wie skaliere ich ein Bild?', answer: 'Laden Sie Ihr Bild hoch, geben Sie Abmessungen ein oder verwenden Sie eine Vorlage, und klicken Sie auf Skalieren.' },
          { question: 'Wird mein Bild hochgeladen?', answer: 'Nein. Alles wird in Ihrem Browser verarbeitet.' },
        ],
      },
      'convert-image': {
        heading: 'Alles über Bildformat-Konvertierung',
        sections: [
          { heading: 'Unterstützte Formate', text: 'SlimPDF unterstützt Konvertierung zwischen JPEG, PNG, WebP und BMP.' },
          { heading: 'Datenschutz', text: 'Alle Konvertierung erfolgt lokal in Ihrem Browser. Ihre Bilder werden niemals an einen Server gesendet.' },
        ],
        faq: [
          { question: 'Welche Formate kann ich konvertieren?', answer: 'JPEG, PNG, WebP und BMP.' },
          { question: 'Werden meine Bilder hochgeladen?', answer: 'Nein. Alles wird in Ihrem Browser verarbeitet.' },
        ],
      },
    },
  },

  fr: {
    site: {
      title: 'SlimPDF — Outils PDF et Image Gratuits en Ligne',
      description: 'Outils PDF et image gratuits en ligne. Compressez, fusionnez, redimensionnez et convertissez vos fichiers directement dans votre navigateur. 100% privé.',
      heroTitle1: 'Outils PDF et Image Gratuits',
      heroTitle2: 'Sans Téléchargement, 100% Privé',
      heroSubtitle: 'Compressez, fusionnez, redimensionnez et convertissez vos fichiers directement dans votre navigateur. Vos fichiers ne quittent jamais votre appareil — entièrement gratuit et privé.',
      privacyBadge: 'Tout le traitement se fait dans votre navigateur — les fichiers ne quittent jamais votre appareil',
      useTool: 'Utiliser l\'outil',
      privacyFooter: 'Vos fichiers ne quittent jamais votre navigateur',
      copyright: 'SlimPDF. Tous droits réservés.',
      pdfTools: 'Outils PDF',
      imageTools: 'Outils Image',
      about: 'À propos',
      privacy: 'Politique de confidentialité',
      terms: 'Conditions d\'utilisation',
    },
    tools: {
      'compress-pdf': {
        title: 'Compresser PDF',
        description: 'Réduisez la taille de votre fichier PDF pour un partage et un téléchargement faciles. 100% gratuit et privé.',
        metaTitle: 'Compresser PDF — Réduire la Taille du PDF Gratuitement',
        metaDescription: 'Réduisez la taille de votre fichier PDF pour un partage et un téléchargement faciles. 100% gratuit et privé — les fichiers ne quittent jamais votre navigateur.',
        metaKeywords: ['compresser pdf', 'réduire taille pdf', 'compresseur pdf', 'diminuer pdf', 'pdf plus petit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        privacyNote: 'Les fichiers sont traités localement et jamais téléchargés',
        changeFile: 'Changer de fichier',
        compressionLevel: 'Niveau de compression',
        low: 'Bas',
        lowDesc: 'Meilleure qualité',
        medium: 'Moyen',
        mediumDesc: 'Équilibré',
        high: 'Élevé',
        highDesc: 'Plus petit',
        compressing: 'Compression...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la compression du PDF. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        compressionComplete: 'Compression terminée !',
        original: 'Original',
        compressed: 'Compressé',
        saved: 'Économisé',
        compressBtn: 'Compresser PDF',
        downloadBtn: 'Télécharger le PDF compressé',
        page: 'page',
        pages: 'pages',
      },
      'merge-pdf': {
        title: 'Fusionner PDF',
        description: 'Combinez plusieurs fichiers PDF en un seul document. Réordonnez selon vos besoins.',
        metaTitle: 'Fusionner PDF — Combiner des Fichiers PDF Gratuitement',
        metaDescription: 'Combinez plusieurs fichiers PDF en un seul document. Glissez pour réordonner. 100% gratuit et privé.',
        metaKeywords: ['fusionner pdf', 'combiner pdf', 'joindre pdf', 'regrouper pdf', 'assembler pdf'],
        dropLabel: 'Déposez vos fichiers PDF ici',
        dropSublabel: 'ou cliquez pour parcourir — ajoutez plusieurs fichiers',
        privacyNote: 'Les fichiers sont traités localement et jamais téléchargés',
        filesCount: 'fichiers',
        file: 'fichier',
        clearAll: 'Tout effacer',
        merging: 'Fusion des PDFs...',
        errorInvalid: 'Veuillez sélectionner des fichiers PDF valides.',
        errorMinFiles: 'Veuillez ajouter au moins 2 fichiers PDF à fusionner.',
        errorFailed: 'Échec de la fusion des PDFs. Un ou plusieurs fichiers sont peut-être corrompus ou protégés par mot de passe.',
        mergeComplete: 'Fusion terminée !',
        mergedInfo: '{count} fichiers fusionnés en un PDF ({size})',
        mergeBtn: 'Fusionner {count} PDFs',
        downloadBtn: 'Télécharger le PDF fusionné',
      },
      'compress-image': {
        title: 'Compresser Images',
        description: 'Réduisez la taille des fichiers JPEG, PNG et WebP tout en préservant la qualité visuelle.',
        metaTitle: 'Compresser Images — Réduire la Taille des Images Gratuitement',
        metaDescription: 'Réduisez la taille des fichiers JPEG, PNG et WebP tout en préservant la qualité visuelle. 100% gratuit et privé.',
        metaKeywords: ['compresser image', 'réduire taille image', 'compresseur image', 'compresser jpeg', 'compresser png'],
        dropLabel: 'Déposez vos images ici',
        dropSublabel: 'JPEG, PNG ou WebP — plusieurs fichiers supportés',
        privacyNote: 'Les fichiers sont traités localement et jamais téléchargés',
        quality: 'Qualité',
        smallerFile: 'Fichier plus petit',
        betterQuality: 'Meilleure qualité',
        compressing: 'Compression des images...',
        errorInvalid: 'Veuillez sélectionner des fichiers image valides (JPEG, PNG, WebP).',
        errorFailed: 'Échec de la compression d\'une ou plusieurs images.',
        compressBtn: 'Compresser {count} Image',
        downloadBtn: 'Télécharger',
        downloadAll: 'Tout télécharger',
        image: 'Image',
        images: 'Images',
      },
      'resize-image': {
        title: 'Redimensionner Image',
        description: 'Redimensionnez les images aux dimensions exactes avec des préréglages pour les réseaux sociaux.',
        metaTitle: 'Redimensionner Image — Redimensionner des Images Gratuitement',
        metaDescription: 'Redimensionnez les images aux dimensions exactes avec des préréglages pour les réseaux sociaux. 100% gratuit et privé.',
        metaKeywords: ['redimensionner image', 'redimensionneur image', 'changer taille image', 'taille image réseaux sociaux'],
        dropLabel: 'Déposez votre image ici',
        dropSublabel: 'JPEG, PNG ou WebP',
        privacyNote: 'Les fichiers sont traités localement et jamais téléchargés',
        changeFile: 'Changer',
        socialPresets: 'Préréglages Réseaux Sociaux',
        widthPx: 'Largeur (px)',
        heightPx: 'Hauteur (px)',
        format: 'Format',
        quality: 'Qualité',
        preview: 'Aperçu',
        errorInvalid: 'Veuillez sélectionner un fichier image valide.',
        errorFailed: 'Échec du redimensionnement de l\'image.',
        resizeBtn: 'Redimensionner Image',
        downloadBtn: 'Télécharger l\'image redimensionnée',
        presets: [
          { label: 'Post Instagram', w: 1080, h: 1080 },
          { label: 'Story Instagram', w: 1080, h: 1920 },
          { label: 'Post Twitter', w: 1200, h: 675 },
          { label: 'En-tête Twitter', w: 1500, h: 500 },
          { label: 'Post Facebook', w: 1200, h: 630 },
          { label: 'Couverture Facebook', w: 820, h: 312 },
          { label: 'Post LinkedIn', w: 1200, h: 627 },
          { label: 'Bannière LinkedIn', w: 1584, h: 396 },
        ],
      },
      'convert-image': {
        title: 'Convertir Format d\'Image',
        description: 'Convertissez des images entre les formats JPEG, PNG, WebP et BMP instantanément.',
        metaTitle: 'Convertir Image — Changer le Format d\'Image Gratuitement',
        metaDescription: 'Convertissez des images entre les formats JPEG, PNG, WebP et BMP instantanément. 100% gratuit et privé.',
        metaKeywords: ['convertir image', 'convertisseur image', 'png en jpg', 'webp en png', 'convertisseur image gratuit'],
        dropLabel: 'Déposez vos images ici',
        dropSublabel: 'JPEG, PNG, WebP, BMP — conversion par lots supportée',
        privacyNote: 'Les fichiers sont traités localement et jamais téléchargés',
        convertTo: 'Convertir en',
        quality: 'Qualité',
        converting: 'Conversion des images...',
        errorInvalid: 'Veuillez sélectionner des fichiers image valides.',
        errorFailed: 'Échec de la conversion d\'une ou plusieurs images.',
        convertBtn: 'Convertir {count} Image',
        downloadBtn: 'Télécharger',
        downloadAll: 'Tout télécharger',
        startOver: 'Recommencer',
        image: 'Image',
        images: 'Images',
      },
    },
    pages: {
      about: {
        metaTitle: 'À propos de SlimPDF — Outils PDF et Image Gratuits',
        metaDescription: 'Découvrez SlimPDF, une suite gratuite d\'outils PDF et image qui traite tout dans votre navigateur pour une confidentialité totale.',
        metaKeywords: ['à propos de slimpdf', 'outils pdf gratuits', 'outil pdf confidentialité', 'compresseur pdf navigateur'],
        title: 'À propos de SlimPDF',
        content: `<h2>Qu'est-ce que SlimPDF ?</h2>
<p>SlimPDF est une collection gratuite d'outils en ligne pour travailler avec des documents PDF et des images. Nos outils comprennent un compresseur de PDF, un outil de fusion de PDF, un compresseur d'images, un redimensionneur d'images et un convertisseur de format. Tous sont rapides, faciles à utiliser et entièrement gratuits — sans inscription, sans filigrane, sans limite de taille.</p>

<h2>Notre approche de la confidentialité</h2>
<p><strong>Vos fichiers ne quittent jamais votre appareil.</strong> Tout le traitement se fait directement dans votre navigateur en utilisant la technologie JavaScript côté client.</p>

<h2>Comment ça marche</h2>
<p>SlimPDF utilise les API modernes du navigateur. Les opérations PDF sont alimentées par la bibliothèque <strong>pdf-lib</strong>. Les opérations d'image utilisent l'<strong>API Canvas</strong> native du navigateur.</p>

<h2>Contact</h2>
<p>Questions ou suggestions ? Contactez-nous à <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Politique de confidentialité — SlimPDF',
        metaDescription: 'Politique de confidentialité de SlimPDF. Vos fichiers ne quittent jamais votre navigateur — tout le traitement est effectué localement.',
        metaKeywords: ['slimpdf confidentialité', 'politique de confidentialité', 'protection des données', 'outil pdf sans téléchargement'],
        title: 'Politique de confidentialité',
        content: `<p><em>Dernière mise à jour : 15 mars 2026</em></p>

<h2>Aperçu</h2>
<p>SlimPDF s'engage à protéger votre vie privée. Cette politique explique comment nous traitons vos informations lors de l'utilisation de <strong>slimpdf.org</strong>.</p>

<h2>Traitement des fichiers</h2>
<p><strong>Vos fichiers ne quittent jamais votre appareil.</strong> Tout le traitement PDF et image se fait entièrement dans votre navigateur. Nous n'avons accès à aucun fichier que vous traitez.</p>

<h2>Informations collectées</h2>
<p>Nous ne collectons aucune information personnelle. Nous utilisons Google AdSense pour la publicité. Google peut utiliser des cookies pour la publicité personnalisée.</p>

<h2>Contact</h2>
<p>Questions ? Contactez-nous à <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Conditions d\'utilisation — SlimPDF',
        metaDescription: 'Conditions d\'utilisation de SlimPDF. Comprenez les termes et conditions d\'utilisation de nos outils gratuits.',
        metaKeywords: ['slimpdf conditions', 'conditions d\'utilisation', 'termes de service', 'politique d\'utilisation'],
        title: 'Conditions d\'utilisation',
        content: `<p><em>Dernière mise à jour : 15 mars 2026</em></p>

<h2>Acceptation des conditions</h2>
<p>En accédant à SlimPDF, disponible sur <strong>slimpdf.org</strong>, vous acceptez ces Conditions d'utilisation.</p>

<h2>Description du service</h2>
<p>SlimPDF fournit des outils en ligne gratuits pour le traitement de PDF et d'images. Tout est traité localement dans votre navigateur.</p>

<h2>Clause de non-responsabilité</h2>
<p>SlimPDF est fourni « tel quel » sans garantie d'aucune sorte.</p>

<h2>Contact</h2>
<p>Questions ? Contactez-nous à <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
    },
    editorial: {
      home: {
        whyTitle: 'Pourquoi choisir SlimPDF ?',
        whyText: 'SlimPDF offre une suite complète d\'outils gratuits pour travailler avec des PDFs et des images. Contrairement à la plupart des outils en ligne qui nécessitent de télécharger des fichiers vers des serveurs distants, SlimPDF traite tout localement dans votre navigateur. Cela signifie des résultats plus rapides, zéro risque pour la vie privée et aucune limite de taille de fichier.',
        privacyTitle: 'Confidentialité par conception',
        privacyText: 'Chaque fichier que vous traitez avec SlimPDF reste sur votre appareil. Nos outils utilisent des bibliothèques JavaScript côté client comme pdf-lib et l\'API Canvas pour effectuer toutes les opérations directement dans votre navigateur. Aucun fichier n\'est jamais transmis à un serveur.',
        howTitle: 'Comment ça marche',
        howText: 'Utiliser SlimPDF est simple : sélectionnez un outil, glissez-déposez votre fichier, ajustez les paramètres et téléchargez le résultat. Pas de compte à créer, pas de logiciel à installer, pas d\'abonnement à payer.',
        freeTitle: 'Gratuit pour toujours, sans conditions',
        freeText: 'SlimPDF est entièrement gratuit sans coûts cachés. Pas de filigranes, pas de limites quotidiennes et pas de plan premium. Nous gardons les outils rapides, fiables et accessibles à tous.',
      },
      'compress-pdf': {
        heading: 'Tout sur la compression PDF',
        sections: [
          { heading: 'Comment fonctionne la compression', text: 'Le compresseur SlimPDF reconstruit la structure interne du PDF, supprime les données redondantes et utilise la compression de flux d\'objets. Le résultat est un PDF plus léger qui semble identique à l\'original.' },
          { heading: 'Pourquoi la taille compte', text: 'Les PDF volumineux posent des problèmes pour le partage par e-mail, le téléchargement sur des sites web ou le stockage. La compression les rend plus faciles à gérer.' },
          { heading: 'Confidentialité totale', text: 'Tout le processus de compression s\'exécute dans votre navigateur avec la bibliothèque pdf-lib. Votre PDF n\'est jamais envoyé à un serveur.' },
        ],
        faq: [
          { question: 'Comment fonctionne la compression PDF ?', answer: 'SlimPDF compresse votre PDF en reconstruisant sa structure interne. Tout se passe dans votre navigateur.' },
          { question: 'Mon fichier est-il sécurisé ?', answer: 'Oui, à 100%. Votre PDF ne quitte jamais votre navigateur.' },
          { question: 'Ce compresseur est-il gratuit ?', answer: 'Oui, entièrement gratuit sans inscription.' },
        ],
      },
      'merge-pdf': {
        heading: 'Tout sur la fusion de PDFs',
        sections: [
          { heading: 'Comment ça marche', text: 'Le fusionneur crée un nouveau document et copie les pages de chaque PDF source, en préservant le contenu et la mise en forme originaux.' },
          { heading: 'Confidentialité', text: 'Vos documents restent sur votre appareil. SlimPDF ne transmet jamais vos fichiers sur Internet.' },
        ],
        faq: [
          { question: 'Comment fusionner plusieurs PDFs ?', answer: 'Glissez-déposez vos fichiers, ordonnez-les et cliquez sur Fusionner.' },
          { question: 'Mes fichiers sont-ils téléchargés vers un serveur ?', answer: 'Non. Tout est traité dans votre navigateur.' },
        ],
      },
      'compress-image': {
        heading: 'Tout sur la compression d\'images',
        sections: [
          { heading: 'Comment ça marche', text: 'Le compresseur utilise l\'API Canvas du navigateur pour ré-encoder les images au niveau de qualité choisi.' },
          { heading: 'Confidentialité', text: 'Vos images ne quittent jamais votre appareil. Tout est traité localement dans votre navigateur.' },
        ],
        faq: [
          { question: 'Comment fonctionne la compression ?', answer: 'SlimPDF utilise l\'API Canvas. Tout est local.' },
          { question: 'Mes images sont-elles téléchargées ?', answer: 'Non. Tout se passe dans votre navigateur.' },
        ],
      },
      'resize-image': {
        heading: 'Tout sur le redimensionnement d\'images',
        sections: [
          { heading: 'Comment ça marche', text: 'Le redimensionneur utilise l\'API Canvas pour redessiner votre image dans de nouvelles dimensions, avec verrouillage optionnel du rapport d\'aspect.' },
          { heading: 'Préréglages réseaux sociaux', text: 'Comprend des préréglages pour Instagram, Twitter/X, Facebook et LinkedIn.' },
        ],
        faq: [
          { question: 'Comment redimensionner une image ?', answer: 'Téléchargez votre image, entrez les dimensions ou utilisez un préréglage, et cliquez sur Redimensionner.' },
          { question: 'Mon image est-elle téléchargée ?', answer: 'Non. Tout est traité dans votre navigateur.' },
        ],
      },
      'convert-image': {
        heading: 'Tout sur la conversion de format d\'image',
        sections: [
          { heading: 'Formats supportés', text: 'SlimPDF supporte la conversion entre JPEG, PNG, WebP et BMP.' },
          { heading: 'Confidentialité', text: 'Toute la conversion se fait localement dans votre navigateur. Vos images ne sont jamais envoyées à un serveur.' },
        ],
        faq: [
          { question: 'Quels formats puis-je convertir ?', answer: 'JPEG, PNG, WebP et BMP.' },
          { question: 'Mes images sont-elles téléchargées ?', answer: 'Non. Tout est traité dans votre navigateur.' },
        ],
      },
    },
  },
};

export function getDictionary(locale: Locale): SiteTranslations {
  return dictionaries[locale] || dictionaries.en;
}
