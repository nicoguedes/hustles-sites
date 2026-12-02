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
    'split-pdf': SplitToolTranslations;
    'rotate-pdf': RotateToolTranslations;
    'delete-pages': DeleteToolTranslations;
    'organize-pdf': OrganizeToolTranslations;
    'watermark-pdf': WatermarkToolTranslations;
    'crop-pdf': CropToolTranslations;
    'sign-pdf': SignToolTranslations;
    'pdf-to-images': PDFToImagesTranslations;
    'images-to-pdf': ImagesToPDFTranslations;
    'protect-pdf': ProtectToolTranslations;
  };
  pages: {
    about: PageTranslations;
    privacy: PageTranslations;
    terms: PageTranslations;
  };
  editorial: Record<string, ToolEditorialContent | HomeEditorialContent>;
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

export interface SplitToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  pageRange: string; pageRangeHelp: string; split: string; splitting: string; extracting: string;
  errorInvalid: string; errorFailed: string; errorRange: string;
  splitComplete: string; downloadBtn: string; pageCount: string;
}

export interface RotateToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  rotateAll: string; rotateCW: string; rotateCCW: string; rotate180: string;
  rotating: string; errorInvalid: string; errorFailed: string;
  rotateComplete: string; downloadBtn: string; pageCount: string; page: string;
}

export interface DeleteToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  pagesToDelete: string; pagesToDeleteHelp: string; deleteBtn: string; deleting: string;
  errorInvalid: string; errorFailed: string; errorRange: string;
  deleteComplete: string; downloadBtn: string; pageCount: string; remaining: string;
}

export interface OrganizeToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  dragToReorder: string; applyOrder: string; organizing: string;
  errorInvalid: string; errorFailed: string;
  organizeComplete: string; downloadBtn: string; pageCount: string; page: string;
}

export interface WatermarkToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  watermarkText: string; watermarkPlaceholder: string; fontSize: string; opacity: string;
  position: string; center: string; diagonal: string; topLeft: string; topRight: string;
  bottomLeft: string; bottomRight: string; color: string;
  applying: string; errorInvalid: string; errorFailed: string; errorNoText: string;
  watermarkComplete: string; downloadBtn: string;
}

export interface CropToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  topMargin: string; bottomMargin: string; leftMargin: string; rightMargin: string;
  unit: string; mm: string; percent: string;
  cropping: string; errorInvalid: string; errorFailed: string;
  cropComplete: string; downloadBtn: string; pageCount: string; cropBtn: string; allPages: string;
}

export interface SignToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  drawSignature: string; clearSignature: string; signPage: string; pageNumber: string;
  signaturePosition: string; signatureSize: string; applySignature: string;
  signing: string; errorInvalid: string; errorFailed: string; errorNoSignature: string;
  signComplete: string; downloadBtn: string; pageCount: string;
}

export interface PDFToImagesTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  format: string; quality: string; scale: string;
  converting: string; errorInvalid: string; errorFailed: string;
  convertComplete: string; downloadAll: string; downloadBtn: string; pageCount: string; page: string;
}

export interface ImagesToPDFTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string;
  pageSize: string; a4: string; letter: string; fitToImage: string;
  orientation: string; portrait: string; landscape: string; auto: string;
  margin: string; noMargin: string; smallMargin: string; mediumMargin: string;
  creating: string; errorInvalid: string; errorFailed: string;
  createComplete: string; downloadBtn: string; imageCount: string; clearAll: string;
}

export interface ProtectToolTranslations {
  title: string; description: string; metaTitle: string; metaDescription: string; metaKeywords: string[];
  dropLabel: string; dropSublabel: string; changeFile: string;
  password: string; confirmPassword: string;
  protecting: string; errorInvalid: string; errorFailed: string; errorNoPassword: string; errorMismatch: string;
  protectComplete: string; downloadBtn: string; pageCount: string;
  strength: string; weak: string; medium: string; strong: string;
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
      'split-pdf': {
        title: 'Split PDF',
        description: 'Extract specific pages or page ranges from a PDF document.',
        metaTitle: 'Split PDF — Extract Pages from PDF Free',
        metaDescription: 'Split PDF files and extract specific pages or page ranges. 100% free and private — files never leave your browser.',
        metaKeywords: ['split pdf', 'extract pdf pages', 'pdf splitter', 'separate pdf pages', 'free pdf split'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        pageRange: 'Page Range',
        pageRangeHelp: 'e.g. 1-3, 5, 8-10',
        split: 'Split PDF',
        splitting: 'Splitting PDF...',
        extracting: 'Extracting pages...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to split PDF. The file may be corrupted or password-protected.',
        errorRange: 'Invalid page range. Please check the format and page numbers.',
        splitComplete: 'Split Complete!',
        downloadBtn: 'Download Split PDF',
        pageCount: '{count} pages',
      },
      'rotate-pdf': {
        title: 'Rotate PDF',
        description: 'Rotate all or individual pages of a PDF document by 90, 180, or 270 degrees.',
        metaTitle: 'Rotate PDF — Rotate PDF Pages Free',
        metaDescription: 'Rotate PDF pages by 90, 180, or 270 degrees. 100% free and private — files never leave your browser.',
        metaKeywords: ['rotate pdf', 'rotate pdf pages', 'pdf rotator', 'turn pdf pages', 'free pdf rotate'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        rotateAll: 'Rotate All Pages',
        rotateCW: '90° Clockwise',
        rotateCCW: '90° Counter-clockwise',
        rotate180: '180°',
        rotating: 'Rotating pages...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to rotate PDF. The file may be corrupted or password-protected.',
        rotateComplete: 'Rotation Complete!',
        downloadBtn: 'Download Rotated PDF',
        pageCount: '{count} pages',
        page: 'Page',
      },
      'delete-pages': {
        title: 'Delete PDF Pages',
        description: 'Remove specific pages from a PDF document quickly and easily.',
        metaTitle: 'Delete PDF Pages — Remove Pages from PDF Free',
        metaDescription: 'Remove unwanted pages from PDF documents. 100% free and private — files never leave your browser.',
        metaKeywords: ['delete pdf pages', 'remove pdf pages', 'pdf page remover', 'extract pages from pdf', 'free pdf editor'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        pagesToDelete: 'Pages to Delete',
        pagesToDeleteHelp: 'e.g. 1, 3, 5-7',
        deleteBtn: 'Delete Pages',
        deleting: 'Deleting pages...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to delete pages. The file may be corrupted or password-protected.',
        errorRange: 'Invalid page range. Please check the format and page numbers.',
        deleteComplete: 'Deletion Complete!',
        downloadBtn: 'Download Updated PDF',
        pageCount: '{count} pages',
        remaining: '{count} pages remaining',
      },
      'organize-pdf': {
        title: 'Organize PDF',
        description: 'Drag and drop to reorder pages within a PDF document.',
        metaTitle: 'Organize PDF — Reorder PDF Pages Free',
        metaDescription: 'Reorder pages in a PDF by dragging and dropping. 100% free and private — files never leave your browser.',
        metaKeywords: ['organize pdf', 'reorder pdf pages', 'rearrange pdf', 'pdf page order', 'free pdf organizer'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        dragToReorder: 'Drag pages to reorder them',
        applyOrder: 'Apply New Order',
        organizing: 'Reorganizing pages...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to organize PDF. The file may be corrupted or password-protected.',
        organizeComplete: 'Reorganization Complete!',
        downloadBtn: 'Download Organized PDF',
        pageCount: '{count} pages',
        page: 'Page',
      },
      'watermark-pdf': {
        title: 'Watermark PDF',
        description: 'Add custom text watermarks to your PDF documents for branding or protection.',
        metaTitle: 'Watermark PDF — Add Watermarks to PDF Free',
        metaDescription: 'Add custom text watermarks to PDF documents. Choose position, size, color, and opacity. 100% free and private.',
        metaKeywords: ['watermark pdf', 'add watermark to pdf', 'pdf watermark', 'stamp pdf', 'free pdf watermark'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        watermarkText: 'Watermark Text',
        watermarkPlaceholder: 'e.g. CONFIDENTIAL',
        fontSize: 'Font Size',
        opacity: 'Opacity',
        position: 'Position',
        center: 'Center',
        diagonal: 'Diagonal',
        topLeft: 'Top Left',
        topRight: 'Top Right',
        bottomLeft: 'Bottom Left',
        bottomRight: 'Bottom Right',
        color: 'Color',
        applying: 'Applying watermark...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to add watermark. The file may be corrupted or password-protected.',
        errorNoText: 'Please enter watermark text.',
        watermarkComplete: 'Watermark Applied!',
        downloadBtn: 'Download Watermarked PDF',
      },
      'crop-pdf': {
        title: 'Crop PDF',
        description: 'Trim margins and adjust the visible area of PDF pages.',
        metaTitle: 'Crop PDF — Trim PDF Margins Free',
        metaDescription: 'Crop and trim PDF page margins. Adjust top, bottom, left, and right margins. 100% free and private.',
        metaKeywords: ['crop pdf', 'trim pdf', 'pdf margins', 'cut pdf pages', 'free pdf crop'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        topMargin: 'Top',
        bottomMargin: 'Bottom',
        leftMargin: 'Left',
        rightMargin: 'Right',
        unit: 'Unit',
        mm: 'mm',
        percent: '%',
        cropping: 'Cropping pages...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to crop PDF. The file may be corrupted or password-protected.',
        cropComplete: 'Crop Complete!',
        downloadBtn: 'Download Cropped PDF',
        pageCount: '{count} pages',
        cropBtn: 'Crop PDF',
        allPages: 'All pages',
      },
      'sign-pdf': {
        title: 'Sign PDF',
        description: 'Draw your signature and place it on any page of a PDF document.',
        metaTitle: 'Sign PDF — Add Signature to PDF Free',
        metaDescription: 'Draw and add your signature to PDF documents. Choose page, position, and size. 100% free and private.',
        metaKeywords: ['sign pdf', 'add signature to pdf', 'pdf signature', 'e-sign pdf', 'free pdf signer'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        drawSignature: 'Draw Your Signature',
        clearSignature: 'Clear',
        signPage: 'Sign on Page',
        pageNumber: 'Page {number}',
        signaturePosition: 'Position',
        signatureSize: 'Size',
        applySignature: 'Apply Signature',
        signing: 'Applying signature...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to sign PDF. The file may be corrupted or password-protected.',
        errorNoSignature: 'Please draw your signature first.',
        signComplete: 'Signature Applied!',
        downloadBtn: 'Download Signed PDF',
        pageCount: '{count} pages',
      },
      'pdf-to-images': {
        title: 'PDF to Images',
        description: 'Convert each page of a PDF document into high-quality images.',
        metaTitle: 'PDF to Images — Convert PDF Pages to Images Free',
        metaDescription: 'Convert PDF pages to JPEG, PNG, or WebP images. Choose quality and scale. 100% free and private.',
        metaKeywords: ['pdf to image', 'pdf to jpg', 'pdf to png', 'convert pdf to image', 'free pdf converter'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        format: 'Format',
        quality: 'Quality',
        scale: 'Scale',
        converting: 'Converting pages...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to convert PDF. The file may be corrupted or password-protected.',
        convertComplete: 'Conversion Complete!',
        downloadAll: 'Download All',
        downloadBtn: 'Download',
        pageCount: '{count} pages',
        page: 'Page',
      },
      'images-to-pdf': {
        title: 'Images to PDF',
        description: 'Combine multiple images into a single PDF document.',
        metaTitle: 'Images to PDF — Create PDF from Images Free',
        metaDescription: 'Convert and combine multiple images into a single PDF document. Choose page size and orientation. 100% free and private.',
        metaKeywords: ['images to pdf', 'jpg to pdf', 'png to pdf', 'convert images to pdf', 'free image to pdf'],
        dropLabel: 'Drop your images here',
        dropSublabel: 'JPEG, PNG, or WebP — multiple files supported',
        pageSize: 'Page Size',
        a4: 'A4',
        letter: 'Letter',
        fitToImage: 'Fit to Image',
        orientation: 'Orientation',
        portrait: 'Portrait',
        landscape: 'Landscape',
        auto: 'Auto',
        margin: 'Margin',
        noMargin: 'None',
        smallMargin: 'Small',
        mediumMargin: 'Medium',
        creating: 'Creating PDF...',
        errorInvalid: 'Please select valid image files (JPEG, PNG, WebP).',
        errorFailed: 'Failed to create PDF from images.',
        createComplete: 'PDF Created!',
        downloadBtn: 'Download PDF',
        imageCount: '{count} images',
        clearAll: 'Clear all',
      },
      'protect-pdf': {
        title: 'Protect PDF',
        description: 'Add password protection to your PDF documents to restrict access.',
        metaTitle: 'Protect PDF — Password Protect PDF Free',
        metaDescription: 'Add password protection to PDF documents. Secure your files with encryption. 100% free and private.',
        metaKeywords: ['protect pdf', 'password protect pdf', 'encrypt pdf', 'pdf security', 'free pdf protection'],
        dropLabel: 'Drop your PDF here',
        dropSublabel: 'or click to browse',
        changeFile: 'Change file',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        protecting: 'Encrypting PDF...',
        errorInvalid: 'Please select a valid PDF file.',
        errorFailed: 'Failed to protect PDF. The file may be corrupted.',
        errorNoPassword: 'Please enter a password.',
        errorMismatch: 'Passwords do not match.',
        protectComplete: 'PDF Protected!',
        downloadBtn: 'Download Protected PDF',
        pageCount: '{count} pages',
        strength: 'Password Strength',
        weak: 'Weak',
        medium: 'Medium',
        strong: 'Strong',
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
      'split-pdf': {
        heading: 'Everything You Need to Know About Splitting PDFs',
        sections: [
          {
            heading: 'How PDF Splitting Works',
            text: 'SlimPDF\'s PDF splitter allows you to extract specific pages or page ranges from a PDF document. The tool reads your original PDF, creates a new document containing only the pages you selected, and produces a clean, properly formatted PDF. You can specify individual pages (e.g., 1, 3, 5), ranges (e.g., 1-5), or combinations of both (e.g., 1-3, 7, 10-12). The original document is never modified — you always get a new file with just the pages you need.',
          },
          {
            heading: 'Common Use Cases for PDF Splitting',
            text: 'PDF splitting is useful in many professional and personal scenarios. You might need to extract a specific chapter from a textbook, pull out certain pages of a contract for review, separate a multi-page scanned document into individual sections, or extract a single receipt from a consolidated statement. Instead of printing and rescanning, SlimPDF lets you split PDFs in seconds directly in your browser.',
          },
          {
            heading: 'Privacy and Client-Side Processing',
            text: 'When you split a PDF with SlimPDF, your document never leaves your device. The entire process runs locally in your browser using the pdf-lib JavaScript library. This is especially important for sensitive documents like legal contracts, medical records, financial statements, or personal identification documents. No data is transmitted to any server, and the tool works offline once the page has loaded.',
          },
          {
            heading: 'Understanding Page Range Syntax',
            text: 'SlimPDF uses a flexible page range syntax. Enter individual page numbers separated by commas (1, 3, 5) to extract specific pages. Use hyphens for ranges (1-5 extracts pages 1 through 5). Combine both approaches freely (1-3, 7, 10-12). Pages are numbered starting from 1. The tool validates your input and warns you if any page numbers exceed the document\'s total page count.',
          },
          {
            heading: 'Tips for Best Results',
            text: 'Before splitting, note the total page count displayed by the tool so you can reference the correct page numbers. If you need to split a large document into multiple smaller files, run the tool multiple times with different page ranges. For password-protected PDFs, remove the protection first. The split PDF retains the original page dimensions, content, and formatting — nothing is altered except which pages are included.',
          },
        ],
        faq: [
          { question: 'How do I split a PDF into individual pages?', answer: 'Upload your PDF to SlimPDF, then enter the page numbers or ranges you want to extract (e.g., "1-3, 5, 8-10"). Click Split and download the resulting PDF containing only your selected pages. Everything happens in your browser.' },
          { question: 'Can I extract a single page from a PDF?', answer: 'Yes. Simply enter the page number you want (e.g., "3") and the tool will create a new PDF containing only that page. The original file is not modified.' },
          { question: 'Are my files uploaded to a server when splitting?', answer: 'No. SlimPDF splits PDFs entirely in your browser using client-side JavaScript. Your files never leave your device, ensuring complete privacy and security.' },
          { question: 'Is there a limit on the number of pages I can extract?', answer: 'There is no fixed limit. You can extract any combination of pages from your document. The only constraint is your device\'s available memory for very large PDFs.' },
          { question: 'Does splitting affect the quality of the PDF?', answer: 'No. Pages are copied exactly as they appear in the original document. Content, formatting, fonts, and resolution remain unchanged in the split PDF.' },
        ],
      },
      'rotate-pdf': {
        heading: 'Everything You Need to Know About Rotating PDFs',
        sections: [
          {
            heading: 'How PDF Rotation Works',
            text: 'SlimPDF\'s PDF rotator modifies the page rotation property of each page in your PDF document. You can rotate all pages at once or target specific pages. The tool supports three rotation options: 90 degrees clockwise, 90 degrees counter-clockwise, and 180 degrees. The rotation is applied to the page\'s display orientation without altering the underlying content, ensuring perfect fidelity.',
          },
          {
            heading: 'When You Need to Rotate PDFs',
            text: 'Scanned documents often end up with pages in the wrong orientation — upside down, sideways, or mixed orientations within the same file. This commonly happens with flatbed scanners, phone camera scans, or documents that were scanned in landscape mode. Rotating these pages makes the document readable and professional-looking without needing to rescan the originals.',
          },
          {
            heading: 'Privacy-First Approach',
            text: 'Like all SlimPDF tools, the PDF rotator processes your files entirely in your browser. Your documents are never uploaded to any server. This is critical when working with sensitive materials like legal documents, financial records, or identification papers. The rotation operation uses the pdf-lib library and runs locally in your device\'s memory, with no network requests involved.',
          },
          {
            heading: 'Rotating Individual Pages vs. All Pages',
            text: 'SlimPDF gives you the flexibility to rotate all pages in the document at once or rotate individual pages independently. This is particularly useful when you have a mixed-orientation document — for example, a report where most pages are portrait but a few charts or tables are in landscape. You can selectively rotate just the pages that need correction.',
          },
          {
            heading: 'Tips for Best Results',
            text: 'Preview your PDF before rotating to identify which pages need adjustment and in which direction. If a page is upside down, use the 180-degree rotation. If it is sideways, use 90 degrees clockwise or counter-clockwise depending on the direction. For documents with consistent orientation issues (e.g., all pages scanned sideways), the "Rotate All" option saves time.',
          },
        ],
        faq: [
          { question: 'How do I rotate a PDF page?', answer: 'Upload your PDF to SlimPDF, select the rotation direction (90° clockwise, 90° counter-clockwise, or 180°), and click the rotate button. You can rotate all pages at once or individual pages. Download the corrected PDF when done.' },
          { question: 'Can I rotate only specific pages in a PDF?', answer: 'Yes. After uploading your PDF, you can rotate individual pages in different directions. This is useful for mixed-orientation documents where only some pages need correction.' },
          { question: 'Are my files secure when rotating?', answer: 'Absolutely. SlimPDF rotates PDFs entirely in your browser using client-side JavaScript. Your files never leave your device, and no data is sent to any server.' },
          { question: 'Does rotating affect the content quality?', answer: 'No. Rotation changes only the page display orientation. All text, images, fonts, and formatting remain exactly as they were in the original document.' },
          { question: 'Can I rotate a PDF that was scanned sideways?', answer: 'Yes. Use the 90° clockwise or counter-clockwise rotation to correct sideways-scanned pages. If the entire document is sideways, use Rotate All for a one-click fix.' },
        ],
      },
      'delete-pages': {
        heading: 'Everything You Need to Know About Deleting PDF Pages',
        sections: [
          {
            heading: 'How Page Deletion Works',
            text: 'SlimPDF\'s page deletion tool creates a new PDF document that includes all pages from your original file except the ones you specified for removal. The tool copies each page you want to keep into a fresh document, preserving all content, formatting, and page dimensions. The original file is never modified — you download a new PDF with the unwanted pages removed.',
          },
          {
            heading: 'Common Reasons to Delete PDF Pages',
            text: 'There are many situations where you need to remove pages from a PDF. You might want to remove a blank page that was accidentally scanned, delete a cover page before sharing a report, remove pages with outdated information from a manual, or trim a document down to only the relevant sections before emailing it. Page deletion helps you create cleaner, more focused documents.',
          },
          {
            heading: 'Privacy and Security',
            text: 'Deleting pages from sensitive documents requires trust in the tool you use. With SlimPDF, your documents never leave your browser. The entire deletion process runs locally using the pdf-lib JavaScript library. Whether you are removing pages from legal contracts, medical records, or financial documents, your files remain completely private and secure on your device.',
          },
          {
            heading: 'Flexible Page Selection',
            text: 'You can specify pages to delete using a flexible syntax: individual page numbers separated by commas (e.g., 1, 4, 7), ranges using hyphens (e.g., 3-6), or combinations of both (e.g., 1, 3-5, 8). The tool displays the total page count so you can easily identify which pages to remove. After deletion, it shows how many pages remain in the resulting document.',
          },
          {
            heading: 'Tips for Best Results',
            text: 'Review your PDF carefully before deleting pages to ensure you are removing the correct ones — deletion creates a new file, but it is easier to get it right the first time. If you need to remove many non-consecutive pages, use the comma-separated syntax. For removing a block of pages, the range syntax (e.g., 5-15) is most convenient. Remember that page numbers refer to the current document, not the original if you have already made previous edits.',
          },
        ],
        faq: [
          { question: 'How do I delete pages from a PDF?', answer: 'Upload your PDF to SlimPDF, enter the page numbers you want to remove (e.g., "2, 5-7"), and click Delete Pages. A new PDF without those pages is created instantly in your browser, ready to download.' },
          { question: 'Can I delete multiple pages at once?', answer: 'Yes. You can specify individual pages (1, 3, 5), ranges (3-7), or combinations (1, 3-5, 8). All specified pages are removed in a single operation.' },
          { question: 'Is the original PDF modified?', answer: 'No. SlimPDF creates a new PDF with the specified pages removed. Your original file remains unchanged on your device.' },
          { question: 'Are my documents secure during page deletion?', answer: 'Yes. All processing happens locally in your browser. Your PDF never leaves your device and no data is sent to any server, ensuring complete privacy.' },
          { question: 'Can I undo a page deletion?', answer: 'Since the original file is not modified, you can always go back and process the original again with different page selections. We recommend keeping your original file until you are satisfied with the result.' },
        ],
      },
      'organize-pdf': {
        heading: 'Everything You Need to Know About Organizing PDF Pages',
        sections: [
          {
            heading: 'How PDF Page Organization Works',
            text: 'SlimPDF\'s PDF organizer lets you rearrange the page order of your PDF document using a visual drag-and-drop interface. Each page is displayed as a thumbnail, and you can drag pages to new positions to create your desired order. Once you are satisfied with the arrangement, the tool creates a new PDF with pages in the updated sequence. The content of each page remains completely unchanged.',
          },
          {
            heading: 'When to Reorganize PDF Pages',
            text: 'PDF page reordering is essential in many workflows. You might need to rearrange slides in a presentation PDF, reorder scanned documents that were fed in the wrong sequence, move an appendix to a different position in a report, or reorganize a portfolio to highlight your best work first. Instead of recreating the entire document, SlimPDF lets you simply drag pages into the right order.',
          },
          {
            heading: 'Visual Drag-and-Drop Interface',
            text: 'SlimPDF displays each page as a numbered thumbnail, making it easy to identify and rearrange pages visually. Simply click and drag any page thumbnail to move it to a new position. The page numbers update in real-time as you rearrange, so you always know exactly what the final order will look like. This visual approach is much more intuitive than specifying page numbers manually.',
          },
          {
            heading: 'Privacy and Local Processing',
            text: 'Your PDF is processed entirely in your browser when you reorganize pages with SlimPDF. The document never leaves your device, which is critical for confidential business documents, legal files, or personal records. The pdf-lib library handles all page manipulation locally, with no server communication required. The tool works offline once the page has loaded.',
          },
          {
            heading: 'Tips for Efficient Reorganization',
            text: 'For large documents, take a moment to plan your desired page order before starting. If you need to make significant changes to a many-page document, work methodically from the beginning to the end. Remember that the tool shows page thumbnails, so you can visually confirm each page\'s content. After applying the new order, review the downloaded PDF to verify the arrangement is correct before sharing or printing.',
          },
        ],
        faq: [
          { question: 'How do I reorder pages in a PDF?', answer: 'Upload your PDF to SlimPDF, and page thumbnails appear in the current order. Drag and drop pages to rearrange them, then click Apply New Order to create a PDF with the updated sequence.' },
          { question: 'Can I move a page from the end to the beginning?', answer: 'Yes. Simply drag the page thumbnail from its current position and drop it at the beginning of the page list. You can move any page to any position in the document.' },
          { question: 'Are my files uploaded to a server?', answer: 'No. SlimPDF organizes PDFs entirely in your browser. Your files never leave your device, ensuring complete privacy and security for all your documents.' },
          { question: 'Is there a limit on the number of pages I can organize?', answer: 'There is no fixed limit. You can organize PDFs of any size. For very large documents, performance depends on your device\'s available memory.' },
          { question: 'Does reordering pages affect their content?', answer: 'No. Each page\'s content, formatting, and dimensions remain exactly the same. Only the order of pages within the document changes.' },
        ],
      },
      'watermark-pdf': {
        heading: 'Everything You Need to Know About PDF Watermarks',
        sections: [
          {
            heading: 'How PDF Watermarking Works',
            text: 'SlimPDF\'s watermark tool overlays custom text onto every page of your PDF document. You can configure the watermark text, font size, opacity, color, and position. The tool uses the pdf-lib library to draw the text directly onto each page of the PDF. The watermark becomes a permanent part of the document, visible when viewing or printing the file. This process runs entirely in your browser.',
          },
          {
            heading: 'Why Watermark Your PDFs',
            text: 'Watermarks serve multiple important purposes. They can mark documents as "CONFIDENTIAL", "DRAFT", or "SAMPLE" to communicate their status. Businesses use watermarks for branding by adding company names or logos to documents. Watermarks also help deter unauthorized copying and distribution of proprietary content. Teachers and publishers use them to mark preview copies of educational materials.',
          },
          {
            heading: 'Customization Options',
            text: 'SlimPDF offers extensive customization for your watermarks. Choose any text you want, from a single word to a short phrase. Adjust the font size to make the watermark subtle or prominent. Control the opacity from nearly invisible to fully opaque. Select from multiple position options: center, diagonal, or any corner of the page. Pick a custom color to match your branding or preference.',
          },
          {
            heading: 'Privacy and Offline Processing',
            text: 'Adding watermarks to sensitive documents requires trust in the tool. With SlimPDF, your PDFs never leave your device. The watermarking process runs entirely in your browser using client-side JavaScript. This means you can safely watermark confidential contracts, financial reports, or proprietary materials without any risk of data exposure. The tool works offline once loaded.',
          },
          {
            heading: 'Tips for Effective Watermarks',
            text: 'For draft or status watermarks, use diagonal positioning with a large font size and low opacity (20-30%) so the watermark is visible without obscuring the content. For branding, a small watermark in a corner with medium opacity works well. Use contrasting colors — light watermarks on dark pages and vice versa. Test different opacity levels to find the right balance between visibility and readability of the underlying content.',
          },
        ],
        faq: [
          { question: 'How do I add a watermark to a PDF?', answer: 'Upload your PDF, type your watermark text, choose the font size, opacity, position, and color, then click Apply. The watermark is added to every page of your document, ready to download.' },
          { question: 'Can I customize the watermark appearance?', answer: 'Yes. You can adjust the text, font size, opacity (transparency), position (center, diagonal, corners), and color. This gives you full control over how the watermark looks on your document.' },
          { question: 'Is the watermark permanent?', answer: 'Yes. The watermark text is drawn directly onto the PDF pages and becomes a permanent part of the document. It will appear when viewing, printing, or sharing the file.' },
          { question: 'Are my files secure when adding watermarks?', answer: 'Absolutely. All watermarking happens locally in your browser. Your PDF never leaves your device and no data is sent to any server.' },
          { question: 'Can I watermark a PDF with a company logo?', answer: 'The current tool supports text watermarks. For logo or image watermarks, you can type your company name as text. Text watermarks are lightweight and render cleanly at any zoom level.' },
        ],
      },
      'crop-pdf': {
        heading: 'Everything You Need to Know About Cropping PDFs',
        sections: [
          {
            heading: 'How PDF Cropping Works',
            text: 'SlimPDF\'s crop tool adjusts the visible area of each PDF page by modifying the page\'s crop box. You specify how much to trim from each edge — top, bottom, left, and right — in millimeters or as a percentage of the page dimensions. The tool recalculates the page boundaries and applies the new crop box to create a trimmed version of your document. The underlying content is preserved; only the visible area changes.',
          },
          {
            heading: 'When to Crop PDF Pages',
            text: 'PDF cropping is useful for removing unwanted whitespace or margins from documents. Scanned pages often have uneven borders that look unprofessional. Presentation slides converted to PDF may have excessive margins. Academic papers might need margin adjustments for binding. Cropping can also remove headers, footers, or watermarks from the visible area of a page when they are positioned near the edges.',
          },
          {
            heading: 'Measurement Units',
            text: 'SlimPDF supports two measurement units for cropping: millimeters and percentage. Millimeters provide precise control for print-oriented documents where exact dimensions matter (e.g., trimming 10mm from each side). Percentage is useful when you want consistent proportional cropping regardless of page size (e.g., trimming 5% from all edges). Switch between units depending on your specific needs.',
          },
          {
            heading: 'Privacy and Local Processing',
            text: 'When you crop a PDF with SlimPDF, your document stays entirely on your device. The cropping process runs locally in your browser using the pdf-lib JavaScript library. This is particularly important for documents containing sensitive information that you need to crop before sharing — the file never passes through any external server or service.',
          },
          {
            heading: 'Tips for Precise Cropping',
            text: 'Start with small values and increase gradually until you achieve the desired result. For symmetrical cropping (same amount on all sides), enter the same value for all four margins. For documents with specific trim requirements (like print bleeds), use millimeter measurements for accuracy. Remember that cropping modifies the visible area but does not permanently remove the underlying content — the data outside the crop box still exists in the file.',
          },
        ],
        faq: [
          { question: 'How do I crop a PDF?', answer: 'Upload your PDF, set the crop margins for each edge (top, bottom, left, right) in millimeters or percent, and click Crop. The tool trims all pages to the specified dimensions, and you can download the cropped PDF immediately.' },
          { question: 'Does cropping apply to all pages?', answer: 'Yes. The crop margins are applied uniformly to all pages in the document. This ensures consistent page dimensions throughout the entire PDF.' },
          { question: 'Can I undo cropping?', answer: 'Since SlimPDF creates a new cropped file without modifying the original, you can always go back and process the original file again with different crop settings.' },
          { question: 'Are my files secure when cropping?', answer: 'Yes. All cropping happens locally in your browser using client-side JavaScript. Your PDF never leaves your device, ensuring complete privacy.' },
          { question: 'What is the difference between mm and percent cropping?', answer: 'Millimeters provide absolute measurements ideal for precise print requirements. Percentage calculates the crop as a proportion of the page dimensions, useful for consistent cropping across different page sizes.' },
        ],
      },
      'sign-pdf': {
        heading: 'Everything You Need to Know About Signing PDFs',
        sections: [
          {
            heading: 'How PDF Signing Works',
            text: 'SlimPDF\'s signing tool lets you draw a signature using your mouse or touchscreen, then place it on any page of a PDF document. The signature is captured as an image from a drawing canvas, then embedded onto the specified page at your chosen position and size. The tool uses the pdf-lib library to insert the signature image directly into the PDF. The result is a new PDF with your signature visually embedded on the page.',
          },
          {
            heading: 'When You Need to Sign a PDF',
            text: 'Many situations require a signature on a PDF document: signing contracts or agreements, approving proposals, filling out forms, acknowledging receipts, or adding a personal touch to letters and certificates. Instead of printing the document, signing by hand, and scanning it back, SlimPDF lets you add your signature digitally in seconds. The result looks professional and saves paper.',
          },
          {
            heading: 'Drawing Your Signature',
            text: 'SlimPDF provides a drawing canvas where you can create your signature using a mouse, trackpad, or touchscreen. Take your time to draw a clean signature — you can clear the canvas and try again as many times as needed. On touch devices like tablets and smartphones, using a finger or stylus produces natural-looking signatures. The canvas captures your exact strokes for an authentic appearance.',
          },
          {
            heading: 'Privacy and Security',
            text: 'Signing documents often involves sensitive legal or financial paperwork. With SlimPDF, your document and signature never leave your device. The entire signing process runs locally in your browser. No data is transmitted to any server. This makes SlimPDF ideal for signing confidential contracts, NDAs, medical forms, or any other documents where privacy is critical.',
          },
          {
            heading: 'Tips for a Professional Signature',
            text: 'For the best results, draw your signature slowly and deliberately. Use a stylus or finger on a touchscreen for the most natural result. Position the signature appropriately — typically near a signature line or at the bottom of the relevant page. Adjust the size so the signature fits naturally within the available space. If your first attempt does not look right, use the Clear button and try again.',
          },
        ],
        faq: [
          { question: 'How do I sign a PDF online?', answer: 'Upload your PDF, draw your signature on the canvas, select the page where you want to place it, adjust the position and size, and click Apply Signature. Your signed PDF is ready to download instantly.' },
          { question: 'Is this a legally binding digital signature?', answer: 'SlimPDF adds a visual signature image to your PDF. While this provides a personal mark, it is not a cryptographic digital signature. For legally binding digital signatures, a certificate-based signing tool may be required depending on your jurisdiction.' },
          { question: 'Are my documents secure when signing?', answer: 'Yes. Everything happens locally in your browser. Your PDF and signature data never leave your device, and no information is sent to any server.' },
          { question: 'Can I sign on a specific page?', answer: 'Yes. After uploading your PDF, you can select which page to place your signature on. You can also adjust the signature\'s position and size on that page.' },
          { question: 'What devices can I use to draw my signature?', answer: 'You can draw your signature on any device with a browser — desktop (using mouse or trackpad), tablet, or smartphone (using finger or stylus). Touch devices often produce the most natural-looking signatures.' },
        ],
      },
      'pdf-to-images': {
        heading: 'Everything You Need to Know About Converting PDF to Images',
        sections: [
          {
            heading: 'How PDF to Image Conversion Works',
            text: 'SlimPDF\'s PDF to images tool renders each page of your PDF document as a separate image file. The tool reads the PDF, renders each page onto an HTML canvas at your chosen scale, and then exports the canvas content in your selected format (JPEG, PNG, or WebP). This process produces high-quality images that faithfully reproduce the visual appearance of each PDF page, including text, graphics, and embedded images.',
          },
          {
            heading: 'Common Use Cases',
            text: 'Converting PDFs to images is useful in many scenarios. You might need to include a PDF page as an image in a presentation, share a document preview on social media, create image thumbnails for a document management system, or extract pages as images for use in graphic design projects. Image formats are also universally supported, making them easier to share in contexts where PDF viewing is not available.',
          },
          {
            heading: 'Output Format and Quality Options',
            text: 'SlimPDF lets you choose between three output formats. JPEG produces smaller files and is ideal for pages with photographs or complex visuals. PNG produces larger but lossless files, perfect for pages with text and line art where sharpness matters. WebP offers the best of both — small files with high quality. The quality slider controls the compression level for JPEG and WebP. The scale setting lets you increase resolution for sharper output.',
          },
          {
            heading: 'Privacy and Browser-Based Processing',
            text: 'All PDF to image conversion happens locally in your browser. Your PDF is never uploaded to any server. This is essential when converting confidential documents, financial reports, or personal records into image format. The rendering uses the browser\'s Canvas API, and the entire process runs without any network requests. Your files remain completely private.',
          },
          {
            heading: 'Tips for High-Quality Output',
            text: 'For the sharpest images, use a higher scale setting (2x or 3x). This is especially important for pages with small text or fine details. For pages that are primarily text, PNG format at 2x scale produces the clearest results. For photograph-heavy pages, JPEG at 80-90% quality provides a good balance of file size and visual quality. Use the Download All button to save all page images at once.',
          },
        ],
        faq: [
          { question: 'How do I convert a PDF to images?', answer: 'Upload your PDF, choose the output format (JPEG, PNG, or WebP), adjust quality and scale settings, and click Convert. Each page is rendered as a separate image, ready to download individually or all at once.' },
          { question: 'What image formats are supported?', answer: 'You can convert PDF pages to JPEG, PNG, or WebP format. JPEG and WebP offer adjustable quality settings, while PNG provides lossless output.' },
          { question: 'Are my files secure during conversion?', answer: 'Yes. All conversion happens locally in your browser. Your PDF is never uploaded to any server, ensuring complete privacy and security.' },
          { question: 'Can I control the image resolution?', answer: 'Yes. Use the scale setting to increase the output resolution. A scale of 2x produces images at twice the default resolution, resulting in sharper text and graphics.' },
          { question: 'Can I convert only specific pages?', answer: 'The tool converts all pages of the PDF into images. You can download only the specific page images you need, or use the Split PDF tool first to extract the pages you want before converting.' },
        ],
      },
      'images-to-pdf': {
        heading: 'Everything You Need to Know About Converting Images to PDF',
        sections: [
          {
            heading: 'How Image to PDF Conversion Works',
            text: 'SlimPDF\'s images to PDF tool takes one or more images (JPEG, PNG, or WebP) and places each onto a page in a new PDF document. You can choose the page size (A4, Letter, or fit to image dimensions), orientation (portrait, landscape, or auto-detect), and margin settings. Each image is centered on its page and scaled to fit within the available space. The result is a clean, well-formatted PDF ready for printing or sharing.',
          },
          {
            heading: 'Common Use Cases',
            text: 'Converting images to PDF is useful for creating photo albums, compiling scanned documents into a single file, preparing image portfolios for clients, or assembling receipts and records into an organized document. PDFs are universally accepted and maintain consistent formatting across all devices and operating systems, making them ideal for sharing collections of images professionally.',
          },
          {
            heading: 'Page Size and Layout Options',
            text: 'SlimPDF offers three page size options: A4 (standard international paper), Letter (US standard), and Fit to Image (page matches image dimensions exactly). For orientation, choose Portrait, Landscape, or Auto (which detects each image\'s orientation and sets the page accordingly). Margin settings range from None (image fills the page) to Medium (comfortable border around each image). These options let you create exactly the PDF layout you need.',
          },
          {
            heading: 'Privacy and Local Processing',
            text: 'Your images are processed entirely in your browser when creating a PDF with SlimPDF. No files are uploaded to any server. This is important when converting sensitive photos, confidential scanned documents, or proprietary graphics. The tool uses the pdf-lib library to create the PDF locally, and the result is available for download without any network communication.',
          },
          {
            heading: 'Tips for Professional Results',
            text: 'For the best print quality, use high-resolution images. A4 or Letter page sizes with small margins work well for most professional documents. For photo albums, use Auto orientation so each page matches the image. If combining scanned documents, ensure images are rotated correctly before adding them. You can reorder images by dragging and dropping before creating the PDF to get the exact page sequence you want.',
          },
        ],
        faq: [
          { question: 'How do I convert images to a PDF?', answer: 'Drag and drop your images onto SlimPDF, choose your page size, orientation, and margin settings, then click Create PDF. All images are combined into a single PDF document, ready to download.' },
          { question: 'What image formats can I use?', answer: 'SlimPDF accepts JPEG, PNG, and WebP images. You can mix different formats in the same PDF — each image is placed on its own page.' },
          { question: 'Can I reorder the images before creating the PDF?', answer: 'Yes. After adding your images, you can rearrange them in the order you want. The PDF pages will follow this exact sequence.' },
          { question: 'Are my images uploaded to a server?', answer: 'No. All processing happens locally in your browser. Your images never leave your device, ensuring complete privacy and security.' },
          { question: 'Is there a limit on the number of images?', answer: 'There is no fixed limit. You can add as many images as you need. For very large batches, performance depends on your device\'s available memory.' },
        ],
      },
      'protect-pdf': {
        heading: 'Everything You Need to Know About PDF Password Protection',
        sections: [
          {
            heading: 'How PDF Protection Works',
            text: 'SlimPDF\'s protect tool adds password encryption to your PDF document. When you set a password, the tool encrypts the PDF so that anyone who tries to open it will need to enter the correct password first. The encryption process uses the pdf-lib library and runs entirely in your browser. The resulting protected PDF is a new file — your original document remains unchanged and unencrypted.',
          },
          {
            heading: 'When to Password-Protect a PDF',
            text: 'Password protection is essential when sharing sensitive documents via email, cloud storage, or messaging platforms. Confidential business reports, financial statements, legal contracts, personal identification documents, medical records, and tax forms all benefit from password protection. Adding a password ensures that only intended recipients who know the password can access the document contents.',
          },
          {
            heading: 'Choosing a Strong Password',
            text: 'SlimPDF includes a password strength indicator to help you choose a secure password. A strong password should be at least 8 characters long and include a mix of uppercase and lowercase letters, numbers, and special characters. Avoid common words, personal information, or simple patterns. The strength meter shows whether your password is weak, medium, or strong, helping you make an informed choice.',
          },
          {
            heading: 'Privacy and Security',
            text: 'Protecting a PDF typically involves sharing sensitive content, making privacy during the protection process critical. With SlimPDF, your document never leaves your browser. The encryption is performed locally using client-side JavaScript, and no data is transmitted to any server. This means your unprotected document is never exposed to third-party infrastructure during the protection process.',
          },
          {
            heading: 'Tips for Managing Protected PDFs',
            text: 'Always remember or securely store the password you set — there is no recovery mechanism if you forget it. Share the password through a separate communication channel from the PDF itself (e.g., send the PDF by email and the password by text message). For frequently accessed documents, consider using a password manager. If you need to remove protection later, you will need the original password to open the file.',
          },
        ],
        faq: [
          { question: 'How do I add a password to a PDF?', answer: 'Upload your PDF, enter your desired password, confirm it, and click Protect. SlimPDF creates a new encrypted PDF that requires the password to open. Download the protected file when ready.' },
          { question: 'What type of encryption is used?', answer: 'SlimPDF uses PDF standard encryption through the pdf-lib library. The password is required to open and view the document, protecting its contents from unauthorized access.' },
          { question: 'Are my files secure during the protection process?', answer: 'Yes. The entire encryption process happens locally in your browser. Your unprotected PDF is never uploaded to any server, ensuring that your sensitive document remains private.' },
          { question: 'Can I remove the password later?', answer: 'To remove password protection, you need to open the PDF with the correct password using a PDF reader that supports removing security settings. SlimPDF\'s protect tool is designed for adding protection.' },
          { question: 'What happens if I forget the password?', answer: 'There is no password recovery mechanism for encrypted PDFs. Make sure to store your password securely. If you forget it, the encrypted PDF cannot be opened.' },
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
      'split-pdf': {
        title: 'Dividir PDF',
        description: 'Extraia páginas específicas ou intervalos de páginas de um documento PDF.',
        metaTitle: 'Dividir PDF — Extraia Páginas de PDF Grátis',
        metaDescription: 'Divida arquivos PDF e extraia páginas específicas ou intervalos de páginas. 100% grátis e privado — os arquivos nunca saem do seu navegador.',
        metaKeywords: ['dividir pdf', 'extrair páginas pdf', 'separar pdf', 'dividir páginas pdf', 'pdf splitter grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        pageRange: 'Intervalo de Páginas',
        pageRangeHelp: 'ex: 1-3, 5, 8-10',
        split: 'Dividir PDF',
        splitting: 'Dividindo PDF...',
        extracting: 'Extraindo páginas...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao dividir o PDF. O arquivo pode estar corrompido ou protegido por senha.',
        errorRange: 'Intervalo de páginas inválido. Verifique o formato e os números das páginas.',
        splitComplete: 'Divisão Concluída!',
        downloadBtn: 'Baixar PDF Dividido',
        pageCount: '{count} páginas',
      },
      'rotate-pdf': {
        title: 'Girar PDF',
        description: 'Gire todas ou páginas individuais de um documento PDF em 90, 180 ou 270 graus.',
        metaTitle: 'Girar PDF — Gire Páginas de PDF Grátis',
        metaDescription: 'Gire páginas de PDF em 90, 180 ou 270 graus. 100% grátis e privado — os arquivos nunca saem do seu navegador.',
        metaKeywords: ['girar pdf', 'rotacionar pdf', 'girar páginas pdf', 'virar pdf', 'pdf rotação grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        rotateAll: 'Girar Todas as Páginas',
        rotateCW: '90° Horário',
        rotateCCW: '90° Anti-horário',
        rotate180: '180°',
        rotating: 'Girando páginas...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao girar o PDF. O arquivo pode estar corrompido ou protegido por senha.',
        rotateComplete: 'Rotação Concluída!',
        downloadBtn: 'Baixar PDF Girado',
        pageCount: '{count} páginas',
        page: 'Página',
      },
      'delete-pages': {
        title: 'Excluir Páginas do PDF',
        description: 'Remova páginas específicas de um documento PDF de forma rápida e fácil.',
        metaTitle: 'Excluir Páginas do PDF — Remova Páginas de PDF Grátis',
        metaDescription: 'Remova páginas indesejadas de documentos PDF. 100% grátis e privado — os arquivos nunca saem do seu navegador.',
        metaKeywords: ['excluir páginas pdf', 'remover páginas pdf', 'apagar páginas pdf', 'deletar páginas pdf', 'editor de pdf grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        pagesToDelete: 'Páginas para Excluir',
        pagesToDeleteHelp: 'ex: 1, 3, 5-7',
        deleteBtn: 'Excluir Páginas',
        deleting: 'Excluindo páginas...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao excluir páginas. O arquivo pode estar corrompido ou protegido por senha.',
        errorRange: 'Intervalo de páginas inválido. Verifique o formato e os números das páginas.',
        deleteComplete: 'Exclusão Concluída!',
        downloadBtn: 'Baixar PDF Atualizado',
        pageCount: '{count} páginas',
        remaining: '{count} páginas restantes',
      },
      'organize-pdf': {
        title: 'Organizar PDF',
        description: 'Arraste e solte para reordenar páginas dentro de um documento PDF.',
        metaTitle: 'Organizar PDF — Reordene Páginas de PDF Grátis',
        metaDescription: 'Reordene páginas em um PDF arrastando e soltando. 100% grátis e privado — os arquivos nunca saem do seu navegador.',
        metaKeywords: ['organizar pdf', 'reordenar páginas pdf', 'reorganizar pdf', 'ordem páginas pdf', 'organizador de pdf grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        dragToReorder: 'Arraste as páginas para reordená-las',
        applyOrder: 'Aplicar Nova Ordem',
        organizing: 'Reorganizando páginas...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao organizar o PDF. O arquivo pode estar corrompido ou protegido por senha.',
        organizeComplete: 'Reorganização Concluída!',
        downloadBtn: 'Baixar PDF Organizado',
        pageCount: '{count} páginas',
        page: 'Página',
      },
      'watermark-pdf': {
        title: 'Marca d\'Água em PDF',
        description: 'Adicione marcas d\'água de texto personalizadas aos seus documentos PDF para proteção ou branding.',
        metaTitle: 'Marca d\'Água em PDF — Adicione Marca d\'Água Grátis',
        metaDescription: 'Adicione marcas d\'água de texto personalizadas a documentos PDF. Escolha posição, tamanho, cor e opacidade. 100% grátis e privado.',
        metaKeywords: ['marca d\'água pdf', 'adicionar marca d\'água pdf', 'carimbo pdf', 'watermark pdf', 'marca d\'água grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        watermarkText: 'Texto da Marca d\'Água',
        watermarkPlaceholder: 'ex: CONFIDENCIAL',
        fontSize: 'Tamanho da Fonte',
        opacity: 'Opacidade',
        position: 'Posição',
        center: 'Centro',
        diagonal: 'Diagonal',
        topLeft: 'Superior Esquerdo',
        topRight: 'Superior Direito',
        bottomLeft: 'Inferior Esquerdo',
        bottomRight: 'Inferior Direito',
        color: 'Cor',
        applying: 'Aplicando marca d\'água...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao adicionar marca d\'água. O arquivo pode estar corrompido ou protegido por senha.',
        errorNoText: 'Por favor, insira o texto da marca d\'água.',
        watermarkComplete: 'Marca d\'Água Aplicada!',
        downloadBtn: 'Baixar PDF com Marca d\'Água',
      },
      'crop-pdf': {
        title: 'Cortar PDF',
        description: 'Ajuste as margens e a área visível das páginas de um documento PDF.',
        metaTitle: 'Cortar PDF — Ajuste Margens de PDF Grátis',
        metaDescription: 'Corte e ajuste margens de páginas PDF. Configure margens superior, inferior, esquerda e direita. 100% grátis e privado.',
        metaKeywords: ['cortar pdf', 'aparar pdf', 'margens pdf', 'recortar páginas pdf', 'crop pdf grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        topMargin: 'Superior',
        bottomMargin: 'Inferior',
        leftMargin: 'Esquerda',
        rightMargin: 'Direita',
        unit: 'Unidade',
        mm: 'mm',
        percent: '%',
        cropping: 'Cortando páginas...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao cortar o PDF. O arquivo pode estar corrompido ou protegido por senha.',
        cropComplete: 'Corte Concluído!',
        downloadBtn: 'Baixar PDF Cortado',
        pageCount: '{count} páginas',
        cropBtn: 'Cortar PDF',
        allPages: 'Todas as páginas',
      },
      'sign-pdf': {
        title: 'Assinar PDF',
        description: 'Desenhe sua assinatura e coloque-a em qualquer página de um documento PDF.',
        metaTitle: 'Assinar PDF — Adicione Assinatura ao PDF Grátis',
        metaDescription: 'Desenhe e adicione sua assinatura a documentos PDF. Escolha página, posição e tamanho. 100% grátis e privado.',
        metaKeywords: ['assinar pdf', 'assinatura pdf', 'adicionar assinatura pdf', 'assinar documento pdf', 'assinatura digital grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        drawSignature: 'Desenhe Sua Assinatura',
        clearSignature: 'Limpar',
        signPage: 'Assinar na Página',
        pageNumber: 'Página {number}',
        signaturePosition: 'Posição',
        signatureSize: 'Tamanho',
        applySignature: 'Aplicar Assinatura',
        signing: 'Aplicando assinatura...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao assinar o PDF. O arquivo pode estar corrompido ou protegido por senha.',
        errorNoSignature: 'Por favor, desenhe sua assinatura primeiro.',
        signComplete: 'Assinatura Aplicada!',
        downloadBtn: 'Baixar PDF Assinado',
        pageCount: '{count} páginas',
      },
      'pdf-to-images': {
        title: 'PDF para Imagens',
        description: 'Converta cada página de um documento PDF em imagens de alta qualidade.',
        metaTitle: 'PDF para Imagens — Converta Páginas de PDF em Imagens Grátis',
        metaDescription: 'Converta páginas de PDF para imagens JPEG, PNG ou WebP. Escolha qualidade e escala. 100% grátis e privado.',
        metaKeywords: ['pdf para imagem', 'pdf para jpg', 'pdf para png', 'converter pdf em imagem', 'conversor de pdf grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        format: 'Formato',
        quality: 'Qualidade',
        scale: 'Escala',
        converting: 'Convertendo páginas...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao converter o PDF. O arquivo pode estar corrompido ou protegido por senha.',
        convertComplete: 'Conversão Concluída!',
        downloadAll: 'Baixar Tudo',
        downloadBtn: 'Baixar',
        pageCount: '{count} páginas',
        page: 'Página',
      },
      'images-to-pdf': {
        title: 'Imagens para PDF',
        description: 'Combine múltiplas imagens em um único documento PDF.',
        metaTitle: 'Imagens para PDF — Crie PDF a partir de Imagens Grátis',
        metaDescription: 'Converta e combine múltiplas imagens em um único documento PDF. Escolha tamanho da página e orientação. 100% grátis e privado.',
        metaKeywords: ['imagens para pdf', 'jpg para pdf', 'png para pdf', 'converter imagens em pdf', 'imagem para pdf grátis'],
        dropLabel: 'Arraste suas imagens aqui',
        dropSublabel: 'JPEG, PNG ou WebP — múltiplos arquivos suportados',
        pageSize: 'Tamanho da Página',
        a4: 'A4',
        letter: 'Carta',
        fitToImage: 'Ajustar à Imagem',
        orientation: 'Orientação',
        portrait: 'Retrato',
        landscape: 'Paisagem',
        auto: 'Automático',
        margin: 'Margem',
        noMargin: 'Nenhuma',
        smallMargin: 'Pequena',
        mediumMargin: 'Média',
        creating: 'Criando PDF...',
        errorInvalid: 'Por favor, selecione arquivos de imagem válidos (JPEG, PNG, WebP).',
        errorFailed: 'Falha ao criar PDF a partir das imagens.',
        createComplete: 'PDF Criado!',
        downloadBtn: 'Baixar PDF',
        imageCount: '{count} imagens',
        clearAll: 'Limpar tudo',
      },
      'protect-pdf': {
        title: 'Proteger PDF',
        description: 'Adicione proteção por senha aos seus documentos PDF para restringir o acesso.',
        metaTitle: 'Proteger PDF — Proteja PDF com Senha Grátis',
        metaDescription: 'Adicione proteção por senha a documentos PDF. Proteja seus arquivos com criptografia. 100% grátis e privado.',
        metaKeywords: ['proteger pdf', 'senha pdf', 'criptografar pdf', 'segurança pdf', 'proteção pdf grátis'],
        dropLabel: 'Arraste seu PDF aqui',
        dropSublabel: 'ou clique para procurar',
        changeFile: 'Trocar arquivo',
        password: 'Senha',
        confirmPassword: 'Confirmar Senha',
        protecting: 'Criptografando PDF...',
        errorInvalid: 'Por favor, selecione um arquivo PDF válido.',
        errorFailed: 'Falha ao proteger o PDF. O arquivo pode estar corrompido.',
        errorNoPassword: 'Por favor, insira uma senha.',
        errorMismatch: 'As senhas não coincidem.',
        protectComplete: 'PDF Protegido!',
        downloadBtn: 'Baixar PDF Protegido',
        pageCount: '{count} páginas',
        strength: 'Força da Senha',
        weak: 'Fraca',
        medium: 'Média',
        strong: 'Forte',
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
      'split-pdf': {
        heading: 'Dividir PDF: Guia Completo para Separar Páginas de Documentos',
        sections: [
          {
            heading: 'Como Funciona a Divisão de PDF',
            text: 'A ferramenta de divisão de PDF do SlimPDF utiliza a biblioteca pdf-lib para analisar a estrutura interna do seu documento PDF e extrair páginas específicas em arquivos separados. Quando você seleciona um intervalo de páginas, a ferramenta cria um novo documento PDF e copia as páginas escolhidas mantendo intactos todos os elementos originais: texto, imagens, fontes incorporadas, anotações e marcadores. O processo acontece inteiramente no seu navegador por meio de JavaScript, sem necessidade de enviar o arquivo para nenhum servidor externo.',
          },
          {
            heading: 'Casos de Uso Comuns',
            text: 'Dividir PDFs é essencial em diversos cenários profissionais e pessoais. Advogados frequentemente precisam extrair cláusulas específicas de contratos extensos. Estudantes podem separar capítulos de livros didáticos digitais para estudar seções individuais. Empresas dividem relatórios anuais para distribuir as seções relevantes a diferentes departamentos. Também é útil para extrair páginas de formulários governamentais ou separar notas fiscais individuais de um lote consolidado.',
          },
          {
            heading: 'Métodos de Divisão Disponíveis',
            text: 'O SlimPDF oferece vários modos de divisão para se adaptar às suas necessidades. Você pode extrair páginas individuais informando números separados por vírgulas, definir intervalos contínuos de páginas ou dividir o documento em partes iguais automaticamente. Também é possível extrair separadamente as páginas pares ou ímpares, o que é útil para impressão frente e verso. Cada método gera arquivos PDF independentes que você pode baixar individualmente ou todos juntos em um arquivo ZIP.',
          },
          {
            heading: 'Privacidade e Segurança na Divisão',
            text: 'Todo o processamento da divisão é feito localmente no seu navegador, com tecnologia do lado do cliente. Seu documento PDF nunca é transmitido para servidores externos, o que garante máxima privacidade e segurança. Isso é especialmente importante quando você trabalha com documentos confidenciais, como contratos jurídicos, prontuários médicos, informações financeiras ou dados pessoais sensíveis. Depois que você fecha a aba do navegador, não fica nenhum vestígio dos seus arquivos.',
          },
          {
            heading: 'Dicas para Melhores Resultados',
            text: 'Para obter os melhores resultados ao dividir PDFs, visualize primeiro o documento completo para identificar exatamente quais páginas você precisa. Verifique se o PDF não está protegido por senha, pois documentos criptografados precisam ser desbloqueados antes. Se você precisa dividir um PDF grande em muitas partes, considere usar a divisão automática por número de páginas. Lembre-se de que os arquivos resultantes mantêm a qualidade original do documento, sem nenhuma perda de fidelidade.',
          },
        ],
        faq: [
          { question: 'Posso dividir um PDF protegido por senha?', answer: 'PDFs protegidos com senha de proprietário geralmente podem ser divididos sem problemas. No entanto, se o PDF tiver uma senha de abertura, você precisará desbloquear o documento antes de dividi-lo. O SlimPDF não consegue contornar a proteção por criptografia.' },
          { question: 'A qualidade do documento é mantida ao dividir?', answer: 'Sim, a divisão de PDF é um processo sem perda de qualidade. As páginas extraídas mantêm exatamente o mesmo conteúdo, resolução de imagens, fontes e formatação do documento original. Nenhuma recompressão ou modificação é aplicada ao conteúdo.' },
          { question: 'Existe um limite de tamanho para o PDF?', answer: 'Não há um limite rígido imposto pelo SlimPDF, já que o processamento depende da memória disponível no seu navegador. Porém, PDFs muito grandes (mais de 200 MB) podem deixar o processo lento. Para documentos extremamente grandes, considere dividi-los em várias sessões.' },
          { question: 'Meus arquivos são enviados para algum servidor?', answer: 'Não. Todo o processamento é feito inteiramente no seu navegador usando JavaScript. Seus arquivos PDF nunca saem do seu dispositivo, garantindo total privacidade. O SlimPDF não possui servidores de processamento de arquivos.' },
          { question: 'Posso extrair páginas não consecutivas?', answer: 'Sim. Você pode informar páginas individuais separadas por vírgulas (por exemplo, 1, 3, 7, 12) para extrair páginas não consecutivas. Também é possível combinar intervalos e páginas individuais para ter máxima flexibilidade na seleção.' },
        ],
      },
      'rotate-pdf': {
        heading: 'Girar PDF: Corrija a Orientação dos Seus Documentos com Facilidade',
        sections: [
          {
            heading: 'Como Funciona a Rotação de PDF',
            text: 'A ferramenta de rotação de PDF do SlimPDF modifica o atributo de rotação de cada página selecionada dentro da estrutura do documento PDF. Em vez de recriar a página, esse processo simplesmente atualiza os metadados de orientação, o que significa que não há perda de qualidade nem alterações no conteúdo. Você pode girar páginas em 90°, 180° ou 270° no sentido horário. A biblioteca pdf-lib manipula o documento diretamente no seu navegador, sem enviar dados para servidores externos.',
          },
          {
            heading: 'Situações em que Você Precisa Girar PDFs',
            text: 'Girar PDFs é necessário com frequência quando você digitaliza documentos e algumas páginas ficam com a orientação errada. Documentos digitalizados com alimentadores automáticos muitas vezes produzem páginas misturadas na horizontal e na vertical. Também é comum receber PDFs de fontes diferentes com orientações inconsistentes, ou precisar mudar um documento do modo retrato para paisagem em apresentações. Formulários governamentais e plantas arquitetônicas frequentemente exigem rotação.',
          },
          {
            heading: 'Rotação Seletiva e Individual',
            text: 'O SlimPDF permite girar páginas individualmente ou em lote. Você pode selecionar páginas específicas que precisam de correção sem afetar as demais, ou aplicar a mesma rotação a todas as páginas do documento. A pré-visualização em miniatura permite conferir a orientação atual de cada página antes de aplicar as alterações, garantindo que você modifique apenas as páginas que realmente precisam. Essa flexibilidade é valiosa ao trabalhar com documentos digitalizados com orientações mistas.',
          },
          {
            heading: 'Processamento Local e Privacidade',
            text: 'Toda a rotação é processada diretamente no seu navegador por meio de JavaScript e da biblioteca pdf-lib. Não é necessária conexão com a internet depois que a ferramenta é carregada, e seus documentos nunca são transmitidos para servidores externos. Isso garante a privacidade total dos seus arquivos, algo especialmente importante ao lidar com documentos confidenciais, médicos, jurídicos ou financeiros. O processamento local também significa velocidade instantânea, sem depender da largura de banda.',
          },
          {
            heading: 'Dicas para uma Rotação Eficiente',
            text: 'Antes de girar, revise todas as páginas do documento para identificar quais precisam de correção. Se você estiver digitalizando documentos novos, procure manter uma orientação consistente durante a digitalização para minimizar correções posteriores. Lembre-se de que a rotação de 180° é útil para documentos digitalizados de cabeça para baixo, enquanto a de 90° corrige páginas em orientação paisagem. Depois de girar, baixe e confira o resultado para garantir que todas as páginas estejam na orientação correta.',
          },
        ],
        faq: [
          { question: 'A rotação afeta a qualidade do PDF?', answer: 'Não. A rotação apenas modifica o atributo de orientação nos metadados da página. O conteúdo, as imagens, o texto e as fontes permanecem exatamente iguais. Nenhuma recompressão ou renderização é aplicada, portanto a qualidade é idêntica à do original.' },
          { question: 'Posso girar apenas algumas páginas do documento?', answer: 'Sim. O SlimPDF permite selecionar páginas específicas para girar individualmente. Você pode girar uma única página, um grupo selecionado ou todas as páginas de uma vez, conforme o que precisar corrigir.' },
          { question: 'Em quais ângulos posso girar as páginas?', answer: 'Você pode girar as páginas em 90° (um quarto de volta), 180° (meia volta) ou 270° (três quartos de volta) no sentido horário. Isso cobre todas as orientações possíveis de que você possa precisar.' },
          { question: 'Funciona com PDFs digitalizados?', answer: 'Sim. A ferramenta funciona com qualquer tipo de PDF, incluindo documentos digitalizados, PDFs gerados digitalmente e documentos com conteúdo misto. A rotação é aplicada igualmente a todos os tipos de conteúdo da página.' },
          { question: 'Preciso criar uma conta para usar a ferramenta?', answer: 'Não. O SlimPDF é totalmente grátis e não exige cadastro nem conta. Basta abrir a ferramenta, carregar seu PDF, aplicar a rotação desejada e baixar o resultado. Sem assinaturas nem limitações.' },
        ],
      },
      'delete-pages': {
        heading: 'Excluir Páginas de PDF: Remova Páginas Indesejadas Rapidamente',
        sections: [
          {
            heading: 'Como Funciona a Exclusão de Páginas',
            text: 'A ferramenta de exclusão de páginas do SlimPDF cria um novo documento PDF contendo apenas as páginas que você deseja manter, deixando de fora as que você marcou para excluir. Usando a biblioteca pdf-lib, o processo copia seletivamente as páginas desejadas para o novo documento, mantendo toda a fidelidade do conteúdo original: texto, imagens, fontes, anotações e links. O arquivo resultante é um PDF totalmente funcional e mais compacto, processado inteiramente no seu navegador.',
          },
          {
            heading: 'Casos de Uso Frequentes',
            text: 'Excluir páginas de um PDF é uma tarefa comum em muitos contextos. Profissionais precisam remover capas, contracapas ou páginas de aviso legal antes de compartilhar documentos. Estudantes eliminam páginas de anúncios de livros didáticos digitais. Empresas removem páginas em branco geradas por impressoras ou scanners. Também é útil para limpar formulários quando você só precisa de determinadas seções, ou para eliminar páginas duplicadas de documentos mesclados de forma incorreta.',
          },
          {
            heading: 'Seleção Visual de Páginas',
            text: 'O SlimPDF exibe uma pré-visualização em miniatura de todas as páginas do documento, permitindo identificar visualmente quais você deseja excluir. Você pode clicar em páginas individuais para marcá-las, selecionar intervalos contínuos ou usar seleção múltipla. Essa interface visual elimina o risco de apagar as páginas erradas, pois você pode conferir o conteúdo de cada página antes de confirmar a exclusão. A pré-visualização é gerada localmente, sem enviar dados a nenhum servidor.',
          },
          {
            heading: 'Segurança e Privacidade do Processamento',
            text: 'Assim como todas as ferramentas do SlimPDF, a exclusão de páginas é processada inteiramente no seu navegador. Seu documento PDF nunca é enviado para servidores externos, o que garante confidencialidade absoluta. Isso é fundamental quando você trabalha com documentos sensíveis, como prontuários médicos, contratos jurídicos, demonstrativos financeiros ou informações pessoais. O processamento local também oferece velocidade superior em comparação com ferramentas online que exigem upload e download de arquivos.',
          },
          {
            heading: 'Recomendações para Excluir Páginas',
            text: 'Antes de excluir páginas, é recomendável guardar uma cópia do documento original como backup. Revise as miniaturas com atenção para ter certeza de que selecionou as páginas corretas. Se precisar excluir muitas páginas não consecutivas, reserve um tempo para conferir cada seleção. Lembre-se de que a exclusão é permanente no arquivo baixado — não é possível desfazê-la depois de salvo. Para documentos importantes, sempre confira o resultado final abrindo o PDF baixado.',
          },
        ],
        faq: [
          { question: 'Posso recuperar as páginas excluídas?', answer: 'Não. Depois que você baixa o PDF sem as páginas excluídas, a alteração é permanente nesse arquivo. No entanto, seu arquivo original não é modificado — o SlimPDF cria um novo arquivo. Sempre guarde o documento original como backup antes de excluir páginas.' },
          { question: 'O tamanho do arquivo diminui ao excluir páginas?', answer: 'Sim. Ao excluir páginas, o arquivo resultante fica menor porque todo o conteúdo associado a essas páginas é removido, incluindo imagens, texto e fontes exclusivas das páginas excluídas.' },
          { question: 'Posso excluir páginas de um PDF protegido?', answer: 'Se o PDF tiver proteção por senha de abertura, você precisará desbloqueá-lo primeiro. PDFs com permissões de edição restritas geralmente podem ser processados, mas os resultados podem variar de acordo com o nível de proteção aplicado.' },
          { question: 'A exclusão afeta os marcadores ou links do PDF?', answer: 'Marcadores e links que apontam para páginas excluídas deixarão de funcionar no documento resultante. Marcadores e links que apontam para páginas mantidas continuarão funcionando corretamente com a nova numeração de páginas.' },
          { question: 'Existe um limite de páginas que posso excluir?', answer: 'Não há um limite específico. Você pode excluir quantas páginas quiser, desde que mantenha pelo menos uma página no documento. O processamento depende da memória do seu navegador, mas funciona de forma eficiente mesmo com documentos extensos.' },
        ],
      },
      'organize-pdf': {
        heading: 'Organizar PDF: Reordene as Páginas do Seu Documento',
        sections: [
          {
            heading: 'Como Funciona a Reorganização de Páginas',
            text: 'A ferramenta de organização de PDF do SlimPDF permite mudar a ordem das páginas de um documento PDF por meio de uma interface intuitiva de arrastar e soltar. Internamente, a ferramenta utiliza a pdf-lib para criar um novo documento PDF com as páginas dispostas na ordem que você definir. Cada página é copiada com todos os seus elementos originais intactos — texto, imagens, fontes, anotações e metadados —, garantindo que não haja perda de qualidade nem de conteúdo durante a reorganização.',
          },
          {
            heading: 'Cenários de Uso Práticos',
            text: 'Reorganizar páginas de PDF é necessário em inúmeras situações profissionais. Depois de digitalizar um documento, as páginas podem ficar fora de ordem. Apresentações muitas vezes precisam ser reordenadas para públicos diferentes. Relatórios compostos por seções de vários autores exigem uma ordem final lógica. Portfólios criativos se beneficiam de uma sequência otimizada. Também é útil quando você recebe um documento com anexos que deveriam estar em outras posições.',
          },
          {
            heading: 'Interface de Arrastar e Soltar',
            text: 'A interface visual do SlimPDF mostra miniaturas de cada página, que você pode arrastar e soltar para reorganizar. Essa experiência intuitiva torna a reordenação de páginas tão simples quanto mover cartas sobre uma mesa. Você vê o conteúdo de cada página enquanto a move, o que reduz erros de organização. A interface responde em tempo real, mostrando exatamente como o documento final ficará antes de processá-lo e baixá-lo.',
          },
          {
            heading: 'Privacidade no Processamento',
            text: 'Todo o processo de reorganização acontece no seu navegador, sem conexão com servidores externos. Seu documento PDF permanece no seu dispositivo durante todo o processo, do carregamento até o download do arquivo reorganizado. Essa arquitetura de processamento do lado do cliente é ideal para documentos confidenciais, jurídicos, médicos ou financeiros. Nenhuma cópia do seu arquivo é armazenada e, depois que você fecha o navegador, não resta nenhum vestígio do processamento.',
          },
          {
            heading: 'Dicas para Organizar com Eficiência',
            text: 'Para documentos extensos, planeje a ordem desejada antes de começar a mover as páginas. Se precisar de uma mudança drástica na ordem, pode ser mais eficiente mover primeiro as páginas que vão para o início do documento. Confira as miniaturas com atenção antes de confirmar as alterações. Em apresentações, considere o fluxo narrativo ao reorganizar os slides. Depois de baixar o documento reorganizado, abra-o para verificar se a ordem final está correta.',
          },
        ],
        faq: [
          { question: 'Posso mover várias páginas de uma vez?', answer: 'Você pode mover as páginas uma a uma usando a interface de arrastar e soltar. Embora não seja possível mover várias páginas simultaneamente, a interface visual torna a reorganização rápida e intuitiva, mesmo em documentos extensos.' },
          { question: 'Há perda de qualidade ao reorganizar as páginas?', answer: 'Não. A reorganização apenas muda a ordem em que as páginas aparecem no documento. Todo o conteúdo — texto, imagens, fontes e anotações — permanece exatamente igual. É um processo totalmente sem perda de qualidade.' },
          { question: 'Funciona com PDFs grandes?', answer: 'Sim. A ferramenta funciona com PDFs de qualquer tamanho, limitada apenas pela memória disponível no seu navegador. Para documentos muito extensos (centenas de páginas), o processamento pode levar alguns segundos a mais.' },
          { question: 'Posso desfazer as alterações depois de reorganizar?', answer: 'Antes de baixar, você pode continuar reorganizando as páginas. No entanto, depois que o arquivo é baixado, as alterações são permanentes nesse novo documento. Seu arquivo original não é modificado, então você sempre pode recomeçar.' },
          { question: 'Os marcadores e links são atualizados automaticamente?', answer: 'Marcadores e links internos podem não ser atualizados automaticamente ao mudar a ordem das páginas. Se o seu documento depende de links internos, verifique se eles continuam funcionando corretamente após a reorganização.' },
        ],
      },
      'watermark-pdf': {
        heading: 'Marca d\'Água em PDF: Proteja Seus Documentos com Marcas Personalizadas',
        sections: [
          {
            heading: 'Como Funciona a Marca d\'Água',
            text: 'A ferramenta de marca d\'água do SlimPDF sobrepõe um texto personalizado em cada página do seu documento PDF usando a biblioteca pdf-lib. O texto é renderizado com a opacidade, o tamanho, o ângulo de rotação e a cor que você configurar, criando uma marca visível que não atrapalha a leitura do conteúdo principal. A marca d\'água é incorporada diretamente na estrutura do PDF como uma camada adicional de conteúdo, o que dificulta sua remoção sem ferramentas especializadas.',
          },
          {
            heading: 'Usos Profissionais das Marcas d\'Água',
            text: 'As marcas d\'água cumprem várias funções no ambiente profissional. Empresas as utilizam para marcar documentos como "Confidencial", "Rascunho" ou "Somente para uso interno", deixando claro o nível de sensibilidade. Profissionais criativos protegem portfólios e propostas com marcas d\'água antes de compartilhá-los com potenciais clientes. Instituições de ensino marcam provas e materiais protegidos. Advogados identificam cópias de documentos jurídicos para cada destinatário, criando um rastro de distribuição.',
          },
          {
            heading: 'Opções de Personalização',
            text: 'O SlimPDF oferece ampla personalização para suas marcas d\'água. Você pode definir o texto exato a ser exibido, ajustar o tamanho da fonte para que fique visível mas discreta, configurar a opacidade para equilibrar a visibilidade e a legibilidade do conteúdo abaixo, escolher a cor da marca e definir o ângulo de rotação. A marca diagonal a 45 graus é a mais comum em documentos confidenciais, enquanto marcas horizontais funcionam melhor para indicações de status como "Rascunho" ou "Aprovado".',
          },
          {
            heading: 'Segurança e Processamento Local',
            text: 'Todo o processo de adicionar marcas d\'água é feito no seu navegador, sem enviar o documento para servidores externos. Isso é especialmente relevante quando você aplica marcas d\'água em documentos confidenciais — justamente o tipo de documento que mais precisa dessa proteção. Seu arquivo permanece no seu dispositivo durante todo o processo. A marca d\'água é aplicada instantaneamente graças ao processamento local, sem tempo de espera para upload ou download de arquivos.',
          },
          {
            heading: 'Boas Práticas para Marcas d\'Água',
            text: 'Para marcas d\'água eficazes, use uma opacidade entre 10% e 30% — suficiente para ficar visível sem dificultar a leitura. Escolha um tamanho de fonte proporcional à página. Em documentos jurídicos, inclua o nome do destinatário para rastrear distribuições não autorizadas. Teste a marca d\'água visualizando o documento na tela e, se possível, imprimindo uma página de teste. Lembre-se de que marcas d\'água de texto desencorajam o uso não autorizado, mas não são uma proteção absoluta contra cópias.',
          },
        ],
        faq: [
          { question: 'É possível remover a marca d\'água depois de aplicada?', answer: 'A marca d\'água é incorporada à estrutura do PDF como conteúdo sobreposto. Embora ferramentas especializadas possam tentar removê-la, não é um processo simples. Para máxima proteção, combine marcas d\'água com proteção por senha usando nossa ferramenta de proteger PDF.' },
          { question: 'Posso adicionar marca d\'água apenas em algumas páginas?', answer: 'O SlimPDF aplica a marca d\'água em todas as páginas do documento de forma uniforme. Se você precisa marcar apenas determinadas páginas, pode dividir o PDF primeiro, aplicar a marca d\'água ao grupo desejado e depois juntar os arquivos novamente.' },
          { question: 'Que texto posso usar como marca d\'água?', answer: 'Você pode usar qualquer texto como marca d\'água: "Confidencial", "Rascunho", "Cópia", o nome da sua empresa, a data, o nome do destinatário ou qualquer outra indicação de que precisar. Não há restrições quanto ao conteúdo do texto.' },
          { question: 'A marca d\'água afeta o tamanho do arquivo?', answer: 'O impacto no tamanho do arquivo é mínimo. Marcas d\'água de texto acrescentam pouquíssimos kilobytes ao documento, independentemente do número de páginas. Você não notará diferença significativa no tamanho do arquivo resultante.' },
          { question: 'Funciona com PDFs que já têm conteúdo colorido?', answer: 'Sim. A marca d\'água é sobreposta ao conteúdo existente com a opacidade que você configurar. Para documentos com fundos escuros ou coloridos, ajuste a cor da marca d\'água para um tom que contraste adequadamente e mantenha a visibilidade.' },
        ],
      },
      'crop-pdf': {
        heading: 'Recortar PDF: Ajuste as Margens e a Área Visível das Suas Páginas',
        sections: [
          {
            heading: 'Como Funciona o Recorte de PDF',
            text: 'A ferramenta de recorte de PDF do SlimPDF modifica a caixa de recorte (CropBox) das páginas do documento, definindo qual área do conteúdo ficará visível ao abrir o PDF. Usando a biblioteca pdf-lib, a ferramenta ajusta os limites de exibição sem eliminar o conteúdo fora da área recortada — ele simplesmente fica oculto. Isso permite um recorte não destrutivo, que pode ser revertido com ferramentas de edição de PDF. Todo o processamento é feito localmente no seu navegador.',
          },
          {
            heading: 'Casos de Uso do Recorte',
            text: 'O recorte de PDF tem várias aplicações práticas. É ideal para eliminar margens excessivas de documentos digitalizados, aproveitando ao máximo a área útil de leitura em telas pequenas ou tablets. Designers recortam PDFs para ajustar a área visível de apresentações e portfólios. Pesquisadores recortam artigos acadêmicos para remover cabeçalhos, rodapés e números de página antes de incluí-los em coletâneas. Também é útil para preparar documentos para impressão com margens específicas.',
          },
          {
            heading: 'Configuração da Área de Recorte',
            text: 'O SlimPDF permite definir as margens de recorte para cada lado da página: superior, inferior, esquerda e direita. Você pode informar valores específicos em pontos ou milímetros para um recorte preciso. A pré-visualização mostra o resultado antes de aplicar as alterações, permitindo ajustar os valores até obter o recorte perfeito. Você pode aplicar o mesmo recorte a todas as páginas ou configurar valores diferentes para páginas individuais, conforme sua necessidade.',
          },
          {
            heading: 'Privacidade do Processamento',
            text: 'Como todas as ferramentas do SlimPDF, o recorte é processado inteiramente no seu navegador, sem enviar dados para servidores externos. Seu documento PDF permanece no seu dispositivo durante todo o processo. Essa garantia de privacidade é fundamental quando você trabalha com documentos que contêm informações sensíveis, dados pessoais ou conteúdo confidencial. Nenhuma cópia temporária nem registro do processamento é armazenado em qualquer servidor.',
          },
          {
            heading: 'Dicas para um Recorte Ideal',
            text: 'Antes de recortar, identifique exatamente quanta margem você deseja eliminar de cada lado. Em documentos digitalizados com bordas pretas, o recorte melhora significativamente a aparência. Se você vai imprimir o documento depois do recorte, deixe margem suficiente para a impressora (geralmente no mínimo 5-10 mm). Para leitura no celular, recorte ao máximo as margens para aproveitar toda a tela. Lembre-se de que o recorte não elimina o conteúdo, apenas o oculta.',
          },
        ],
        faq: [
          { question: 'O recorte elimina o conteúdo permanentemente?', answer: 'Não. O recorte modifica a área visível do PDF (CropBox), mas não elimina o conteúdo subjacente. O conteúdo fora da área de recorte fica oculto, mas continua existindo no arquivo. Alguns leitores de PDF permitem restaurar a área original.' },
          { question: 'Posso recortar páginas diferentes com medidas diferentes?', answer: 'Você pode aplicar um recorte uniforme a todas as páginas do documento. Se precisar de recortes diferentes por página, pode processar as páginas individualmente: divida o PDF primeiro, recorte cada parte e depois junte tudo novamente.' },
          { question: 'O recorte reduz o tamanho do arquivo?', answer: 'Geralmente não, porque o recorte apenas modifica a área visível sem eliminar o conteúdo oculto. Para reduzir o tamanho do arquivo, use nossa ferramenta de compressão de PDF depois de recortar. O conteúdo oculto permanece no arquivo.' },
          { question: 'Funciona com PDFs que contêm imagens?', answer: 'Sim. O recorte funciona com qualquer tipo de conteúdo PDF, incluindo texto, imagens, gráficos e elementos vetoriais. A área de recorte é aplicada uniformemente a todo o conteúdo visível da página.' },
          { question: 'Posso ver uma pré-visualização antes de recortar?', answer: 'Sim. O SlimPDF mostra uma pré-visualização do resultado do recorte antes de você baixar o arquivo. Assim, você pode ajustar as margens de recorte até obter exatamente o resultado desejado, sem risco de erros.' },
        ],
      },
      'sign-pdf': {
        heading: 'Assinar PDF: Adicione Sua Assinatura Digital a Documentos',
        sections: [
          {
            heading: 'Como Funciona a Assinatura de PDF',
            text: 'A ferramenta de assinatura de PDF do SlimPDF permite adicionar uma representação visual da sua assinatura a qualquer documento PDF. Você pode desenhar sua assinatura diretamente na tela usando o mouse ou a tela sensível ao toque, ou digitar seu nome e escolher um estilo de fonte caligráfica. A assinatura é sobreposta na posição do documento que você escolher, usando a pdf-lib. Todo o processo é local — sua assinatura e seu documento nunca são enviados para servidores externos.',
          },
          {
            heading: 'Tipos de Assinatura Disponíveis',
            text: 'O SlimPDF oferece vários métodos para criar sua assinatura. O modo de desenho permite traçar sua assinatura à mão livre com o mouse, uma caneta stylus ou o dedo em telas sensíveis ao toque, capturando seu estilo único de assinar. O modo de texto permite digitar seu nome e escolher entre várias fontes caligráficas que simulam uma assinatura manuscrita. Ambos os métodos produzem uma imagem de assinatura de alta qualidade que se integra perfeitamente ao documento PDF.',
          },
          {
            heading: 'Usos Comuns da Assinatura Digital',
            text: 'Assinar PDFs digitalmente é essencial no ambiente de trabalho moderno. Contratos, acordos de confidencialidade, autorizações e formulários costumam ser trocados como PDFs que exigem assinatura. Profissionais autônomos assinam propostas e orçamentos. Inquilinos assinam contratos de locação. Pais assinam autorizações escolares. Empresas agilizam seus processos eliminando a necessidade de imprimir, assinar à mão, digitalizar e reenviar documentos.',
          },
          {
            heading: 'Privacidade e Segurança da Sua Assinatura',
            text: 'Sua assinatura é um dado biométrico pessoal que merece proteção máxima. Com o SlimPDF, sua assinatura é criada e aplicada inteiramente no seu navegador. Ela nunca é armazenada em servidores nem transmitida pela internet. Isso elimina o risco de sua assinatura ser interceptada, roubada ou usada sem o seu consentimento. Diferentemente de serviços em nuvem que armazenam sua assinatura para facilitar usos futuros, o SlimPDF prioriza sua privacidade ao não reter nenhum dado.',
          },
          {
            heading: 'Considerações Legais e Práticas',
            text: 'É importante entender que a assinatura visual adicionada pelo SlimPDF é uma representação gráfica da sua assinatura, e não uma assinatura digital criptográfica com certificado. Para muitos fins informais e contratuais, essa assinatura visual é suficiente e amplamente aceita. No entanto, para documentos que exigem validação legal com certificado digital (como escrituras em cartório ou documentos oficiais), você precisará de uma solução de assinatura digital certificada. Verifique os requisitos legais da sua jurisdição.',
          },
        ],
        faq: [
          { question: 'A assinatura tem validade legal?', answer: 'A assinatura visual adicionada pelo SlimPDF é aceita em muitos contextos informais e contratuais. No entanto, ela não é uma assinatura digital criptográfica com certificado. Para documentos que exigem validade legal certificada, consulte os requisitos específicos da sua jurisdição e considere soluções com certificado digital.' },
          { question: 'Minha assinatura fica armazenada em algum servidor?', answer: 'Não. Sua assinatura é criada e aplicada inteiramente no seu navegador. Ela não é armazenada, transmitida nem registrada em nenhum servidor. Cada vez que usar a ferramenta, você precisará criar sua assinatura novamente, o que garante máxima privacidade.' },
          { question: 'Posso posicionar a assinatura em qualquer lugar do documento?', answer: 'Sim. Você pode colocar sua assinatura em qualquer posição de qualquer página do documento. Basta clicar ou arrastar a assinatura até o local exato onde deseja que ela apareça. Também é possível ajustar o tamanho da assinatura.' },
          { question: 'Posso assinar um PDF que já tem outras assinaturas?', answer: 'Sim. Você pode adicionar sua assinatura a um documento que já contenha assinaturas de outras pessoas. Sua assinatura é adicionada como uma camada extra, sem afetar as assinaturas existentes nem o conteúdo original do documento.' },
          { question: 'Funciona no celular?', answer: 'Sim. A ferramenta funciona em qualquer dispositivo com um navegador moderno. Em celulares e tablets com tela sensível ao toque, você pode desenhar sua assinatura diretamente com o dedo, o que proporciona uma experiência natural e uma assinatura mais autêntica do que com o mouse.' },
        ],
      },
      'pdf-to-images': {
        heading: 'PDF para Imagens: Converta Páginas de PDF em Imagens de Alta Qualidade',
        sections: [
          {
            heading: 'Como Funciona a Conversão de PDF para Imagens',
            text: 'A ferramenta de conversão de PDF para imagens do SlimPDF renderiza cada página do seu documento PDF como uma imagem individual no formato PNG ou JPEG. O processo utiliza tecnologia de renderização do navegador para interpretar cada elemento do PDF — texto, gráficos vetoriais, imagens incorporadas e fontes — e gerar uma imagem rasterizada de alta resolução. Você pode controlar a qualidade e a resolução das imagens resultantes para equilibrar fidelidade visual e tamanho do arquivo.',
          },
          {
            heading: 'Aplicações Práticas da Conversão',
            text: 'Converter PDFs em imagens é útil em diversos cenários. As redes sociais não aceitam PDFs, mas aceitam imagens — converta as páginas principais de apresentações para compartilhá-las no LinkedIn ou no Instagram. Professores convertem slides para inseri-los em plataformas educacionais. Designers extraem páginas específicas para incluí-las em portfólios na web. Empresas convertem documentos para pré-visualização em sites. Também é útil para enviar informações por aplicativos de mensagem quando o destinatário não consegue abrir PDFs.',
          },
          {
            heading: 'Opções de Formato e Qualidade',
            text: 'O SlimPDF permite escolher entre o formato PNG (sem perda, ideal para textos e gráficos nítidos) e JPEG (comprimido, ideal para páginas com muitas fotografias). Você pode ajustar a resolução para obter imagens em alta definição para impressão ou imagens otimizadas para a web, com tamanhos de arquivo reduzidos. A configuração de qualidade do JPEG dá controle sobre o equilíbrio entre fidelidade visual e peso do arquivo, com opções que vão da qualidade baixa à máxima.',
          },
          {
            heading: 'Processamento Seguro no Navegador',
            text: 'Toda a conversão de PDF para imagens é feita localmente no seu navegador. Seu documento PDF nunca é enviado para servidores externos, garantindo a privacidade total do seu conteúdo. Isso é especialmente importante quando você converte documentos com informações confidenciais, dados pessoais, informações financeiras ou conteúdo protegido por direitos autorais. O processamento local também significa velocidade instantânea, sem depender da velocidade da sua conexão com a internet.',
          },
          {
            heading: 'Dicas para Obter Melhores Resultados',
            text: 'Para obter imagens de alta qualidade, selecione uma resolução maior (200-300 DPI) se pretende imprimir as imagens ou exibi-las em telas grandes. Para uso na web ou em redes sociais, 72-150 DPI é suficiente e gera arquivos mais leves. Escolha PNG para páginas com predominância de texto ou gráficos com linhas nítidas, e JPEG para páginas com fotografias. Se precisar converter muitas páginas, baixe todas as imagens juntas em um arquivo ZIP para mais praticidade.',
          },
        ],
        faq: [
          { question: 'Em quais formatos posso converter as páginas?', answer: 'Você pode converter as páginas do PDF para o formato PNG (sem perda, ideal para textos e gráficos) ou JPEG (comprimido, ideal para fotografias). Cada formato tem vantagens conforme o tipo de conteúdo e o uso previsto das imagens resultantes.' },
          { question: 'Posso converter apenas algumas páginas do PDF?', answer: 'Sim. Você pode selecionar páginas específicas para converter ou converter todas as páginas do documento. Assim, é possível extrair apenas as imagens de que você precisa, sem processar o documento inteiro.' },
          { question: 'Qual é a resolução das imagens geradas?', answer: 'Você pode configurar a resolução conforme sua necessidade. Opções de alta resolução produzem imagens nítidas, ideais para impressão, enquanto resoluções menores geram arquivos mais leves, perfeitos para uso na web e em meios digitais.' },
          { question: 'A qualidade do texto é preservada nas imagens?', answer: 'Sim, com resoluções adequadas. A partir de 200 DPI, o texto fica nítido e legível. Escolha o formato PNG para a melhor fidelidade em textos, já que é um formato sem perda que preserva cada detalhe da renderização.' },
          { question: 'Posso baixar todas as imagens de uma vez?', answer: 'Sim. O SlimPDF permite baixar as imagens individualmente ou todas juntas em um arquivo ZIP compactado, o que é especialmente prático ao converter documentos com muitas páginas.' },
        ],
      },
      'images-to-pdf': {
        heading: 'Imagens para PDF: Crie Documentos PDF a Partir das Suas Imagens',
        sections: [
          {
            heading: 'Como Funciona a Conversão de Imagens para PDF',
            text: 'A ferramenta de imagens para PDF do SlimPDF recebe uma ou mais imagens (JPEG, PNG, WebP) e as combina em um documento PDF em que cada imagem ocupa uma página. Usando a biblioteca pdf-lib, cada imagem é incorporada a uma página PDF com dimensões ajustadas para um enquadramento ideal. O processo calcula automaticamente a orientação e o tamanho de página adequados com base nas proporções de cada imagem, garantindo que o conteúdo visual não seja cortado nem distorcido.',
          },
          {
            heading: 'Casos de Uso Populares',
            text: 'Criar PDFs a partir de imagens é uma necessidade frequente. Fotógrafos reúnem seleções de fotos em portfólios PDF profissionais. Estudantes combinam fotos de anotações à mão ou do quadro em um único documento organizado. Empresas criam catálogos de produtos a partir de fotografias individuais. Corretores de imóveis geram documentos com fotos dos imóveis. Profissionais de saúde digitalizam registros fotográficos em documentos estruturados para prontuários.',
          },
          {
            heading: 'Opções de Configuração',
            text: 'O SlimPDF oferece controle sobre como as imagens são organizadas no PDF resultante. Você pode reordenar as imagens arrastando-as para a posição desejada antes de gerar o PDF. A ferramenta ajusta automaticamente a orientação da página (retrato ou paisagem) de acordo com cada imagem, ou você pode forçar uma orientação uniforme. Também é possível configurar as margens e o ajuste da imagem dentro da página para obter a aparência profissional desejada.',
          },
          {
            heading: 'Privacidade e Processamento Local',
            text: 'Todas as imagens são processadas e combinadas diretamente no seu navegador. Elas não são enviadas para servidores externos, o que garante a privacidade absoluta do seu conteúdo visual. Isso é fundamental quando você trabalha com fotografias pessoais, documentos de identidade digitalizados, imagens médicas, evidências fotográficas ou qualquer conteúdo visual sensível. O processamento local também significa que a velocidade da conversão não depende da sua conexão com a internet.',
          },
          {
            heading: 'Recomendações para Melhores Resultados',
            text: 'Para obter PDFs de alta qualidade, use imagens com boa resolução (pelo menos 300 DPI para impressão e 150 DPI para tela). Organize as imagens na ordem desejada antes de gerar o PDF. Se as imagens tiverem orientações diferentes, a ferramenta as ajustará automaticamente. Para documentos profissionais, use imagens com dimensões consistentes. Confira o PDF gerado antes de compartilhá-lo para garantir que todas as imagens estejam corretas.',
          },
        ],
        faq: [
          { question: 'Quais formatos de imagem posso usar?', answer: 'O SlimPDF aceita imagens nos formatos JPEG, PNG e WebP. Esses são os formatos de imagem mais comuns e atendem à maioria das necessidades. As imagens podem ter qualquer resolução e proporção.' },
          { question: 'Posso mudar a ordem das imagens no PDF?', answer: 'Sim. Você pode arrastar e soltar as imagens para reorganizá-las na ordem desejada antes de gerar o PDF. A ordem em que elas aparecem na pré-visualização será a ordem das páginas no documento final.' },
          { question: 'A qualidade das imagens diminui ao convertê-las para PDF?', answer: 'As imagens são incorporadas ao PDF com sua qualidade original. Nenhuma recompressão adicional é aplicada às imagens JPEG, e as imagens PNG mantêm sua qualidade sem perda. O resultado é um PDF com a mesma fidelidade visual das imagens originais.' },
          { question: 'Existe um limite de quantidade de imagens?', answer: 'Não há um limite rígido imposto pelo SlimPDF. Você pode combinar quantas imagens seu navegador conseguir manipular na memória. Para coleções muito grandes, considere processá-las em lotes para um desempenho ideal.' },
          { question: 'O PDF resultante é compatível com todos os leitores?', answer: 'Sim. O PDF gerado segue o padrão PDF e é compatível com todos os leitores de PDF populares: Adobe Acrobat, navegadores web, leitores de documentos para celular e qualquer aplicativo que suporte o formato PDF.' },
        ],
      },
      'protect-pdf': {
        heading: 'Proteger PDF: Criptografe Seus Documentos com Senha',
        sections: [
          {
            heading: 'Como Funciona a Proteção de PDF',
            text: 'A ferramenta de proteção de PDF do SlimPDF aplica criptografia baseada em senha ao seu documento PDF. O processo utiliza algoritmos de criptografia padrão do formato PDF para proteger o conteúdo do documento. Você pode definir uma senha de abertura, exigida para visualizar o documento, e/ou uma senha de proprietário, que controla as permissões de edição, impressão e cópia. Toda a criptografia é feita localmente no seu navegador com a pdf-lib, sem enviar seu documento nem sua senha para nenhum servidor.',
          },
          {
            heading: 'Tipos de Proteção Disponíveis',
            text: 'O SlimPDF oferece dois níveis de proteção por senha. A senha de abertura (de usuário) impede que qualquer pessoa sem a senha abra e visualize o documento — é a proteção mais forte. A senha de proprietário permite visualizar o documento, mas restringe ações específicas, como editar, imprimir, copiar texto ou extrair páginas. Você pode usar as duas senhas ao mesmo tempo para máxima segurança: uma para abrir e outra, diferente, para controlar as permissões de edição.',
          },
          {
            heading: 'Cenários de Uso para Proteção',
            text: 'Proteger PDFs com senha é essencial em muitas situações. Empresas protegem relatórios financeiros, planos estratégicos e documentos de recursos humanos. Advogados criptografam contratos e documentos jurídicos sensíveis. Profissionais de saúde protegem prontuários e resultados de exames. Professores protegem provas e gabaritos. Freelancers protegem propostas e orçamentos antes de o cliente aceitar. A proteção é crucial ao enviar documentos por e-mail ou armazená-los na nuvem.',
          },
          {
            heading: 'Segurança do Processo de Criptografia',
            text: 'O aspecto mais importante ao proteger um PDF é a segurança do próprio processo. Com o SlimPDF, tanto o seu documento quanto a senha escolhida são processados exclusivamente no seu navegador. Nenhum dado é transmitido para servidores externos, o que elimina completamente o risco de interceptação. Diferentemente de serviços em nuvem, em que seu documento e sua senha passam por servidores de terceiros, o SlimPDF garante que só você conheça a senha do seu documento o tempo todo.',
          },
          {
            heading: 'Dicas para Senhas Seguras',
            text: 'Para máxima segurança, use senhas com pelo menos 12 caracteres que combinem letras maiúsculas, minúsculas, números e símbolos especiais. Evite senhas previsíveis, como nomes, datas de nascimento ou sequências simples. Use senhas diferentes para a senha de abertura e a de proprietário. Guarde suas senhas em um gerenciador de senhas seguro — se você esquecer a senha de abertura, não conseguirá recuperar o acesso ao documento. Compartilhe a senha por um canal diferente daquele usado para enviar o documento.',
          },
        ],
        faq: [
          { question: 'O que acontece se eu esquecer a senha?', answer: 'Se você esquecer a senha de abertura, não conseguirá acessar o conteúdo do documento protegido. O SlimPDF não armazena senhas nem tem como recuperá-las. É fundamental guardar a senha em um local seguro, como um gerenciador de senhas.' },
          { question: 'Quão segura é a criptografia?', answer: 'O SlimPDF utiliza os algoritmos de criptografia padrão do formato PDF. Para documentos altamente sensíveis, combine a proteção por senha com outras medidas de segurança, como armazenamento criptografado e transmissão segura do arquivo.' },
          { question: 'Minha senha é enviada para algum servidor?', answer: 'Não. Tanto o seu documento quanto a senha são processados inteiramente no seu navegador. Nenhum dado sai do seu dispositivo. Esse é o método mais seguro possível para proteger um PDF, pois elimina qualquer risco de interceptação.' },
          { question: 'Posso restringir apenas a impressão ou a cópia?', answer: 'Sim. Com a senha de proprietário, você pode configurar permissões específicas, como permitir a visualização, mas restringir a impressão, a cópia de texto, a edição ou a extração de páginas. Isso é útil quando você quer que outras pessoas leiam o documento sem modificá-lo.' },
          { question: 'Os leitores de PDF respeitam a proteção?', answer: 'Leitores de PDF confiáveis, como o Adobe Acrobat, navegadores web e aplicativos oficiais para celular, respeitam a proteção por senha. No entanto, é importante saber que a proteção por senha de proprietário é mais fácil de contornar do que a senha de abertura.' },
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
      'split-pdf': {
        title: 'Dividir PDF',
        description: 'Extrae páginas específicas o rangos de páginas de un documento PDF.',
        metaTitle: 'Dividir PDF — Extraer Páginas de PDF Gratis',
        metaDescription: 'Divide archivos PDF y extrae páginas específicas o rangos de páginas. 100% gratis y privado — los archivos nunca salen de tu navegador.',
        metaKeywords: ['dividir pdf', 'extraer páginas pdf', 'separar pdf', 'cortar pdf', 'dividir pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        pageRange: 'Rango de Páginas',
        pageRangeHelp: 'ej. 1-3, 5, 8-10',
        split: 'Dividir PDF',
        splitting: 'Dividiendo PDF...',
        extracting: 'Extrayendo páginas...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al dividir el PDF. El archivo puede estar corrupto o protegido con contraseña.',
        errorRange: 'Rango de páginas no válido. Verifica el formato y los números de página.',
        splitComplete: '¡División Completada!',
        downloadBtn: 'Descargar PDF Dividido',
        pageCount: '{count} páginas',
      },
      'rotate-pdf': {
        title: 'Rotar PDF',
        description: 'Rota todas o páginas individuales de un documento PDF a 90, 180 o 270 grados.',
        metaTitle: 'Rotar PDF — Rota Páginas de PDF Gratis',
        metaDescription: 'Rota páginas de PDF a 90, 180 o 270 grados. 100% gratis y privado — los archivos nunca salen de tu navegador.',
        metaKeywords: ['rotar pdf', 'girar pdf', 'rotar páginas pdf', 'voltear pdf', 'rotar pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        rotateAll: 'Rotar Todas las Páginas',
        rotateCW: '90° Sentido horario',
        rotateCCW: '90° Sentido antihorario',
        rotate180: '180°',
        rotating: 'Rotando páginas...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al rotar el PDF. El archivo puede estar corrupto o protegido con contraseña.',
        rotateComplete: '¡Rotación Completada!',
        downloadBtn: 'Descargar PDF Rotado',
        pageCount: '{count} páginas',
        page: 'Página',
      },
      'delete-pages': {
        title: 'Eliminar Páginas de PDF',
        description: 'Elimina páginas específicas de un documento PDF de forma rápida y sencilla.',
        metaTitle: 'Eliminar Páginas de PDF — Quitar Páginas de PDF Gratis',
        metaDescription: 'Elimina páginas no deseadas de documentos PDF. 100% gratis y privado — los archivos nunca salen de tu navegador.',
        metaKeywords: ['eliminar páginas pdf', 'quitar páginas pdf', 'borrar páginas pdf', 'remover páginas pdf', 'editor pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        pagesToDelete: 'Páginas a Eliminar',
        pagesToDeleteHelp: 'ej. 1, 3, 5-7',
        deleteBtn: 'Eliminar Páginas',
        deleting: 'Eliminando páginas...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al eliminar páginas. El archivo puede estar corrupto o protegido con contraseña.',
        errorRange: 'Rango de páginas no válido. Verifica el formato y los números de página.',
        deleteComplete: '¡Eliminación Completada!',
        downloadBtn: 'Descargar PDF Actualizado',
        pageCount: '{count} páginas',
        remaining: '{count} páginas restantes',
      },
      'organize-pdf': {
        title: 'Organizar PDF',
        description: 'Arrastra y suelta para reordenar páginas dentro de un documento PDF.',
        metaTitle: 'Organizar PDF — Reordena Páginas de PDF Gratis',
        metaDescription: 'Reordena páginas en un PDF arrastrando y soltando. 100% gratis y privado — los archivos nunca salen de tu navegador.',
        metaKeywords: ['organizar pdf', 'reordenar páginas pdf', 'reorganizar pdf', 'orden de páginas pdf', 'organizador pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        dragToReorder: 'Arrastra las páginas para reordenarlas',
        applyOrder: 'Aplicar Nuevo Orden',
        organizing: 'Reorganizando páginas...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al organizar el PDF. El archivo puede estar corrupto o protegido con contraseña.',
        organizeComplete: '¡Reorganización Completada!',
        downloadBtn: 'Descargar PDF Organizado',
        pageCount: '{count} páginas',
        page: 'Página',
      },
      'watermark-pdf': {
        title: 'Marca de Agua en PDF',
        description: 'Añade marcas de agua de texto personalizadas a tus documentos PDF para protección o marca.',
        metaTitle: 'Marca de Agua en PDF — Añadir Marcas de Agua a PDF Gratis',
        metaDescription: 'Añade marcas de agua de texto personalizadas a documentos PDF. Elige posición, tamaño, color y opacidad. 100% gratis y privado.',
        metaKeywords: ['marca de agua pdf', 'añadir marca de agua pdf', 'watermark pdf', 'sello pdf', 'marca de agua pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        watermarkText: 'Texto de Marca de Agua',
        watermarkPlaceholder: 'ej. CONFIDENCIAL',
        fontSize: 'Tamaño de Fuente',
        opacity: 'Opacidad',
        position: 'Posición',
        center: 'Centro',
        diagonal: 'Diagonal',
        topLeft: 'Superior Izquierda',
        topRight: 'Superior Derecha',
        bottomLeft: 'Inferior Izquierda',
        bottomRight: 'Inferior Derecha',
        color: 'Color',
        applying: 'Aplicando marca de agua...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al añadir la marca de agua. El archivo puede estar corrupto o protegido con contraseña.',
        errorNoText: 'Por favor, ingresa el texto de la marca de agua.',
        watermarkComplete: '¡Marca de Agua Aplicada!',
        downloadBtn: 'Descargar PDF con Marca de Agua',
      },
      'crop-pdf': {
        title: 'Recortar PDF',
        description: 'Recorta márgenes y ajusta el área visible de las páginas del PDF.',
        metaTitle: 'Recortar PDF — Recorta Márgenes de PDF Gratis',
        metaDescription: 'Recorta y ajusta los márgenes de páginas PDF. Ajusta superior, inferior, izquierdo y derecho. 100% gratis y privado.',
        metaKeywords: ['recortar pdf', 'cortar pdf', 'márgenes pdf', 'recortar páginas pdf', 'recortar pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        topMargin: 'Superior',
        bottomMargin: 'Inferior',
        leftMargin: 'Izquierdo',
        rightMargin: 'Derecho',
        unit: 'Unidad',
        mm: 'mm',
        percent: '%',
        cropping: 'Recortando páginas...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al recortar el PDF. El archivo puede estar corrupto o protegido con contraseña.',
        cropComplete: '¡Recorte Completado!',
        downloadBtn: 'Descargar PDF Recortado',
        pageCount: '{count} páginas',
        cropBtn: 'Recortar PDF',
        allPages: 'Todas las páginas',
      },
      'sign-pdf': {
        title: 'Firmar PDF',
        description: 'Dibuja tu firma y colócala en cualquier página de un documento PDF.',
        metaTitle: 'Firmar PDF — Añadir Firma a PDF Gratis',
        metaDescription: 'Dibuja y añade tu firma a documentos PDF. Elige página, posición y tamaño. 100% gratis y privado.',
        metaKeywords: ['firmar pdf', 'añadir firma pdf', 'firma pdf', 'firma electrónica pdf', 'firmar pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        drawSignature: 'Dibuja Tu Firma',
        clearSignature: 'Borrar',
        signPage: 'Firmar en Página',
        pageNumber: 'Página {number}',
        signaturePosition: 'Posición',
        signatureSize: 'Tamaño',
        applySignature: 'Aplicar Firma',
        signing: 'Aplicando firma...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al firmar el PDF. El archivo puede estar corrupto o protegido con contraseña.',
        errorNoSignature: 'Por favor, dibuja tu firma primero.',
        signComplete: '¡Firma Aplicada!',
        downloadBtn: 'Descargar PDF Firmado',
        pageCount: '{count} páginas',
      },
      'pdf-to-images': {
        title: 'PDF a Imágenes',
        description: 'Convierte cada página de un documento PDF en imágenes de alta calidad.',
        metaTitle: 'PDF a Imágenes — Convierte Páginas de PDF a Imágenes Gratis',
        metaDescription: 'Convierte páginas de PDF a imágenes JPEG, PNG o WebP. Elige calidad y escala. 100% gratis y privado.',
        metaKeywords: ['pdf a imagen', 'pdf a jpg', 'pdf a png', 'convertir pdf a imagen', 'conversor pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        format: 'Formato',
        quality: 'Calidad',
        scale: 'Escala',
        converting: 'Convirtiendo páginas...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al convertir el PDF. El archivo puede estar corrupto o protegido con contraseña.',
        convertComplete: '¡Conversión Completada!',
        downloadAll: 'Descargar Todo',
        downloadBtn: 'Descargar',
        pageCount: '{count} páginas',
        page: 'Página',
      },
      'images-to-pdf': {
        title: 'Imágenes a PDF',
        description: 'Combina múltiples imágenes en un único documento PDF.',
        metaTitle: 'Imágenes a PDF — Crea PDF desde Imágenes Gratis',
        metaDescription: 'Convierte y combina múltiples imágenes en un único documento PDF. Elige tamaño de página y orientación. 100% gratis y privado.',
        metaKeywords: ['imágenes a pdf', 'jpg a pdf', 'png a pdf', 'convertir imágenes a pdf', 'imagen a pdf gratis'],
        dropLabel: 'Arrastra tus imágenes aquí',
        dropSublabel: 'JPEG, PNG o WebP — múltiples archivos soportados',
        pageSize: 'Tamaño de Página',
        a4: 'A4',
        letter: 'Carta',
        fitToImage: 'Ajustar a Imagen',
        orientation: 'Orientación',
        portrait: 'Vertical',
        landscape: 'Horizontal',
        auto: 'Automático',
        margin: 'Margen',
        noMargin: 'Sin margen',
        smallMargin: 'Pequeño',
        mediumMargin: 'Mediano',
        creating: 'Creando PDF...',
        errorInvalid: 'Por favor, selecciona archivos de imagen válidos (JPEG, PNG, WebP).',
        errorFailed: 'Error al crear el PDF a partir de las imágenes.',
        createComplete: '¡PDF Creado!',
        downloadBtn: 'Descargar PDF',
        imageCount: '{count} imágenes',
        clearAll: 'Limpiar todo',
      },
      'protect-pdf': {
        title: 'Proteger PDF',
        description: 'Añade protección con contraseña a tus documentos PDF para restringir el acceso.',
        metaTitle: 'Proteger PDF — Protege PDF con Contraseña Gratis',
        metaDescription: 'Añade protección con contraseña a documentos PDF. Asegura tus archivos con cifrado. 100% gratis y privado.',
        metaKeywords: ['proteger pdf', 'contraseña pdf', 'cifrar pdf', 'seguridad pdf', 'proteger pdf gratis'],
        dropLabel: 'Arrastra tu PDF aquí',
        dropSublabel: 'o haz clic para buscar',
        changeFile: 'Cambiar archivo',
        password: 'Contraseña',
        confirmPassword: 'Confirmar Contraseña',
        protecting: 'Cifrando PDF...',
        errorInvalid: 'Por favor, selecciona un archivo PDF válido.',
        errorFailed: 'Error al proteger el PDF. El archivo puede estar corrupto.',
        errorNoPassword: 'Por favor, ingresa una contraseña.',
        errorMismatch: 'Las contraseñas no coinciden.',
        protectComplete: '¡PDF Protegido!',
        downloadBtn: 'Descargar PDF Protegido',
        pageCount: '{count} páginas',
        strength: 'Fortaleza de Contraseña',
        weak: 'Débil',
        medium: 'Media',
        strong: 'Fuerte',
      },
    },
    pages: {
      about: {
        metaTitle: 'Acerca de SlimPDF — Herramientas Gratis de PDF e Imagen',
        metaDescription: 'Conoce SlimPDF, un conjunto gratuito de herramientas de PDF e imagen que procesa todo en tu navegador para total privacidad.',
        metaKeywords: ['acerca de slimpdf', 'herramientas pdf gratis', 'herramienta pdf privacidad', 'compresor pdf navegador'],
        title: 'Acerca de SlimPDF',
        content: `<h2>¿Qué es SlimPDF?</h2>
<p>SlimPDF es una colección gratuita de herramientas en línea para trabajar con documentos PDF e imágenes. Nuestras herramientas incluyen un compresor de PDF, un fusionador de PDF, un compresor de imágenes, un redimensionador de imágenes y un conversor de formato de imagen. Todas las herramientas están diseñadas para ser rápidas, fáciles de usar y completamente gratuitas — sin registro, sin marcas de agua, sin límites de tamaño de archivo.</p>

<h2>Nuestro Enfoque de Privacidad</h2>
<p>Lo que diferencia a SlimPDF de prácticamente todas las demás herramientas en línea de PDF e imagen es nuestro enfoque hacia la privacidad. <strong>Tus archivos nunca salen de tu dispositivo.</strong> Todo el procesamiento ocurre directamente en tu navegador web utilizando tecnología JavaScript del lado del cliente. Ningún archivo se sube a ningún servidor — jamás.</p>
<p>La mayoría de las herramientas en línea de PDF e imagen requieren que subas tus archivos a sus servidores para procesarlos. Esto significa que tus documentos sensibles, fotos personales y archivos privados pasan por infraestructura de terceros. Con SlimPDF, ese riesgo simplemente no existe. Una vez que la página se carga, las herramientas incluso funcionan sin conexión a internet.</p>

<h2>Cómo Funciona</h2>
<p>SlimPDF utiliza APIs modernas del navegador para manejar el procesamiento de archivos. Las operaciones de PDF están impulsadas por la biblioteca <strong>pdf-lib</strong>, que puede crear, modificar y comprimir documentos PDF completamente en JavaScript. Las operaciones de imagen usan la <strong>Canvas API</strong> nativa del navegador, que proporciona manipulación de imágenes de alto rendimiento sin dependencias externas.</p>
<p>Cuando seleccionas un archivo, se lee en la memoria de tu navegador. La herramienta realiza la operación solicitada (compresión, fusión, redimensionamiento o conversión de formato) utilizando estas bibliotecas del lado del cliente. El resultado queda disponible para descargar — todo sin ninguna solicitud de red a un servidor remoto.</p>

<h2>Por qué Creamos SlimPDF</h2>
<p>Creemos que las herramientas básicas de archivos deben ser gratuitas, privadas y accesibles para todos. Muchos servicios existentes imponen límites artificiales, requieren creación de cuenta, añaden marcas de agua o cobran suscripciones por operaciones simples como comprimir un PDF o redimensionar una imagen. Peor aún, la mayoría sube tus archivos a sus servidores, creando riesgos innecesarios de privacidad.</p>
<p>SlimPDF fue creado para ser la alternativa: un conjunto de herramientas potentes y sin compromisos que respetan tu privacidad y no cuestan nada. Ya seas estudiante, profesional o usuario casual, SlimPDF está aquí para ayudarte.</p>

<h2>Tecnología</h2>
<p>SlimPDF está construido con <strong>Next.js</strong>, un framework web moderno para aplicaciones rápidas y optimizadas para SEO. El sitio se genera estáticamente y se despliega en una CDN global para tiempos de carga rápidos en todo el mundo. Todas las herramientas funcionan completamente en tu navegador — no hay servidor backend procesando tus archivos.</p>

<h2>Contacto</h2>
<p>¿Preguntas, comentarios o consultas de colaboración? Contáctanos en <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Política de Privacidad — SlimPDF',
        metaDescription: 'Política de privacidad de SlimPDF. Tus archivos nunca salen del navegador — todo el procesamiento se hace localmente.',
        metaKeywords: ['slimpdf privacidad', 'política de privacidad', 'protección de datos', 'herramienta pdf sin subida'],
        title: 'Política de Privacidad',
        content: `<p><em>Última actualización: 15 de marzo de 2026</em></p>

<h2>Resumen</h2>
<p>SlimPDF ("nosotros", "nuestro") está comprometido con proteger tu privacidad. Esta Política de Privacidad explica cómo manejamos tu información cuando utilizas nuestro sitio web en <strong>slimpdf.org</strong>.</p>

<h2>Procesamiento de Archivos</h2>
<p><strong>Tus archivos nunca salen de tu dispositivo.</strong> Todo el procesamiento de PDF e imagen en SlimPDF ocurre completamente en tu navegador web utilizando JavaScript del lado del cliente. Ningún archivo se sube a nuestros servidores ni a servidores de terceros. No tenemos acceso a ningún archivo que proceses con nuestras herramientas.</p>
<p>Esto significa:</p>
<ul>
<li>No podemos ver, acceder ni almacenar tus archivos</li>
<li>Ningún dato de archivo se transmite por internet</li>
<li>Tus archivos permanecen en tu dispositivo en todo momento</li>
<li>Las herramientas funcionan sin conexión una vez que la página se ha cargado</li>
</ul>

<h2>Información que Recopilamos</h2>
<p>No recopilamos información personal como nombres, direcciones de correo electrónico o credenciales de cuenta. No existe un sistema de registro o inicio de sesión.</p>
<p>Podemos recopilar datos de uso anónimos y agregados a través de los siguientes servicios:</p>

<h3>Google AdSense</h3>
<p>Utilizamos Google AdSense para mostrar anuncios. Google puede usar cookies y tecnologías similares para mostrar anuncios basados en tus visitas anteriores a este y otros sitios web. Puedes desactivar la publicidad personalizada visitando la <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Configuración de Anuncios de Google</a>.</p>

<h3>Analítica</h3>
<p>Podemos utilizar servicios de analítica para comprender cómo los visitantes usan nuestro sitio web. Estos datos son anónimos y agregados, y pueden incluir información como páginas visitadas, tiempo en el sitio, tipo de navegador y tipo de dispositivo. No se recopila información de identificación personal.</p>

<h2>Cookies</h2>
<p>SlimPDF utiliza únicamente una entrada de localStorage para recordar tu preferencia de modo oscuro/claro. Los servicios de terceros (como Google AdSense) pueden establecer sus propias cookies. Puedes gestionar las preferencias de cookies en la configuración de tu navegador.</p>

<h2>Enlaces de Terceros</h2>
<p>Nuestro sitio web puede contener enlaces a sitios externos. No somos responsables de las prácticas de privacidad de esos sitios web.</p>

<h2>Seguridad de Datos</h2>
<p>Dado que no recopilamos ni almacenamos tus archivos o datos personales, no existe riesgo de violación de datos que involucre tus documentos. El sitio web se sirve a través de HTTPS para garantizar una comunicación segura.</p>

<h2>Cambios a Esta Política</h2>
<p>Podemos actualizar esta Política de Privacidad periódicamente. Los cambios se publicarán en esta página con una fecha actualizada. El uso continuado del sitio web después de los cambios constituye la aceptación de la política actualizada.</p>

<h2>Contacto</h2>
<p>Si tienes preguntas sobre esta Política de Privacidad, contáctanos en <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Términos de Uso — SlimPDF',
        metaDescription: 'Términos de uso de SlimPDF. Comprende los términos y condiciones para usar nuestras herramientas gratuitas.',
        metaKeywords: ['slimpdf términos', 'términos de uso', 'términos de servicio', 'política de uso'],
        title: 'Términos de Uso',
        content: `<p><em>Última actualización: 15 de marzo de 2026</em></p>

<h2>Aceptación de los Términos</h2>
<p>Al acceder y utilizar SlimPDF ("el Servicio"), disponible en <strong>slimpdf.org</strong>, aceptas quedar vinculado por estos Términos de Uso. Si no estás de acuerdo con alguna parte de estos términos, por favor no utilices el Servicio.</p>

<h2>Descripción del Servicio</h2>
<p>SlimPDF proporciona herramientas en línea gratuitas para el procesamiento de documentos PDF e imágenes, incluyendo compresión, fusión, redimensionamiento y conversión de formato. Todo el procesamiento de archivos se realiza localmente en tu navegador web. Ningún archivo se sube a nuestros servidores.</p>

<h2>Uso del Servicio</h2>
<p>Puedes utilizar SlimPDF para fines personales y comerciales, sujeto a las siguientes condiciones:</p>
<ul>
<li>No utilizarás el Servicio para ningún fin ilegal</li>
<li>No intentarás interferir ni interrumpir el Servicio</li>
<li>No intentarás acceder al Servicio mediante medios automatizados (bots, scrapers) a un ritmo que pueda perjudicar el Servicio para otros usuarios</li>
<li>No redistribuirás ni revenderás el Servicio como propio</li>
</ul>

<h2>Propiedad Intelectual</h2>
<p>El nombre, logotipo, diseño del sitio web y contenido original de SlimPDF son propiedad de SlimPDF. No puedes copiar, modificar ni distribuir nuestra marca o contenido del sitio web sin permiso. Las herramientas utilizan bibliotecas de código abierto, cada una regida por sus respectivas licencias.</p>

<h2>Archivos del Usuario</h2>
<p>Conservas la propiedad total de cualquier archivo que proceses con SlimPDF. Dado que todo el procesamiento ocurre en tu navegador, nunca tenemos acceso a tus archivos. Eres responsable de asegurar que tienes derecho a procesar los archivos que utilizas con nuestras herramientas.</p>

<h2>Exención de Garantías</h2>
<p>SlimPDF se proporciona "tal cual" y "según disponibilidad" sin garantías de ningún tipo, ya sean expresas o implícitas. No garantizamos que:</p>
<ul>
<li>El Servicio será ininterrumpido o libre de errores</li>
<li>Los resultados de las herramientas cumplirán con tus requisitos específicos</li>
<li>Cualquier defecto en el Servicio será corregido</li>
</ul>
<p>Aunque nos esforzamos por la precisión y fiabilidad, los resultados del procesamiento de archivos pueden variar según el archivo de entrada. Recomendamos verificar el resultado antes de confiar en él para fines críticos.</p>

<h2>Limitación de Responsabilidad</h2>
<p>En la máxima extensión permitida por la ley, SlimPDF y sus operadores no serán responsables de ningún daño directo, indirecto, incidental, especial o consecuente derivado del uso o la imposibilidad de uso del Servicio.</p>

<h2>Publicidad</h2>
<p>SlimPDF muestra anuncios a través de Google AdSense para apoyar el funcionamiento gratuito del Servicio. El contenido publicitario es proporcionado por Google y sus socios y no está respaldado por SlimPDF.</p>

<h2>Cambios a los Términos</h2>
<p>Podemos modificar estos Términos de Uso en cualquier momento. Los cambios serán efectivos inmediatamente después de su publicación en esta página. El uso continuado del Servicio después de los cambios constituye la aceptación de los términos actualizados.</p>

<h2>Ley Aplicable</h2>
<p>Estos Términos se regirán e interpretarán de acuerdo con las leyes de Brasil, sin tener en cuenta sus disposiciones sobre conflictos de leyes.</p>

<h2>Contacto</h2>
<p>Si tienes preguntas sobre estos Términos, contáctanos en <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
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
        heading: 'Todo lo que Necesitas Saber Sobre la Compresión de PDF',
        sections: [
          {
            heading: 'Cómo Funciona la Compresión de PDF',
            text: 'Los archivos PDF pueden contener una variedad de elementos: texto, fuentes, imágenes, gráficos vectoriales, metadatos y tablas de referencia interna. Con el tiempo, a medida que los documentos se editan y guardan, los PDFs pueden acumular datos redundantes que aumentan el tamaño del archivo sin añadir contenido visible. El compresor de SlimPDF funciona reconstruyendo la estructura interna del PDF desde cero. Copia todas las páginas en un documento nuevo y limpio, utiliza compresión de flujo de objetos para reducir la sobrecarga interna y opcionalmente elimina los metadatos. El resultado es un PDF más ligero que se ve idéntico al original.',
          },
          {
            heading: 'Por qué Importa el Tamaño del Archivo',
            text: 'Los archivos PDF grandes causan problemas en muchas situaciones cotidianas. Los proveedores de correo electrónico generalmente limitan el tamaño de los archivos adjuntos a 10-25 MB. Los formularios de carga en sitios web, solicitudes de empleo y portales gubernamentales a menudo tienen límites aún más estrictos. Los PDFs grandes tardan más en descargarse con conexiones lentas y consumen más almacenamiento en tu dispositivo. Al comprimir tus PDFs, los haces más fáciles de compartir, subir y almacenar — sin sacrificar el contenido ni la calidad visual de tus documentos.',
          },
          {
            heading: 'Privacidad Total con Procesamiento del Lado del Cliente',
            text: 'La mayoría de las herramientas de PDF en línea requieren que subas tu archivo a un servidor remoto donde se realiza la compresión. Esto significa que tus documentos sensibles — contratos, registros médicos, estados financieros, documentos de identidad — pasan por infraestructura de terceros. Con SlimPDF, este riesgo no existe. Todo el proceso de compresión se ejecuta en tu navegador usando la biblioteca pdf-lib de JavaScript. Tu PDF se lee en la memoria local, se procesa y el resultado queda disponible para descargar — todo sin enviar un solo byte a ningún servidor. La herramienta incluso funciona sin conexión una vez que la página se ha cargado.',
          },
          {
            heading: 'Elegir el Nivel de Compresión Adecuado',
            text: 'SlimPDF ofrece tres niveles de compresión. La compresión baja preserva todos los metadatos y utiliza una optimización interna mínima, ideal cuando necesitas el menor cambio posible en el archivo. La compresión media aplica codificación de flujo de objetos para un buen equilibrio entre reducción de tamaño y preservación de metadatos. La compresión alta elimina todos los metadatos (título, autor, asunto, palabras clave, productor, creador) además de la optimización estructural completa, proporcionando la máxima reducción de tamaño. Para la mayoría de los casos, la compresión media ofrece el mejor compromiso.',
          },
          {
            heading: 'Consejos para Mejores Resultados',
            text: 'La compresión de PDF funciona mejor en archivos con estructuras internas redundantes o metadatos extensos. Los documentos escaneados (que son esencialmente imágenes grandes incrustadas en un PDF) pueden ver reducciones menores porque los datos de imagen ya están comprimidos. Para mejores resultados con PDFs escaneados, considera escanear a una resolución más baja (DPI) o usar un paso dedicado de compresión de imagen antes de crear el PDF. Si necesitas reducir un PDF que contiene muchas imágenes de alta resolución, prueba el nivel de compresión alto para maximizar el ahorro.',
          },
        ],
        faq: [
          { question: '¿Cómo funciona la compresión de PDF?', answer: 'SlimPDF comprime tu PDF reconstruyendo su estructura interna, eliminando datos redundantes y usando flujos de objetos para reducir el tamaño del archivo. Todo sucede directamente en tu navegador — tu archivo nunca se sube a ningún servidor.' },
          { question: '¿Mi archivo está seguro al comprimir?', answer: 'Sí, al 100%. Tu PDF nunca sale de tu navegador. Toda la compresión se realiza localmente usando JavaScript del lado del cliente. Ningún dato se envía a ningún servidor, haciéndolo completamente privado y seguro.' },
          { question: '¿Cuánto puedo reducir el tamaño de mi PDF?', answer: 'Los resultados varían según el contenido del PDF. Los PDFs con muchos metadatos o estructuras internas redundantes pueden ver reducciones significativas. El nivel de compresión alto elimina metadatos para máximo ahorro. Las reducciones típicas van del 5% al 40%.' },
          { question: '¿Este compresor de PDF es gratuito?', answer: 'Sí, SlimPDF es completamente gratuito sin necesidad de registro. No hay límites de archivos, ni marcas de agua, ni tarifas ocultas. Incluso funciona sin conexión una vez que la página se ha cargado.' },
          { question: '¿Puedo comprimir PDFs protegidos con contraseña?', answer: 'SlimPDF puede intentar abrir PDFs cifrados, pero los resultados dependen del tipo de protección. Algunos métodos de cifrado impedirán que el archivo sea procesado. Si tu PDF no se comprime, intenta eliminar la protección con contraseña primero.' },
        ],
      },
      'merge-pdf': {
        heading: 'Todo lo que Necesitas Saber Sobre la Fusión de PDFs',
        sections: [
          {
            heading: 'Cómo Funciona la Fusión de PDFs',
            text: 'El fusionador de PDF de SlimPDF crea un nuevo documento en blanco y copia las páginas de cada uno de tus PDFs de origen, preservando el contenido, las dimensiones y el formato originales de cada página. La herramienta utiliza la biblioteca pdf-lib para manejar este proceso completamente en tu navegador. Puedes añadir cualquier número de archivos y reordenarlos antes de fusionarlos para obtener la secuencia exacta que necesitas. El PDF fusionado resultante contiene todas las páginas en el orden que hayas elegido.',
          },
          {
            heading: 'Cuándo Necesitas Fusionar PDFs',
            text: 'Combinar documentos PDF es una necesidad común en muchos contextos. Podrías necesitar fusionar múltiples páginas escaneadas en un solo documento, combinar capítulos de un informe, consolidar facturas para el registro contable, o ensamblar un portafolio de muestras de trabajo. En lugar de imprimir y volver a escanear, o pagar por software de PDF costoso, SlimPDF te permite fusionar PDFs al instante y de forma gratuita.',
          },
          {
            heading: 'Privacidad y Seguridad',
            text: 'Cuando fusionas PDFs con SlimPDF, tus documentos permanecen completamente en tu dispositivo. Esto es especialmente importante cuando trabajas con materiales sensibles como contratos legales, registros financieros o documentos de identificación personal. A diferencia de las herramientas basadas en servidor, SlimPDF nunca transmite tus archivos por internet. La operación de fusión se ejecuta localmente en tu navegador, y el PDF combinado se genera en la memoria de tu dispositivo.',
          },
          {
            heading: 'Reordenamiento y Organización',
            text: 'Después de añadir archivos, usa las flechas arriba y abajo para reorganizarlos en el orden que desees. El PDF fusionado final seguirá exactamente esta secuencia. Esto es particularmente útil cuando combinas documentos que necesitan seguir un orden específico, como capítulos de un libro, páginas de un formulario o secciones de una presentación.',
          },
          {
            heading: 'Consejos para Mejores Resultados',
            text: 'Para una experiencia de fusión más fluida, asegúrate de que todos tus archivos PDF no estén protegidos con contraseña. Si un archivo tiene restricciones, intenta eliminarlas antes de añadirlo a la cola de fusión. No hay un límite fijo en el número de archivos que puedes fusionar, pero fusiones muy grandes (cientos de archivos o miles de páginas) pueden estar limitadas por la memoria disponible de tu dispositivo. Para mejor rendimiento, cierra otras pestañas del navegador para liberar recursos.',
          },
        ],
        faq: [
          { question: '¿Cómo fusiono múltiples PDFs en uno?', answer: 'Simplemente arrastra y suelta tus archivos PDF en SlimPDF, organízalos en el orden que desees y haz clic en Unir. El PDF combinado se crea instantáneamente en tu navegador y está listo para descargar.' },
          { question: '¿Hay un límite de cuántos PDFs puedo fusionar?', answer: 'No hay un límite fijo. Puedes añadir tantos archivos PDF como necesites. Dado que todo el procesamiento ocurre en tu navegador, la única restricción es la memoria disponible de tu dispositivo.' },
          { question: '¿Mis archivos se suben a un servidor?', answer: 'No. SlimPDF fusiona PDFs completamente en tu navegador usando JavaScript del lado del cliente. Tus archivos nunca salen de tu dispositivo, garantizando total privacidad y seguridad.' },
          { question: '¿Puedo reordenar las páginas antes de fusionar?', answer: 'Sí. Después de añadir tus archivos PDF, puedes reordenarlos usando las flechas arriba y abajo. El PDF fusionado final seguirá el orden que establezcas.' },
          { question: '¿Fusionar afecta la calidad de mis PDFs?', answer: 'No. La fusión copia las páginas tal cual de los documentos de origen al nuevo PDF combinado. El contenido, formato y resolución de cada página permanecen sin cambios.' },
        ],
      },
      'compress-image': {
        heading: 'Todo lo que Necesitas Saber Sobre la Compresión de Imágenes',
        sections: [
          {
            heading: 'Cómo Funciona la Compresión de Imágenes',
            text: 'El compresor de imágenes de SlimPDF utiliza la Canvas API nativa de tu navegador para recodificar imágenes al nivel de calidad que elijas. Cuando reduces el porcentaje de calidad, el codificador descarta más datos visuales que el ojo humano tiene menos probabilidad de notar, resultando en un archivo más pequeño. JPEG y WebP son formatos con pérdida, lo que significa que algunos datos se eliminan permanentemente durante la compresión. Las imágenes PNG con configuraciones de alta calidad se mantienen como PNG (sin pérdida); con configuraciones más bajas se convierten a JPEG para máxima reducción de tamaño.',
          },
          {
            heading: 'Por qué Importa la Compresión de Imágenes',
            text: 'Las imágenes sin comprimir o de alta resolución son una de las mayores causas de tiempos de carga lentos en sitios web. Una sola foto sin optimizar puede pesar 5-10 MB, mientras que la versión comprimida con calidad visual comparable podría ser de solo 200-500 KB. La compresión de imágenes es esencial para desarrolladores web, blogueros, vendedores de comercio electrónico y cualquier persona que comparta imágenes en línea. Imágenes más pequeñas significan cargas de página más rápidas, mejores posiciones en SEO, menores costos de ancho de banda y una experiencia de usuario más fluida.',
          },
          {
            heading: 'Privacidad Total — Sin Subida a Servidores',
            text: 'Cuando comprimes imágenes con SlimPDF, tus fotos y gráficos nunca salen de tu dispositivo. Cada operación de compresión se ejecuta localmente en tu navegador usando la Canvas API. Esto es fundamental para fotógrafos, empresas y cualquier persona que maneje imágenes sensibles o propietarias. A diferencia de la mayoría de los compresores en línea que suben tus imágenes a un servidor para procesarlas, SlimPDF garantiza que tus archivos permanezcan 100% privados.',
          },
          {
            heading: 'Procesamiento por Lotes para Eficiencia',
            text: 'SlimPDF soporta compresión de imágenes por lotes, permitiéndote añadir múltiples imágenes y comprimirlas todas a la vez. Esto ahorra mucho tiempo cuando necesitas optimizar una galería completa, un conjunto de fotos de productos o una colección de capturas de pantalla. Después de la compresión, puedes descargar cada imagen individualmente o usar el botón Descargar Todo para obtener todo de una vez.',
          },
          {
            heading: 'Encontrar el Equilibrio de Calidad Adecuado',
            text: 'El control deslizante de calidad va del 1% al 100%. Para la mayoría de los usos, una configuración de calidad entre 60-80% proporciona excelentes resultados — visualmente indistinguibles del original para la mayoría de los espectadores, pero con tamaños de archivo significativamente más pequeños. Para imágenes web, 70-75% suele ser el punto ideal. Para impresión o fines de archivo, usa 85-95%. Cuanto más bajes, más pequeño será el archivo pero más visibles serán los artefactos, especialmente en áreas de degradados suaves o detalles finos.',
          },
        ],
        faq: [
          { question: '¿Cómo funciona la compresión de imágenes?', answer: 'SlimPDF usa la Canvas API nativa de tu navegador para recodificar imágenes al nivel de calidad que elijas. Reducir el porcentaje de calidad elimina más datos visuales, resultando en archivos más pequeños. Todo se procesa localmente — tus imágenes nunca salen de tu dispositivo.' },
          { question: '¿Qué formatos de imagen puedo comprimir?', answer: 'Puedes comprimir imágenes JPEG, PNG y WebP. Las imágenes PNG con configuraciones de alta calidad se mantienen como PNG; de lo contrario, se convierten a JPEG para máxima compresión.' },
          { question: '¿Mis imágenes se suben a un servidor?', answer: 'No. Toda la compresión de imágenes ocurre completamente en tu navegador. Tus archivos nunca se envían a ningún servidor, haciendo SlimPDF 100% privado y seguro. Incluso funciona sin conexión después de cargar la página.' },
          { question: '¿Puedo comprimir múltiples imágenes a la vez?', answer: 'Sí. Puedes añadir múltiples imágenes y comprimirlas todas en un lote. Después de la compresión, descarga cada imagen individualmente o todas a la vez. La herramienta es completamente gratuita sin necesidad de registro.' },
          { question: '¿Qué configuración de calidad debería usar?', answer: 'Para uso web, 70-75% proporciona un excelente equilibrio entre calidad visual y tamaño de archivo. Para impresión, usa 85-95%. El control deslizante de calidad te da control total para encontrar el compromiso adecuado para tus necesidades.' },
        ],
      },
      'resize-image': {
        heading: 'Todo lo que Necesitas Saber Sobre el Redimensionamiento de Imágenes',
        sections: [
          {
            heading: 'Cómo Funciona el Redimensionamiento de Imágenes',
            text: 'El redimensionador de imágenes de SlimPDF utiliza la Canvas API del navegador para redibujar tu imagen en nuevas dimensiones. Cuando especificas un ancho y alto, la herramienta crea un nuevo canvas de ese tamaño y escala tu imagen original para que encaje. El bloqueo de relación de aspecto (activado por defecto) garantiza un escalado proporcional — cambia el ancho y la altura se ajusta automáticamente. Para relaciones de aspecto personalizadas, desbloquea la restricción e introduce las dimensiones libremente.',
          },
          {
            heading: 'Por qué Importa el Redimensionamiento',
            text: 'Las imágenes a menudo necesitan ser redimensionadas para diferentes propósitos. Las plataformas de redes sociales tienen requisitos específicos de dimensiones para fotos de perfil, portadas y publicaciones. Los sitios web necesitan imágenes optimizadas que carguen rápidamente sin ser más grandes de lo necesario. Los clientes de correo electrónico pueden tener problemas con imágenes sobredimensionadas. Redimensionar a las dimensiones exactas que necesitas evita desperdiciar ancho de banda y almacenamiento mientras garantiza que tus imágenes se muestren correctamente en todas las plataformas.',
          },
          {
            heading: 'Presets para Redes Sociales',
            text: 'SlimPDF incluye presets incorporados para las plataformas de redes sociales más populares: Instagram (publicaciones, historias), Twitter/X (publicaciones, encabezados), Facebook (publicaciones, portadas) y LinkedIn (publicaciones, banners). Estos presets establecen las dimensiones exactas en píxeles que cada plataforma recomienda, ahorrándote la molestia de buscar las especificaciones. Simplemente haz clic en un preset y redimensiona — tu imagen tendrá el tamaño perfecto para esa plataforma.',
          },
          {
            heading: 'Privacidad y Uso Sin Conexión',
            text: 'Como todas las herramientas de SlimPDF, el redimensionador procesa tus archivos completamente en tu navegador. Tus imágenes nunca se suben a ningún servidor. Esto es especialmente importante para profesionales que redimensionan fotos de clientes, imágenes médicas o documentos confidenciales. La herramienta funciona sin conexión una vez que la página se ha cargado, haciéndola ideal para usar en movimiento o en entornos sin acceso fiable a internet.',
          },
          {
            heading: 'Opciones de Formato y Calidad de Salida',
            text: 'Después de redimensionar, puedes elegir tu formato de salida: JPEG, PNG o WebP. Para JPEG y WebP, un control deslizante de calidad te permite controlar el equilibrio entre tamaño de archivo y fidelidad visual. La salida en PNG es sin pérdida, preservando cada píxel pero resultando en archivos más grandes. Para uso web, JPEG o WebP al 80-90% de calidad generalmente proporciona los mejores resultados. Una vista previa en vivo te muestra exactamente cómo se verá la imagen redimensionada antes de descargarla.',
          },
        ],
        faq: [
          { question: '¿Cómo redimensiono una imagen en línea?', answer: 'Sube tu imagen a SlimPDF, introduce el ancho y alto deseados en píxeles (o usa un preset de red social), elige tu formato de salida y haz clic en Redimensionar. La imagen redimensionada se genera instantáneamente en tu navegador y está lista para descargar.' },
          { question: '¿Puedo mantener la relación de aspecto al redimensionar?', answer: 'Sí. El bloqueo de relación de aspecto está activado por defecto. Cuando cambias el ancho, la altura se ajusta automáticamente para mantener las proporciones. Puedes desbloquearlo para establecer dimensiones personalizadas libremente.' },
          { question: '¿Mi imagen se sube a un servidor?', answer: 'No. SlimPDF redimensiona imágenes completamente en tu navegador usando la Canvas API. Tus archivos nunca salen de tu dispositivo, garantizando 100% de privacidad.' },
          { question: '¿Qué formatos de salida son compatibles?', answer: 'Puedes exportar tu imagen redimensionada como JPEG, PNG o WebP. Para JPEG y WebP, también puedes ajustar la calidad de salida.' },
          { question: '¿Cuáles son los tamaños de preset para redes sociales?', answer: 'SlimPDF incluye presets para Post de Instagram (1080x1080), Historia de Instagram (1080x1920), Post de Twitter (1200x675), Encabezado de Twitter (1500x500), Post de Facebook (1200x630), Portada de Facebook (820x312), Post de LinkedIn (1200x627) y Banner de LinkedIn (1584x396).' },
        ],
      },
      'convert-image': {
        heading: 'Todo lo que Necesitas Saber Sobre la Conversión de Formato de Imagen',
        sections: [
          {
            heading: 'Entendiendo los Formatos de Imagen',
            text: 'Los diferentes formatos de imagen sirven para diferentes propósitos. JPEG utiliza compresión con pérdida y es ideal para fotografías e imágenes complejas donde una pequeña pérdida de calidad es aceptable. PNG utiliza compresión sin pérdida y soporta transparencia, haciéndolo perfecto para logotipos, iconos y gráficos. WebP es un formato moderno que ofrece compresión tanto con pérdida como sin pérdida con tamaños de archivo más pequeños que JPEG o PNG. BMP es un formato sin comprimir usado principalmente en aplicaciones heredadas.',
          },
          {
            heading: 'Cuándo Convertir Entre Formatos',
            text: 'La conversión de formato es necesaria en muchas situaciones. Podrías necesitar convertir un PNG a JPEG para reducir el tamaño del archivo para un sitio web. WebP no es compatible con todas las aplicaciones, por lo que convertir a JPEG o PNG garantiza mayor compatibilidad. Convertir JPEG a PNG es útil cuando necesitas añadir una imagen a un diseño que requiere soporte de transparencia. Los archivos BMP de sistemas antiguos a menudo necesitan ser convertidos a un formato moderno para uso web o correo electrónico.',
          },
          {
            heading: 'Control de Calidad para Formatos con Pérdida',
            text: 'Al convertir a JPEG o WebP (formatos con pérdida), SlimPDF proporciona un control deslizante de calidad que te permite controlar el compromiso entre tamaño de archivo y calidad visual. Configuraciones de calidad más altas producen archivos más grandes con más detalle, mientras que configuraciones más bajas crean archivos más pequeños con algunos artefactos visibles. Para la mayoría de las conversiones, una calidad del 80-90% proporciona excelentes resultados. Las conversiones a PNG y BMP son sin pérdida — no se necesita control deslizante de calidad porque no se descarta ningún dato.',
          },
          {
            heading: 'Conversión por Lotes',
            text: 'SlimPDF soporta conversión por lotes, permitiéndote convertir múltiples imágenes al mismo formato de destino en una sola operación. Esto es particularmente útil cuando migras una colección de imágenes de un formato a otro, como convertir una carpeta completa de PNGs a JPEG para optimización web o convertir imágenes WebP a PNG para compatibilidad con software más antiguo.',
          },
          {
            heading: 'Privacidad y Procesamiento del Lado del Cliente',
            text: 'Toda la conversión de formato ocurre localmente en tu navegador usando la Canvas API. Tus imágenes nunca se suben a ningún servidor. Este enfoque de privacidad primero significa que puedes convertir de forma segura fotos sensibles, gráficos propietarios o documentos confidenciales sin ningún riesgo de exposición de datos. La herramienta funciona sin conexión una vez cargada y soporta cualquier número de imágenes sin límites impuestos por el servidor.',
          },
        ],
        faq: [
          { question: '¿Qué formatos de imagen puedo convertir?', answer: 'SlimPDF soporta conversión entre los formatos JPEG, PNG, WebP y BMP. Simplemente selecciona tu formato de destino y la herramienta se encarga del resto. Todo el procesamiento ocurre en tu navegador.' },
          { question: '¿Convertir mi imagen reduce la calidad?', answer: 'Para formatos con pérdida como JPEG y WebP, puedes controlar la calidad con un control deslizante. PNG y BMP son sin pérdida, por lo que no se pierde calidad durante la conversión. Elige el formato y nivel de calidad que mejor se adapte a tus necesidades.' },
          { question: '¿Mis imágenes se suben a un servidor?', answer: 'No. Toda la conversión de imágenes se realiza completamente en tu navegador usando la Canvas API. Tus archivos nunca salen de tu dispositivo, garantizando total privacidad y seguridad.' },
          { question: '¿Puedo convertir múltiples imágenes a la vez?', answer: 'Sí. Añade tantas imágenes como quieras y conviértelas todas al formato elegido en un lote. Descarga individualmente o todas a la vez.' },
          { question: '¿Qué formato debería elegir?', answer: 'Usa JPEG para fotografías e imágenes complejas (mejor tamaño de archivo). Usa PNG para gráficos, logotipos e imágenes que necesiten transparencia. Usa WebP para optimización web moderna (archivos más pequeños). Usa BMP solo para compatibilidad con aplicaciones heredadas.' },
        ],
      },
      'split-pdf': {
        heading: 'Dividir PDF: Guía Completa para Separar Páginas de Documentos',
        sections: [
          {
            heading: 'Cómo Funciona la División de PDF',
            text: 'La herramienta de división de PDF de SlimPDF utiliza la biblioteca pdf-lib para analizar la estructura interna de tu documento PDF y extraer páginas específicas en archivos separados. Cuando seleccionas un rango de páginas, la herramienta crea un nuevo documento PDF y copia las páginas elegidas manteniendo intactos todos los elementos originales: texto, imágenes, fuentes incrustadas, anotaciones y marcadores. El proceso ocurre completamente en tu navegador mediante JavaScript, sin necesidad de subir el archivo a ningún servidor externo.',
          },
          {
            heading: 'Casos de Uso Comunes',
            text: 'Dividir PDFs es esencial en múltiples escenarios profesionales y personales. Los abogados frecuentemente necesitan extraer cláusulas específicas de contratos extensos. Los estudiantes pueden separar capítulos de libros de texto digitales para estudiar secciones individuales. Las empresas dividen informes anuales para distribuir secciones relevantes a diferentes departamentos. También es útil para extraer páginas de formularios gubernamentales o separar facturas individuales de un lote consolidado.',
          },
          {
            heading: 'Métodos de División Disponibles',
            text: 'SlimPDF ofrece múltiples modos de división para adaptarse a tus necesidades. Puedes extraer páginas individuales especificando números separados por comas, definir rangos continuos de páginas, o dividir el documento en partes iguales automáticamente. También puedes extraer páginas pares o impares por separado, lo cual es útil para impresión a doble cara. Cada método genera archivos PDF independientes que puedes descargar individualmente o todos juntos en un archivo ZIP.',
          },
          {
            heading: 'Privacidad y Seguridad en la División',
            text: 'Todo el procesamiento de división se realiza localmente en tu navegador utilizando tecnología del lado del cliente. Tu documento PDF nunca se transmite a servidores externos, lo que garantiza la máxima privacidad y seguridad. Esto es particularmente importante cuando trabajas con documentos confidenciales como contratos legales, registros médicos, información financiera o datos personales sensibles. Una vez que cierras la pestaña del navegador, no queda ningún rastro de tus archivos.',
          },
          {
            heading: 'Consejos para Mejores Resultados',
            text: 'Para obtener los mejores resultados al dividir PDFs, primero visualiza el documento completo para identificar exactamente qué páginas necesitas. Verifica que el PDF no esté protegido con contraseña, ya que los documentos cifrados requieren desbloqueo previo. Si necesitas dividir un PDF grande en muchas partes, considera usar la función de división automática por número de páginas. Recuerda que los archivos resultantes mantendrán la calidad original del documento sin ninguna pérdida de fidelidad.',
          },
        ],
        faq: [
          { question: '¿Puedo dividir un PDF protegido con contraseña?', answer: 'Los PDFs protegidos con contraseña de propietario generalmente se pueden dividir sin problemas. Sin embargo, si el PDF tiene una contraseña de apertura, necesitarás desbloquear el documento primero antes de poder dividirlo. SlimPDF no puede eludir la protección de cifrado.' },
          { question: '¿Se mantiene la calidad del documento al dividirlo?', answer: 'Sí, la división de PDF es un proceso sin pérdida de calidad. Las páginas extraídas mantienen exactamente el mismo contenido, resolución de imágenes, fuentes y formato que el documento original. No se aplica ninguna recompresión ni modificación al contenido.' },
          { question: '¿Hay un límite de tamaño para el PDF?', answer: 'No hay un límite estricto impuesto por SlimPDF, ya que el procesamiento depende de la memoria disponible en tu navegador. Sin embargo, PDFs muy grandes (más de 200 MB) pueden causar lentitud. Para documentos extremadamente grandes, considera dividirlos en varias sesiones.' },
          { question: '¿Mis archivos se suben a algún servidor?', answer: 'No. Todo el procesamiento se realiza completamente en tu navegador usando JavaScript. Tus archivos PDF nunca salen de tu dispositivo, garantizando total privacidad. SlimPDF no tiene servidores de procesamiento de archivos.' },
          { question: '¿Puedo extraer páginas no consecutivas?', answer: 'Sí. Puedes especificar páginas individuales separadas por comas (por ejemplo, 1, 3, 7, 12) para extraer páginas no consecutivas. También puedes combinar rangos y páginas individuales para máxima flexibilidad en la selección.' },
        ],
      },
      'rotate-pdf': {
        heading: 'Rotar PDF: Corrige la Orientación de tus Documentos Fácilmente',
        sections: [
          {
            heading: 'Cómo Funciona la Rotación de PDF',
            text: 'La herramienta de rotación de PDF de SlimPDF modifica el atributo de rotación de cada página seleccionada dentro de la estructura del documento PDF. A diferencia de recrear la página, este proceso simplemente actualiza los metadatos de orientación, lo que significa que no hay pérdida de calidad ni cambios en el contenido. Puedes rotar páginas 90°, 180° o 270° en sentido horario. La biblioteca pdf-lib maneja la manipulación del documento directamente en tu navegador sin enviar datos a servidores externos.',
          },
          {
            heading: 'Situaciones Donde Necesitas Rotar PDFs',
            text: 'La rotación de PDFs es necesaria frecuentemente cuando escaneas documentos y algunas páginas quedan en orientación incorrecta. Los documentos escaneados con alimentadores automáticos a menudo producen páginas mezcladas en horizontal y vertical. También es común cuando recibes PDFs de diferentes fuentes con orientaciones inconsistentes, o cuando necesitas cambiar un documento de orientación vertical a horizontal para presentaciones. Los formularios gubernamentales y planos arquitectónicos frecuentemente requieren rotación.',
          },
          {
            heading: 'Rotación Selectiva e Individual',
            text: 'SlimPDF permite rotar páginas de forma individual o en lote. Puedes seleccionar páginas específicas que necesitan corrección sin afectar las demás, o aplicar la misma rotación a todas las páginas del documento. La vista previa en miniatura te permite verificar la orientación actual de cada página antes de aplicar cambios, asegurando que solo modifiques las páginas que realmente lo necesitan. Esta flexibilidad es invaluable cuando trabajas con documentos escaneados con orientaciones mixtas.',
          },
          {
            heading: 'Procesamiento Local y Privacidad',
            text: 'Toda la rotación se procesa directamente en tu navegador mediante JavaScript y la biblioteca pdf-lib. No se requiere conexión a internet una vez cargada la herramienta, y tus documentos nunca se transmiten a servidores externos. Esto garantiza la privacidad total de tus archivos, especialmente importante cuando trabajas con documentos confidenciales, médicos, legales o financieros. El procesamiento local también significa velocidad instantánea sin depender del ancho de banda.',
          },
          {
            heading: 'Consejos para una Rotación Eficiente',
            text: 'Antes de rotar, revisa todas las páginas del documento para identificar cuáles necesitan corrección. Si estás escaneando documentos nuevos, intenta mantener una orientación consistente durante el escaneo para minimizar las correcciones posteriores. Recuerda que la rotación de 180° es útil para documentos escaneados al revés, mientras que 90° corrige páginas en orientación horizontal. Después de rotar, descarga y verifica el resultado para asegurarte de que todas las páginas tienen la orientación correcta.',
          },
        ],
        faq: [
          { question: '¿La rotación afecta la calidad del PDF?', answer: 'No. La rotación simplemente modifica el atributo de orientación en los metadatos de la página. El contenido, las imágenes, el texto y las fuentes permanecen exactamente iguales. No se aplica ninguna recompresión ni renderizado, por lo que la calidad es idéntica al original.' },
          { question: '¿Puedo rotar solo algunas páginas del documento?', answer: 'Sí. SlimPDF te permite seleccionar páginas específicas para rotar individualmente. Puedes rotar una sola página, un grupo seleccionado o todas las páginas a la vez, según lo que necesites corregir.' },
          { question: '¿En qué ángulos puedo rotar las páginas?', answer: 'Puedes rotar las páginas 90° (un cuarto de vuelta), 180° (media vuelta) o 270° (tres cuartos de vuelta) en sentido horario. Esto cubre todas las orientaciones posibles que puedas necesitar.' },
          { question: '¿Funciona con PDFs escaneados?', answer: 'Sí. La herramienta funciona con cualquier tipo de PDF, incluyendo documentos escaneados, PDFs generados digitalmente y documentos con contenido mixto. La rotación se aplica igualmente a todos los tipos de contenido dentro de la página.' },
          { question: '¿Necesito crear una cuenta para usar la herramienta?', answer: 'No. SlimPDF es completamente gratuito y no requiere registro ni cuenta. Simplemente abre la herramienta, carga tu PDF, aplica la rotación deseada y descarga el resultado. Sin suscripciones ni limitaciones.' },
        ],
      },
      'delete-pages': {
        heading: 'Eliminar Páginas de PDF: Remueve Páginas No Deseadas Rápidamente',
        sections: [
          {
            heading: 'Cómo Funciona la Eliminación de Páginas',
            text: 'La herramienta de eliminación de páginas de SlimPDF crea un nuevo documento PDF que contiene únicamente las páginas que deseas conservar, excluyendo las que marcaste para eliminar. Utilizando la biblioteca pdf-lib, el proceso copia selectivamente las páginas deseadas al nuevo documento, manteniendo toda la fidelidad del contenido original: texto, imágenes, fuentes, anotaciones y enlaces. El archivo resultante es un PDF completamente funcional y más compacto, procesado íntegramente en tu navegador.',
          },
          {
            heading: 'Casos de Uso Frecuentes',
            text: 'Eliminar páginas de un PDF es una tarea común en muchos contextos. Los profesionales necesitan remover portadas, contraportadas o páginas de aviso legal antes de compartir documentos. Los estudiantes eliminan páginas de anuncios de libros de texto digitales. Las empresas remueven páginas en blanco generadas por impresoras o escáneres. También es útil para limpiar formularios donde solo necesitas ciertas secciones, o para eliminar páginas duplicadas de documentos fusionados incorrectamente.',
          },
          {
            heading: 'Selección Visual de Páginas',
            text: 'SlimPDF muestra una vista previa en miniatura de todas las páginas del documento, permitiéndote identificar visualmente cuáles deseas eliminar. Puedes hacer clic en páginas individuales para marcarlas, seleccionar rangos continuos o usar selección múltiple. Esta interfaz visual elimina el riesgo de borrar páginas equivocadas, ya que puedes verificar el contenido de cada página antes de confirmar la eliminación. La vista previa se genera localmente sin enviar datos a ningún servidor.',
          },
          {
            heading: 'Seguridad y Privacidad del Procesamiento',
            text: 'Al igual que todas las herramientas de SlimPDF, la eliminación de páginas se procesa completamente en tu navegador. Tu documento PDF nunca se carga en servidores externos, lo que garantiza la confidencialidad absoluta. Esto es crucial cuando trabajas con documentos sensibles como expedientes médicos, contratos legales, estados financieros o información personal. El procesamiento local también ofrece velocidad superior comparada con herramientas en línea que requieren carga y descarga de archivos.',
          },
          {
            heading: 'Recomendaciones para Eliminar Páginas',
            text: 'Antes de eliminar páginas, es recomendable guardar una copia del documento original como respaldo. Revisa cuidadosamente las miniaturas para asegurarte de seleccionar las páginas correctas. Si necesitas eliminar muchas páginas no consecutivas, tómate el tiempo de verificar cada selección. Recuerda que la eliminación es permanente en el archivo descargado — no se puede deshacer una vez guardado. Para documentos importantes, siempre verifica el resultado final abriendo el PDF descargado.',
          },
        ],
        faq: [
          { question: '¿Puedo recuperar las páginas eliminadas?', answer: 'No. Una vez que descargas el PDF sin las páginas eliminadas, el cambio es permanente en ese archivo. Sin embargo, tu archivo original no se modifica — SlimPDF crea un nuevo archivo. Siempre conserva el documento original como respaldo antes de eliminar páginas.' },
          { question: '¿Se reduce el tamaño del archivo al eliminar páginas?', answer: 'Sí. Al eliminar páginas, el archivo resultante será más pequeño porque se remueve todo el contenido asociado a esas páginas, incluyendo imágenes, texto y fuentes exclusivas de las páginas eliminadas.' },
          { question: '¿Puedo eliminar páginas de un PDF protegido?', answer: 'Si el PDF tiene protección de contraseña de apertura, necesitarás desbloquearlo primero. Los PDFs con permisos restringidos de edición generalmente pueden procesarse, pero los resultados pueden variar según el nivel de protección aplicado.' },
          { question: '¿Afecta la eliminación a los marcadores o enlaces del PDF?', answer: 'Los marcadores y enlaces que apuntan a páginas eliminadas dejarán de funcionar en el documento resultante. Los marcadores y enlaces que apuntan a páginas conservadas seguirán funcionando correctamente con las nuevas numeraciones de página.' },
          { question: '¿Hay un límite en la cantidad de páginas que puedo eliminar?', answer: 'No hay un límite específico. Puedes eliminar tantas páginas como desees, siempre que conserves al menos una página en el documento. El procesamiento depende de la memoria de tu navegador, pero funciona eficientemente incluso con documentos extensos.' },
        ],
      },
      'organize-pdf': {
        heading: 'Organizar PDF: Reordena las Páginas de tu Documento',
        sections: [
          {
            heading: 'Cómo Funciona la Reorganización de Páginas',
            text: 'La herramienta de organización de PDF de SlimPDF te permite cambiar el orden de las páginas dentro de un documento PDF mediante una interfaz intuitiva de arrastrar y soltar. Internamente, la herramienta utiliza pdf-lib para crear un nuevo documento PDF con las páginas dispuestas en el orden que tú defines. Cada página se copia con todos sus elementos originales intactos — texto, imágenes, fuentes, anotaciones y metadatos — garantizando que no haya pérdida de calidad ni de contenido durante la reorganización.',
          },
          {
            heading: 'Escenarios de Uso Prácticos',
            text: 'Reorganizar páginas de PDF es necesario en numerosas situaciones profesionales. Después de escanear un documento, las páginas pueden quedar desordenadas. Las presentaciones a menudo necesitan reordenarse para diferentes audiencias. Los informes compuestos por secciones de múltiples autores requieren un orden lógico final. Los portfolios creativos se benefician de una secuencia optimizada. También es útil cuando recibes un documento con apéndices que deberían estar en posiciones diferentes.',
          },
          {
            heading: 'Interfaz de Arrastrar y Soltar',
            text: 'La interfaz visual de SlimPDF muestra miniaturas de cada página que puedes arrastrar y soltar para reorganizarlas. Esta experiencia intuitiva hace que reordenar páginas sea tan simple como mover cartas en una mesa. Puedes ver el contenido de cada página mientras la mueves, lo que reduce errores de organización. La interfaz responde en tiempo real, mostrándote exactamente cómo quedará el documento final antes de procesarlo y descargarlo.',
          },
          {
            heading: 'Privacidad en el Procesamiento',
            text: 'Todo el proceso de reorganización ocurre en tu navegador sin conexión a servidores externos. Tu documento PDF permanece en tu dispositivo durante todo el proceso, desde la carga hasta la descarga del archivo reorganizado. Esta arquitectura de procesamiento del lado del cliente es ideal para documentos confidenciales, legales, médicos o financieros. No se almacena ninguna copia de tu archivo, y una vez que cierras el navegador, no queda rastro del procesamiento.',
          },
          {
            heading: 'Consejos para Organizar Eficientemente',
            text: 'Para documentos extensos, planifica el orden deseado antes de comenzar a mover páginas. Si necesitas un cambio drástico en el orden, puede ser más eficiente mover primero las páginas que van al inicio del documento. Verifica las miniaturas cuidadosamente antes de confirmar los cambios. Para presentaciones, considera el flujo narrativo al reorganizar las diapositivas. Después de descargar el documento reorganizado, ábrelo para verificar que el orden final es el correcto.',
          },
        ],
        faq: [
          { question: '¿Puedo mover múltiples páginas a la vez?', answer: 'Puedes mover las páginas una por una utilizando la interfaz de arrastrar y soltar. Aunque no se pueden mover múltiples páginas simultáneamente, la interfaz visual hace que reorganizar incluso documentos extensos sea rápido e intuitivo.' },
          { question: '¿Se pierde calidad al reorganizar las páginas?', answer: 'No. La reorganización simplemente cambia el orden en que las páginas aparecen en el documento. Todo el contenido — texto, imágenes, fuentes y anotaciones — se mantiene exactamente igual. Es un proceso completamente sin pérdida de calidad.' },
          { question: '¿Funciona con PDFs grandes?', answer: 'Sí. La herramienta funciona con PDFs de cualquier tamaño, limitada únicamente por la memoria disponible en tu navegador. Para documentos muy extensos (cientos de páginas), el procesamiento puede tomar unos segundos adicionales.' },
          { question: '¿Puedo deshacer los cambios después de reorganizar?', answer: 'Antes de descargar, puedes seguir reorganizando las páginas. Sin embargo, una vez descargado el archivo, los cambios son permanentes en ese nuevo documento. Tu archivo original no se modifica, así que siempre puedes volver a empezar.' },
          { question: '¿Los marcadores y enlaces se actualizan automáticamente?', answer: 'Los marcadores y enlaces internos pueden no actualizarse automáticamente al cambiar el orden de las páginas. Si tu documento depende de enlaces internos, verifica que sigan funcionando correctamente después de la reorganización.' },
        ],
      },
      'watermark-pdf': {
        heading: 'Marca de Agua en PDF: Protege tus Documentos con Marcas Personalizadas',
        sections: [
          {
            heading: 'Cómo Funciona la Marca de Agua',
            text: 'La herramienta de marca de agua de SlimPDF superpone texto personalizado sobre cada página de tu documento PDF utilizando la biblioteca pdf-lib. El texto se renderiza con la opacidad, tamaño, ángulo de rotación y color que tú configures, creando una marca visible pero que no obstaculiza la lectura del contenido principal. La marca de agua se incrusta directamente en la estructura del PDF como una capa adicional de contenido, haciendo que sea difícil de eliminar sin herramientas especializadas.',
          },
          {
            heading: 'Usos Profesionales de las Marcas de Agua',
            text: 'Las marcas de agua cumplen múltiples funciones en el ámbito profesional. Las empresas las utilizan para marcar documentos como "Confidencial", "Borrador" o "Solo para uso interno", estableciendo claramente el nivel de sensibilidad. Los creativos protegen portfolios y propuestas con marcas de agua antes de compartirlos con clientes potenciales. Las instituciones educativas marcan exámenes y material protegido. Los abogados identifican copias de documentos legales para cada destinatario, creando un rastro de distribución.',
          },
          {
            heading: 'Opciones de Personalización',
            text: 'SlimPDF ofrece amplia personalización para tus marcas de agua. Puedes definir el texto exacto que deseas mostrar, ajustar el tamaño de la fuente para que sea visible pero discreta, configurar la opacidad para equilibrar visibilidad y legibilidad del contenido subyacente, elegir el color de la marca y establecer el ángulo de rotación. La marca diagonal a 45 grados es la más común para documentos confidenciales, mientras que marcas horizontales funcionan mejor para indicaciones de estado como "Borrador" o "Aprobado".',
          },
          {
            heading: 'Seguridad y Procesamiento Local',
            text: 'Todo el proceso de agregar marcas de agua se realiza en tu navegador sin enviar el documento a servidores externos. Esto es especialmente relevante cuando agregas marcas de agua a documentos confidenciales — el mismo tipo de documentos que más frecuentemente necesitan esta protección. Tu archivo permanece en tu dispositivo durante todo el proceso. La marca de agua se aplica instantáneamente gracias al procesamiento local, sin tiempos de espera por carga o descarga de archivos.',
          },
          {
            heading: 'Mejores Prácticas para Marcas de Agua',
            text: 'Para marcas de agua efectivas, usa una opacidad entre 10% y 30% — suficiente para ser visible pero sin dificultar la lectura. Elige un tamaño de fuente proporcional a la página. Para documentos legales, incluye el nombre del destinatario para rastrear distribuciones no autorizadas. Prueba la marca de agua visualizando el documento en pantalla y, si es posible, imprimiendo una página de prueba. Recuerda que las marcas de agua de texto disuaden el uso no autorizado pero no son una protección absoluta contra la copia.',
          },
        ],
        faq: [
          { question: '¿Se puede eliminar la marca de agua después de aplicarla?', answer: 'La marca de agua se incrusta en la estructura del PDF como contenido superpuesto. Aunque herramientas especializadas podrían intentar removerla, no es un proceso simple. Para máxima protección, combina marcas de agua con protección de contraseña usando nuestra herramienta de protección de PDF.' },
          { question: '¿Puedo agregar marcas de agua solo a algunas páginas?', answer: 'SlimPDF aplica la marca de agua a todas las páginas del documento de forma uniforme. Si necesitas marcar solo ciertas páginas, puedes dividir el PDF primero, aplicar la marca de agua al grupo deseado y luego fusionar los archivos nuevamente.' },
          { question: '¿Qué texto puedo usar como marca de agua?', answer: 'Puedes usar cualquier texto como marca de agua: "Confidencial", "Borrador", "Copia", el nombre de tu empresa, la fecha, el nombre del destinatario o cualquier otra indicación que necesites. No hay restricciones en el contenido del texto.' },
          { question: '¿La marca de agua afecta el tamaño del archivo?', answer: 'El impacto en el tamaño del archivo es mínimo. Las marcas de agua de texto agregan muy pocos kilobytes al documento, independientemente del número de páginas. No notarás una diferencia significativa en el tamaño del archivo resultante.' },
          { question: '¿Funciona con PDFs que ya tienen contenido en color?', answer: 'Sí. La marca de agua se superpone al contenido existente con la opacidad que configures. Para documentos con fondos oscuros o coloridos, ajusta el color de la marca de agua a un tono que contraste adecuadamente para mantener la visibilidad.' },
        ],
      },
      'crop-pdf': {
        heading: 'Recortar PDF: Ajusta los Márgenes y el Área Visible de tus Páginas',
        sections: [
          {
            heading: 'Cómo Funciona el Recorte de PDF',
            text: 'La herramienta de recorte de PDF de SlimPDF modifica el cuadro de recorte (CropBox) de las páginas del documento, definiendo qué área del contenido será visible al abrir el PDF. Utilizando la biblioteca pdf-lib, la herramienta ajusta los límites de visualización sin eliminar el contenido fuera del área recortada — este simplemente queda oculto. Esto permite un recorte no destructivo que puede ser revertido con herramientas de edición PDF. Todo el procesamiento se realiza en tu navegador de forma local.',
          },
          {
            heading: 'Casos de Uso del Recorte',
            text: 'El recorte de PDF tiene múltiples aplicaciones prácticas. Es ideal para eliminar márgenes excesivos de documentos escaneados, maximizando el área útil de lectura en pantallas pequeñas o tablets. Los diseñadores recortan PDFs para ajustar el área visible de presentaciones y portfolios. Los investigadores recortan artículos académicos para remover encabezados, pies de página y números de página antes de incluirlos en compilaciones. También es útil para preparar documentos para impresión con márgenes específicos.',
          },
          {
            heading: 'Configuración del Área de Recorte',
            text: 'SlimPDF te permite definir los márgenes de recorte para cada lado de la página: superior, inferior, izquierdo y derecho. Puedes ingresar valores específicos en puntos o milímetros para un recorte preciso. La vista previa muestra el resultado antes de aplicar los cambios, permitiéndote ajustar los valores hasta obtener el recorte perfecto. Puedes aplicar el mismo recorte a todas las páginas o configurar valores diferentes para páginas individuales según tus necesidades.',
          },
          {
            heading: 'Privacidad del Procesamiento',
            text: 'Como todas las herramientas de SlimPDF, el recorte se procesa íntegramente en tu navegador sin enviar datos a servidores externos. Tu documento PDF permanece en tu dispositivo durante todo el proceso. Esta garantía de privacidad es fundamental cuando trabajas con documentos que contienen información sensible, datos personales o contenido confidencial. No se almacenan copias temporales ni registros del procesamiento en ningún servidor.',
          },
          {
            heading: 'Consejos para un Recorte Óptimo',
            text: 'Antes de recortar, identifica exactamente cuánto margen deseas eliminar de cada lado. Para documentos escaneados con bordes negros, el recorte mejora significativamente la apariencia. Si vas a imprimir el documento después del recorte, asegúrate de dejar suficiente margen para la impresora (generalmente 5-10 mm mínimo). Para lectura en dispositivos móviles, recorta al máximo los márgenes para aprovechar toda la pantalla. Recuerda que el recorte no elimina el contenido, solo lo oculta.',
          },
        ],
        faq: [
          { question: '¿El recorte elimina permanentemente el contenido?', answer: 'No. El recorte modifica el área visible del PDF (CropBox) pero no elimina el contenido subyacente. El contenido fuera del área de recorte queda oculto pero sigue existiendo en el archivo. Algunos lectores de PDF permiten restaurar el área original.' },
          { question: '¿Puedo recortar diferentes páginas con diferentes medidas?', answer: 'Puedes aplicar un recorte uniforme a todas las páginas del documento. Si necesitas recortes diferentes por página, puedes procesar las páginas individualmente dividiéndolas primero, recortando cada una y luego fusionándolas de nuevo.' },
          { question: '¿El recorte reduce el tamaño del archivo?', answer: 'Generalmente no, porque el recorte solo modifica el área visible sin eliminar el contenido oculto. Para reducir el tamaño del archivo, utiliza nuestra herramienta de compresión de PDF después de recortar. El contenido oculto permanece en el archivo.' },
          { question: '¿Funciona con PDFs que contienen imágenes?', answer: 'Sí. El recorte funciona con cualquier tipo de contenido PDF, incluyendo texto, imágenes, gráficos y elementos vectoriales. El área de recorte se aplica uniformemente a todo el contenido visible de la página.' },
          { question: '¿Puedo ver una vista previa antes de recortar?', answer: 'Sí. SlimPDF muestra una vista previa del resultado del recorte antes de que descargues el archivo. Esto te permite ajustar los márgenes de recorte hasta obtener exactamente el resultado deseado sin riesgo de errores.' },
        ],
      },
      'sign-pdf': {
        heading: 'Firmar PDF: Agrega tu Firma Digital a Documentos',
        sections: [
          {
            heading: 'Cómo Funciona la Firma de PDF',
            text: 'La herramienta de firma de PDF de SlimPDF te permite agregar una representación visual de tu firma a cualquier documento PDF. Puedes dibujar tu firma directamente en la pantalla usando el ratón o la pantalla táctil, o escribir tu nombre y seleccionar un estilo de fuente caligráfica. La firma se superpone en la posición que elijas del documento utilizando pdf-lib. Todo el proceso es local — tu firma y tu documento nunca se envían a servidores externos.',
          },
          {
            heading: 'Tipos de Firma Disponibles',
            text: 'SlimPDF ofrece múltiples métodos para crear tu firma. El modo de dibujo te permite trazar tu firma a mano alzada con el ratón, lápiz óptico o dedo en pantallas táctiles, capturando tu estilo único de firma. El modo de texto te permite escribir tu nombre y elegir entre varias fuentes caligráficas que simulan una firma manuscrita. Ambos métodos producen una imagen de firma de alta calidad que se integra perfectamente en el documento PDF.',
          },
          {
            heading: 'Usos Comunes de la Firma Digital',
            text: 'Firmar PDFs digitalmente es esencial en el entorno de trabajo moderno. Los contratos, acuerdos de confidencialidad, autorizaciones y formularios frecuentemente se intercambian como PDFs que requieren firma. Los profesionales independientes firman propuestas y presupuestos. Los inquilinos firman contratos de arrendamiento. Los padres firman autorizaciones escolares. Las empresas agilizan sus procesos eliminando la necesidad de imprimir, firmar a mano, escanear y reenviar documentos.',
          },
          {
            heading: 'Privacidad y Seguridad de tu Firma',
            text: 'Tu firma es un dato biométrico personal que merece máxima protección. Con SlimPDF, tu firma se crea y aplica completamente en tu navegador. Nunca se almacena en servidores ni se transmite por internet. Esto elimina el riesgo de que tu firma sea interceptada, robada o utilizada sin tu consentimiento. A diferencia de servicios en la nube que almacenan tu firma para facilitar futuros usos, SlimPDF prioriza tu privacidad al no retener ningún dato.',
          },
          {
            heading: 'Consideraciones Legales y Prácticas',
            text: 'Es importante entender que la firma visual agregada por SlimPDF es una representación gráfica de tu firma, no una firma digital criptográfica con certificado. Para muchos propósitos informales y contractuales, esta firma visual es suficiente y ampliamente aceptada. Sin embargo, para documentos que requieren validación legal con certificado digital (como escrituras notariales o documentos oficiales), necesitarás una solución de firma digital certificada. Verifica los requisitos legales de tu jurisdicción.',
          },
        ],
        faq: [
          { question: '¿La firma tiene validez legal?', answer: 'La firma visual agregada por SlimPDF es aceptada en muchos contextos informales y contractuales. Sin embargo, no es una firma digital criptográfica con certificado. Para documentos que requieren validez legal certificada, consulta los requisitos específicos de tu jurisdicción y considera soluciones con certificados digitales.' },
          { question: '¿Se almacena mi firma en algún servidor?', answer: 'No. Tu firma se crea y aplica completamente en tu navegador. No se almacena, transmite ni registra en ningún servidor. Cada vez que uses la herramienta, necesitarás crear tu firma nuevamente, garantizando máxima privacidad.' },
          { question: '¿Puedo posicionar la firma en cualquier lugar del documento?', answer: 'Sí. Puedes colocar tu firma en cualquier posición de cualquier página del documento. Simplemente haz clic o arrastra la firma al lugar exacto donde deseas que aparezca. También puedes ajustar el tamaño de la firma.' },
          { question: '¿Puedo firmar un PDF que ya tiene otras firmas?', answer: 'Sí. Puedes agregar tu firma a un documento que ya contenga firmas de otras personas. Tu firma se añade como una capa adicional sin afectar las firmas existentes ni el contenido original del documento.' },
          { question: '¿Funciona en dispositivos móviles?', answer: 'Sí. La herramienta funciona en cualquier dispositivo con navegador moderno. En dispositivos táctiles, puedes dibujar tu firma directamente con el dedo, lo que proporciona una experiencia natural y una firma más auténtica que con el ratón.' },
        ],
      },
      'pdf-to-images': {
        heading: 'PDF a Imágenes: Convierte Páginas de PDF en Imágenes de Alta Calidad',
        sections: [
          {
            heading: 'Cómo Funciona la Conversión de PDF a Imágenes',
            text: 'La herramienta de conversión de PDF a imágenes de SlimPDF renderiza cada página de tu documento PDF como una imagen individual en formato PNG o JPEG. El proceso utiliza tecnología de renderizado en el navegador para interpretar cada elemento del PDF — texto, gráficos vectoriales, imágenes incrustadas y fuentes — y generar una imagen rasterizada de alta resolución. Puedes controlar la calidad y resolución de las imágenes resultantes para equilibrar entre fidelidad visual y tamaño de archivo.',
          },
          {
            heading: 'Aplicaciones Prácticas de la Conversión',
            text: 'Convertir PDFs a imágenes es útil en numerosos escenarios. Las redes sociales no aceptan PDFs, pero sí imágenes — convierte páginas clave de presentaciones para compartirlas en LinkedIn o Instagram. Los profesores convierten diapositivas para insertarlas en plataformas educativas. Los diseñadores extraen páginas específicas para incluirlas en portfolios web. Las empresas convierten documentos para previsualización en sitios web. También es útil para enviar información por mensajería instantánea cuando el destinatario no puede abrir PDFs.',
          },
          {
            heading: 'Opciones de Formato y Calidad',
            text: 'SlimPDF te permite elegir entre formato PNG (sin pérdida, ideal para texto y gráficos nítidos) y JPEG (comprimido, ideal para páginas con muchas fotografías). Puedes ajustar la resolución para obtener imágenes de alta definición para impresión o imágenes optimizadas para web con tamaños de archivo reducidos. La configuración de calidad para JPEG te da control sobre el balance entre fidelidad visual y peso del archivo, con opciones desde baja hasta máxima calidad.',
          },
          {
            heading: 'Procesamiento Seguro en el Navegador',
            text: 'Toda la conversión de PDF a imágenes se realiza localmente en tu navegador. Tu documento PDF nunca se sube a servidores externos, garantizando la privacidad total de tu contenido. Esto es particularmente importante cuando conviertes documentos que contienen información confidencial, datos personales, información financiera o contenido protegido por derechos de autor. El procesamiento local también significa velocidad instantánea sin depender de la velocidad de tu conexión a internet.',
          },
          {
            heading: 'Consejos para Obtener Mejores Resultados',
            text: 'Para obtener imágenes de alta calidad, selecciona una resolución mayor (200-300 DPI) si planeas imprimir las imágenes o mostrarlas en pantallas grandes. Para uso web o redes sociales, 72-150 DPI es suficiente y produce archivos más ligeros. Elige PNG para páginas con texto predominante o gráficos con líneas nítidas, y JPEG para páginas con fotografías. Si necesitas convertir muchas páginas, descarga todas las imágenes juntas en un archivo ZIP para mayor comodidad.',
          },
        ],
        faq: [
          { question: '¿En qué formatos puedo convertir las páginas?', answer: 'Puedes convertir las páginas del PDF a formato PNG (sin pérdida, ideal para texto y gráficos) o JPEG (comprimido, ideal para fotografías). Cada formato tiene ventajas según el tipo de contenido y el uso previsto de las imágenes resultantes.' },
          { question: '¿Puedo convertir solo algunas páginas del PDF?', answer: 'Sí. Puedes seleccionar páginas específicas para convertir o convertir todas las páginas del documento. Esto te permite extraer solo las imágenes que necesitas sin procesar el documento completo.' },
          { question: '¿Cuál es la resolución de las imágenes generadas?', answer: 'Puedes configurar la resolución según tus necesidades. Opciones de alta resolución producen imágenes nítidas ideales para impresión, mientras que resoluciones menores generan archivos más ligeros perfectos para uso web y digital.' },
          { question: '¿Se conserva la calidad del texto en las imágenes?', answer: 'Sí, con resoluciones adecuadas. A 200 DPI o más, el texto se ve nítido y legible. Elige formato PNG para la mejor fidelidad en texto, ya que es un formato sin pérdida que preserva cada detalle del renderizado.' },
          { question: '¿Puedo descargar todas las imágenes a la vez?', answer: 'Sí. SlimPDF te permite descargar las imágenes individualmente o todas juntas en un archivo ZIP comprimido, lo cual es especialmente conveniente cuando conviertes documentos con muchas páginas.' },
        ],
      },
      'images-to-pdf': {
        heading: 'Imágenes a PDF: Crea Documentos PDF a Partir de tus Imágenes',
        sections: [
          {
            heading: 'Cómo Funciona la Conversión de Imágenes a PDF',
            text: 'La herramienta de imágenes a PDF de SlimPDF toma una o más imágenes (JPEG, PNG, WebP) y las combina en un documento PDF donde cada imagen ocupa una página. Utilizando la biblioteca pdf-lib, cada imagen se incrusta en una página PDF con dimensiones ajustadas para un encuadre óptimo. El proceso calcula automáticamente la orientación y el tamaño de página apropiados basándose en las proporciones de cada imagen, asegurando que no se recorte ni distorsione el contenido visual.',
          },
          {
            heading: 'Casos de Uso Populares',
            text: 'Crear PDFs a partir de imágenes es una necesidad frecuente. Los fotógrafos compilan selecciones de fotos en portfolios PDF profesionales. Los estudiantes combinan fotos de notas manuscritas o pizarras en un solo documento organizado. Las empresas crean catálogos de productos a partir de fotografías individuales. Los agentes inmobiliarios generan documentos con fotos de propiedades. Los profesionales de la salud digitalizan registros fotográficos en documentos estructurados para historiales clínicos.',
          },
          {
            heading: 'Opciones de Configuración',
            text: 'SlimPDF ofrece control sobre cómo se organizan las imágenes en el PDF resultante. Puedes reordenar las imágenes arrastrándolas a la posición deseada antes de generar el PDF. La herramienta ajusta automáticamente la orientación de la página (vertical u horizontal) según cada imagen, o puedes forzar una orientación uniforme. También puedes configurar los márgenes y el ajuste de la imagen dentro de la página para obtener el aspecto profesional deseado.',
          },
          {
            heading: 'Privacidad y Procesamiento Local',
            text: 'Todas las imágenes se procesan y combinan directamente en tu navegador. No se suben a servidores externos, lo que garantiza la privacidad absoluta de tu contenido visual. Esto es crucial cuando trabajas con fotografías personales, documentos de identidad escaneados, imágenes médicas, evidencia fotográfica o cualquier contenido visual sensible. El procesamiento local también significa que la velocidad de conversión no depende de tu conexión a internet.',
          },
          {
            heading: 'Recomendaciones para Mejores Resultados',
            text: 'Para obtener PDFs de alta calidad, usa imágenes con buena resolución (al menos 300 DPI para impresión, 150 DPI para pantalla). Organiza las imágenes en el orden deseado antes de generar el PDF. Si las imágenes tienen diferentes orientaciones, la herramienta las ajustará automáticamente. Para documentos profesionales, utiliza imágenes con dimensiones consistentes. Verifica el PDF generado antes de compartirlo para asegurarte de que todas las imágenes se ven correctamente.',
          },
        ],
        faq: [
          { question: '¿Qué formatos de imagen puedo usar?', answer: 'SlimPDF acepta imágenes en formato JPEG, PNG y WebP. Estos son los formatos de imagen más comunes y cubren la mayoría de las necesidades. Las imágenes pueden tener cualquier resolución y proporción.' },
          { question: '¿Puedo cambiar el orden de las imágenes en el PDF?', answer: 'Sí. Puedes arrastrar y soltar las imágenes para reorganizarlas en el orden deseado antes de generar el PDF. El orden en que aparecen en la vista previa será el orden de las páginas en el documento final.' },
          { question: '¿Se reduce la calidad de las imágenes al convertirlas a PDF?', answer: 'Las imágenes se incrustan en el PDF con su calidad original. No se aplica recompresión adicional a las imágenes JPEG, y las imágenes PNG mantienen su calidad sin pérdida. El resultado es un PDF con la misma fidelidad visual que las imágenes originales.' },
          { question: '¿Hay un límite en la cantidad de imágenes?', answer: 'No hay un límite estricto impuesto por SlimPDF. Puedes combinar tantas imágenes como tu navegador pueda manejar en memoria. Para colecciones muy grandes, considera procesarlas en lotes para un rendimiento óptimo.' },
          { question: '¿El PDF resultante es compatible con todos los lectores?', answer: 'Sí. El PDF generado cumple con el estándar PDF y es compatible con todos los lectores de PDF populares: Adobe Acrobat, navegadores web, lectores de documentos móviles y cualquier aplicación que soporte el formato PDF.' },
        ],
      },
      'protect-pdf': {
        heading: 'Proteger PDF: Cifra tus Documentos con Contraseña',
        sections: [
          {
            heading: 'Cómo Funciona la Protección de PDF',
            text: 'La herramienta de protección de PDF de SlimPDF aplica cifrado basado en contraseña a tu documento PDF. El proceso utiliza algoritmos de cifrado estándar del formato PDF para proteger el contenido del documento. Puedes establecer una contraseña de apertura que se requiere para ver el documento, y/o una contraseña de propietario que controla los permisos de edición, impresión y copia. Todo el cifrado se realiza localmente en tu navegador usando pdf-lib, sin enviar tu documento ni tu contraseña a ningún servidor.',
          },
          {
            heading: 'Tipos de Protección Disponibles',
            text: 'SlimPDF ofrece dos niveles de protección con contraseña. La contraseña de apertura (usuario) impide que cualquier persona sin la contraseña pueda abrir y ver el documento — es la protección más fuerte. La contraseña de propietario permite ver el documento pero restringe acciones específicas como editar, imprimir, copiar texto o extraer páginas. Puedes usar ambas contraseñas simultáneamente para máxima seguridad: una para abrir y otra diferente para controlar los permisos de edición.',
          },
          {
            heading: 'Escenarios de Uso para Protección',
            text: 'Proteger PDFs con contraseña es esencial en muchas situaciones. Las empresas protegen informes financieros, planes estratégicos y documentos de recursos humanos. Los abogados cifran contratos y documentos legales sensibles. Los profesionales de la salud protegen historiales médicos y resultados de exámenes. Los profesores protegen exámenes y respuestas. Los freelancers protegen propuestas y cotizaciones antes de que el cliente acepte. La protección es crucial cuando se envían documentos por correo electrónico o se almacenan en la nube.',
          },
          {
            heading: 'Seguridad del Proceso de Cifrado',
            text: 'El aspecto más importante de proteger un PDF es la seguridad del proceso mismo. Con SlimPDF, tanto tu documento como la contraseña que elijas se procesan exclusivamente en tu navegador. Ningún dato se transmite a servidores externos, eliminando completamente el riesgo de interceptación. A diferencia de servicios en la nube donde tu documento y contraseña pasan por servidores de terceros, SlimPDF garantiza que solo tú conoces la contraseña de tu documento en todo momento.',
          },
          {
            heading: 'Consejos para Contraseñas Seguras',
            text: 'Para máxima seguridad, usa contraseñas de al menos 12 caracteres que combinen letras mayúsculas, minúsculas, números y símbolos especiales. Evita contraseñas predecibles como nombres, fechas de nacimiento o secuencias simples. Usa contraseñas diferentes para la contraseña de apertura y la de propietario. Guarda tus contraseñas en un gestor de contraseñas seguro — si olvidas la contraseña de apertura, no podrás recuperar el acceso al documento. Comparte la contraseña por un canal diferente al del documento.',
          },
        ],
        faq: [
          { question: '¿Qué pasa si olvido la contraseña?', answer: 'Si olvidas la contraseña de apertura, no podrás acceder al contenido del documento protegido. SlimPDF no almacena contraseñas ni tiene forma de recuperarlas. Es fundamental guardar la contraseña en un lugar seguro, como un gestor de contraseñas.' },
          { question: '¿Qué tan seguro es el cifrado?', answer: 'SlimPDF utiliza los algoritmos de cifrado estándar del formato PDF. Para documentos de alta sensibilidad, combina la protección con contraseña con otras medidas de seguridad como el almacenamiento cifrado y la transmisión segura del archivo.' },
          { question: '¿Mi contraseña se envía a algún servidor?', answer: 'No. Tanto tu documento como la contraseña se procesan completamente en tu navegador. Ningún dato sale de tu dispositivo. Este es el método más seguro posible para proteger un PDF, ya que elimina todo riesgo de interceptación.' },
          { question: '¿Puedo restringir solo la impresión o la copia?', answer: 'Sí. Con la contraseña de propietario, puedes configurar permisos específicos como permitir la visualización pero restringir la impresión, la copia de texto, la edición o la extracción de páginas. Esto es útil cuando quieres que otros lean el documento pero no lo modifiquen.' },
          { question: '¿Los lectores de PDF respetan la protección?', answer: 'Los lectores de PDF de buena reputación como Adobe Acrobat, navegadores web y aplicaciones móviles oficiales respetan la protección con contraseña. Sin embargo, es importante saber que la protección de contraseña de propietario es más fácil de eludir que la de apertura.' },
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
      'split-pdf': {
        title: 'PDF teilen',
        description: 'Extrahieren Sie bestimmte Seiten oder Seitenbereiche aus einem PDF-Dokument.',
        metaTitle: 'PDF teilen — Seiten aus PDF kostenlos extrahieren',
        metaDescription: 'Teilen Sie PDF-Dateien und extrahieren Sie bestimmte Seiten oder Seitenbereiche. 100% kostenlos und privat — Dateien verlassen niemals Ihren Browser.',
        metaKeywords: ['pdf teilen', 'pdf seiten extrahieren', 'pdf splitter', 'pdf aufteilen', 'pdf trennen'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        pageRange: 'Seitenbereich',
        pageRangeHelp: 'z.B. 1-3, 5, 8-10',
        split: 'PDF teilen',
        splitting: 'PDF wird geteilt...',
        extracting: 'Seiten werden extrahiert...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Teilung fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        errorRange: 'Ungültiger Seitenbereich. Bitte überprüfen Sie das Format und die Seitenzahlen.',
        splitComplete: 'Teilung abgeschlossen!',
        downloadBtn: 'Geteiltes PDF herunterladen',
        pageCount: '{count} Seiten',
      },
      'rotate-pdf': {
        title: 'PDF drehen',
        description: 'Drehen Sie alle oder einzelne Seiten eines PDF-Dokuments um 90, 180 oder 270 Grad.',
        metaTitle: 'PDF drehen — PDF-Seiten kostenlos drehen',
        metaDescription: 'Drehen Sie PDF-Seiten um 90, 180 oder 270 Grad. 100% kostenlos und privat — Dateien verlassen niemals Ihren Browser.',
        metaKeywords: ['pdf drehen', 'pdf seiten drehen', 'pdf rotieren', 'pdf ausrichtung ändern', 'pdf drehung'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        rotateAll: 'Alle Seiten drehen',
        rotateCW: '90° im Uhrzeigersinn',
        rotateCCW: '90° gegen den Uhrzeigersinn',
        rotate180: '180°',
        rotating: 'Seiten werden gedreht...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Drehung fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        rotateComplete: 'Drehung abgeschlossen!',
        downloadBtn: 'Gedrehtes PDF herunterladen',
        pageCount: '{count} Seiten',
        page: 'Seite',
      },
      'delete-pages': {
        title: 'PDF-Seiten löschen',
        description: 'Entfernen Sie bestimmte Seiten schnell und einfach aus einem PDF-Dokument.',
        metaTitle: 'PDF-Seiten löschen — Seiten aus PDF kostenlos entfernen',
        metaDescription: 'Entfernen Sie unerwünschte Seiten aus PDF-Dokumenten. 100% kostenlos und privat — Dateien verlassen niemals Ihren Browser.',
        metaKeywords: ['pdf seiten löschen', 'pdf seiten entfernen', 'seiten aus pdf löschen', 'pdf bearbeiten', 'pdf editor kostenlos'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        pagesToDelete: 'Zu löschende Seiten',
        pagesToDeleteHelp: 'z.B. 1, 3, 5-7',
        deleteBtn: 'Seiten löschen',
        deleting: 'Seiten werden gelöscht...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'Löschung fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        errorRange: 'Ungültiger Seitenbereich. Bitte überprüfen Sie das Format und die Seitenzahlen.',
        deleteComplete: 'Löschung abgeschlossen!',
        downloadBtn: 'Aktualisiertes PDF herunterladen',
        pageCount: '{count} Seiten',
        remaining: '{count} Seiten verbleibend',
      },
      'organize-pdf': {
        title: 'PDF organisieren',
        description: 'Ordnen Sie Seiten innerhalb eines PDF-Dokuments per Drag & Drop neu an.',
        metaTitle: 'PDF organisieren — PDF-Seiten kostenlos umsortieren',
        metaDescription: 'Sortieren Sie Seiten in einem PDF per Drag & Drop um. 100% kostenlos und privat — Dateien verlassen niemals Ihren Browser.',
        metaKeywords: ['pdf organisieren', 'pdf seiten umsortieren', 'pdf reihenfolge ändern', 'pdf seiten ordnen', 'pdf organizer'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        dragToReorder: 'Seiten zum Umsortieren ziehen',
        applyOrder: 'Neue Reihenfolge anwenden',
        organizing: 'Seiten werden neu geordnet...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Organisation fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        organizeComplete: 'Neuordnung abgeschlossen!',
        downloadBtn: 'Organisiertes PDF herunterladen',
        pageCount: '{count} Seiten',
        page: 'Seite',
      },
      'watermark-pdf': {
        title: 'PDF mit Wasserzeichen versehen',
        description: 'Fügen Sie benutzerdefinierte Text-Wasserzeichen zu Ihren PDF-Dokumenten für Branding oder Schutz hinzu.',
        metaTitle: 'PDF Wasserzeichen — Wasserzeichen zu PDF kostenlos hinzufügen',
        metaDescription: 'Fügen Sie benutzerdefinierte Text-Wasserzeichen zu PDF-Dokumenten hinzu. Wählen Sie Position, Größe, Farbe und Deckkraft. 100% kostenlos und privat.',
        metaKeywords: ['pdf wasserzeichen', 'wasserzeichen hinzufügen', 'pdf stempel', 'pdf branding', 'pdf wasserzeichen kostenlos'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        watermarkText: 'Wasserzeichen-Text',
        watermarkPlaceholder: 'z.B. VERTRAULICH',
        fontSize: 'Schriftgröße',
        opacity: 'Deckkraft',
        position: 'Position',
        center: 'Mitte',
        diagonal: 'Diagonal',
        topLeft: 'Oben links',
        topRight: 'Oben rechts',
        bottomLeft: 'Unten links',
        bottomRight: 'Unten rechts',
        color: 'Farbe',
        applying: 'Wasserzeichen wird angewendet...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'Wasserzeichen konnte nicht hinzugefügt werden. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        errorNoText: 'Bitte geben Sie einen Wasserzeichen-Text ein.',
        watermarkComplete: 'Wasserzeichen angewendet!',
        downloadBtn: 'PDF mit Wasserzeichen herunterladen',
      },
      'crop-pdf': {
        title: 'PDF zuschneiden',
        description: 'Schneiden Sie Ränder ab und passen Sie den sichtbaren Bereich von PDF-Seiten an.',
        metaTitle: 'PDF zuschneiden — PDF-Ränder kostenlos trimmen',
        metaDescription: 'Beschneiden und trimmen Sie PDF-Seitenränder. Passen Sie obere, untere, linke und rechte Ränder an. 100% kostenlos und privat.',
        metaKeywords: ['pdf zuschneiden', 'pdf trimmen', 'pdf ränder', 'pdf beschneiden', 'pdf zuschnitt kostenlos'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        topMargin: 'Oben',
        bottomMargin: 'Unten',
        leftMargin: 'Links',
        rightMargin: 'Rechts',
        unit: 'Einheit',
        mm: 'mm',
        percent: '%',
        cropping: 'Seiten werden zugeschnitten...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Zuschnitt fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        cropComplete: 'Zuschnitt abgeschlossen!',
        downloadBtn: 'Zugeschnittenes PDF herunterladen',
        pageCount: '{count} Seiten',
        cropBtn: 'PDF zuschneiden',
        allPages: 'Alle Seiten',
      },
      'sign-pdf': {
        title: 'PDF unterschreiben',
        description: 'Zeichnen Sie Ihre Unterschrift und platzieren Sie sie auf jeder Seite eines PDF-Dokuments.',
        metaTitle: 'PDF unterschreiben — Unterschrift zu PDF kostenlos hinzufügen',
        metaDescription: 'Zeichnen und fügen Sie Ihre Unterschrift zu PDF-Dokumenten hinzu. Wählen Sie Seite, Position und Größe. 100% kostenlos und privat.',
        metaKeywords: ['pdf unterschreiben', 'unterschrift zu pdf', 'pdf signieren', 'pdf e-signatur', 'pdf unterschrift kostenlos'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        drawSignature: 'Ihre Unterschrift zeichnen',
        clearSignature: 'Löschen',
        signPage: 'Unterschreiben auf Seite',
        pageNumber: 'Seite {number}',
        signaturePosition: 'Position',
        signatureSize: 'Größe',
        applySignature: 'Unterschrift anwenden',
        signing: 'Unterschrift wird angewendet...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Unterschrift fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        errorNoSignature: 'Bitte zeichnen Sie zuerst Ihre Unterschrift.',
        signComplete: 'Unterschrift angewendet!',
        downloadBtn: 'Unterschriebenes PDF herunterladen',
        pageCount: '{count} Seiten',
      },
      'pdf-to-images': {
        title: 'PDF zu Bildern',
        description: 'Konvertieren Sie jede Seite eines PDF-Dokuments in hochwertige Bilder.',
        metaTitle: 'PDF zu Bildern — PDF-Seiten kostenlos in Bilder umwandeln',
        metaDescription: 'Konvertieren Sie PDF-Seiten in JPEG-, PNG- oder WebP-Bilder. Wählen Sie Qualität und Skalierung. 100% kostenlos und privat.',
        metaKeywords: ['pdf zu bild', 'pdf zu jpg', 'pdf zu png', 'pdf in bild umwandeln', 'pdf konverter kostenlos'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        format: 'Format',
        quality: 'Qualität',
        scale: 'Skalierung',
        converting: 'Seiten werden konvertiert...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Konvertierung fehlgeschlagen. Die Datei ist möglicherweise beschädigt oder passwortgeschützt.',
        convertComplete: 'Konvertierung abgeschlossen!',
        downloadAll: 'Alle herunterladen',
        downloadBtn: 'Herunterladen',
        pageCount: '{count} Seiten',
        page: 'Seite',
      },
      'images-to-pdf': {
        title: 'Bilder zu PDF',
        description: 'Kombinieren Sie mehrere Bilder zu einem einzelnen PDF-Dokument.',
        metaTitle: 'Bilder zu PDF — PDF aus Bildern kostenlos erstellen',
        metaDescription: 'Konvertieren und kombinieren Sie mehrere Bilder zu einem einzelnen PDF-Dokument. Wählen Sie Seitengröße und Ausrichtung. 100% kostenlos und privat.',
        metaKeywords: ['bilder zu pdf', 'jpg zu pdf', 'png zu pdf', 'bilder in pdf umwandeln', 'bild zu pdf kostenlos'],
        dropLabel: 'Bilder hier ablegen',
        dropSublabel: 'JPEG, PNG oder WebP — mehrere Dateien unterstützt',
        pageSize: 'Seitengröße',
        a4: 'A4',
        letter: 'Letter',
        fitToImage: 'An Bild anpassen',
        orientation: 'Ausrichtung',
        portrait: 'Hochformat',
        landscape: 'Querformat',
        auto: 'Automatisch',
        margin: 'Rand',
        noMargin: 'Kein Rand',
        smallMargin: 'Klein',
        mediumMargin: 'Mittel',
        creating: 'PDF wird erstellt...',
        errorInvalid: 'Bitte wählen Sie gültige Bilddateien (JPEG, PNG, WebP).',
        errorFailed: 'PDF-Erstellung aus Bildern fehlgeschlagen.',
        createComplete: 'PDF erstellt!',
        downloadBtn: 'PDF herunterladen',
        imageCount: '{count} Bilder',
        clearAll: 'Alles löschen',
      },
      'protect-pdf': {
        title: 'PDF schützen',
        description: 'Fügen Sie Passwortschutz zu Ihren PDF-Dokumenten hinzu, um den Zugriff einzuschränken.',
        metaTitle: 'PDF schützen — PDF kostenlos mit Passwort schützen',
        metaDescription: 'Fügen Sie Passwortschutz zu PDF-Dokumenten hinzu. Sichern Sie Ihre Dateien mit Verschlüsselung. 100% kostenlos und privat.',
        metaKeywords: ['pdf schützen', 'pdf passwort', 'pdf verschlüsseln', 'pdf sicherheit', 'pdf schutz kostenlos'],
        dropLabel: 'PDF hier ablegen',
        dropSublabel: 'oder klicken zum Durchsuchen',
        changeFile: 'Datei ändern',
        password: 'Passwort',
        confirmPassword: 'Passwort bestätigen',
        protecting: 'PDF wird verschlüsselt...',
        errorInvalid: 'Bitte wählen Sie eine gültige PDF-Datei.',
        errorFailed: 'PDF-Schutz fehlgeschlagen. Die Datei ist möglicherweise beschädigt.',
        errorNoPassword: 'Bitte geben Sie ein Passwort ein.',
        errorMismatch: 'Die Passwörter stimmen nicht überein.',
        protectComplete: 'PDF geschützt!',
        downloadBtn: 'Geschütztes PDF herunterladen',
        pageCount: '{count} Seiten',
        strength: 'Passwortstärke',
        weak: 'Schwach',
        medium: 'Mittel',
        strong: 'Stark',
      },
    },
    pages: {
      about: {
        metaTitle: 'Über SlimPDF — Kostenlose PDF- & Bild-Tools',
        metaDescription: 'Erfahren Sie mehr über SlimPDF, eine kostenlose Suite von PDF- und Bild-Tools, die alles in Ihrem Browser verarbeitet.',
        metaKeywords: ['über slimpdf', 'kostenlose pdf-tools', 'pdf-tool datenschutz', 'browser pdf-kompressor'],
        title: 'Über SlimPDF',
        content: `<h2>Was ist SlimPDF?</h2>
<p>SlimPDF ist eine kostenlose Sammlung von Online-Tools für die Arbeit mit PDF-Dokumenten und Bildern. Unsere Tools umfassen einen PDF-Kompressor, eine PDF-Zusammenführung, einen Bildkompressor, einen Bildskalierer und einen Bildformat-Konverter. Alle Tools sind darauf ausgelegt, schnell, einfach zu bedienen und völlig kostenlos zu sein — keine Anmeldung, keine Wasserzeichen, keine Dateigrößenbeschränkungen.</p>

<h2>Unser Datenschutz-Ansatz</h2>
<p>Was SlimPDF von nahezu jedem anderen Online-PDF- und Bild-Tool unterscheidet, ist unser Ansatz zum Datenschutz. <strong>Ihre Dateien verlassen niemals Ihr Gerät.</strong> Die gesamte Verarbeitung erfolgt direkt in Ihrem Webbrowser mit clientseitiger JavaScript-Technologie. Keine Dateien werden auf irgendeinen Server hochgeladen — niemals.</p>
<p>Die meisten Online-PDF- und Bild-Tools erfordern, dass Sie Ihre Dateien auf deren Server hochladen. Das bedeutet, dass Ihre sensiblen Dokumente, persönlichen Fotos und privaten Dateien durch Drittanbieter-Infrastruktur geleitet werden. Bei SlimPDF existiert dieses Risiko schlichtweg nicht. Sobald die Seite geladen ist, funktionieren die Tools sogar offline.</p>

<h2>Wie es funktioniert</h2>
<p>SlimPDF nutzt moderne Browser-APIs für die Dateiverarbeitung. PDF-Operationen werden von der <strong>pdf-lib</strong>-Bibliothek angetrieben, die PDF-Dokumente vollständig in JavaScript erstellen, ändern und komprimieren kann. Bildoperationen verwenden die native <strong>Canvas API</strong> des Browsers, die leistungsstarke Bildbearbeitung ohne externe Abhängigkeiten ermöglicht.</p>
<p>Wenn Sie eine Datei auswählen, wird sie in den Speicher Ihres Browsers geladen. Das Tool führt die gewünschte Operation (Komprimierung, Zusammenführung, Skalierung oder Formatkonvertierung) mit diesen clientseitigen Bibliotheken durch. Das Ergebnis steht dann zum Download bereit — alles ohne eine einzige Netzwerkanfrage an einen Remote-Server.</p>

<h2>Warum wir SlimPDF entwickelt haben</h2>
<p>Wir glauben, dass grundlegende Datei-Tools kostenlos, privat und für jeden zugänglich sein sollten. Viele bestehende Dienste setzen künstliche Grenzen, erfordern Kontoerstellung, fügen Wasserzeichen hinzu oder verlangen Abogebühren für einfache Operationen wie das Komprimieren einer PDF oder das Skalieren eines Bildes. Schlimmer noch, die meisten laden Ihre Dateien auf ihre Server hoch, was unnötige Datenschutzrisiken schafft.</p>
<p>SlimPDF wurde als Alternative entwickelt: ein Satz leistungsstarker, kompromissloser Tools, die Ihre Privatsphäre respektieren und nichts kosten. Ob Student, Berufstätiger oder Gelegenheitsnutzer — SlimPDF ist für Sie da.</p>

<h2>Technologie</h2>
<p>SlimPDF wurde mit <strong>Next.js</strong> entwickelt, einem modernen Web-Framework für schnelle, SEO-optimierte Anwendungen. Die Website wird statisch generiert und auf einem globalen CDN bereitgestellt, um schnelle Ladezeiten weltweit zu gewährleisten. Alle Tools laufen vollständig in Ihrem Browser — es gibt keinen Backend-Server, der Ihre Dateien verarbeitet.</p>

<h2>Kontakt</h2>
<p>Fragen, Feedback oder Kooperationsanfragen? Kontaktieren Sie uns unter <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Datenschutzerklärung — SlimPDF',
        metaDescription: 'SlimPDF Datenschutzerklärung. Ihre Dateien verlassen niemals Ihren Browser — alle Verarbeitung erfolgt clientseitig.',
        metaKeywords: ['slimpdf datenschutz', 'datenschutzerklärung', 'datenschutz', 'pdf-tool ohne upload'],
        title: 'Datenschutzerklärung',
        content: `<p><em>Letzte Aktualisierung: 15. März 2026</em></p>

<h2>Übersicht</h2>
<p>SlimPDF („wir", „uns", „unser") ist dem Schutz Ihrer Privatsphäre verpflichtet. Diese Datenschutzerklärung erläutert, wie wir mit Ihren Informationen umgehen, wenn Sie unsere Website unter <strong>slimpdf.org</strong> nutzen.</p>

<h2>Dateiverarbeitung</h2>
<p><strong>Ihre Dateien verlassen niemals Ihr Gerät.</strong> Die gesamte PDF- und Bildverarbeitung bei SlimPDF erfolgt vollständig in Ihrem Webbrowser mit clientseitigem JavaScript. Keine Dateien werden auf unsere Server oder Server von Drittanbietern hochgeladen. Wir haben keinen Zugriff auf Dateien, die Sie mit unseren Tools verarbeiten.</p>
<p>Das bedeutet:</p>
<ul>
<li>Wir können Ihre Dateien nicht sehen, darauf zugreifen oder sie speichern</li>
<li>Keine Dateidaten werden über das Internet übertragen</li>
<li>Ihre Dateien verbleiben jederzeit auf Ihrem Gerät</li>
<li>Die Tools funktionieren offline, sobald die Seite geladen ist</li>
</ul>

<h2>Erhobene Informationen</h2>
<p>Wir erheben keine personenbezogenen Daten wie Namen, E-Mail-Adressen oder Kontodaten. Es gibt kein Benutzerregistrierungs- oder Anmeldesystem.</p>
<p>Wir können anonyme, aggregierte Nutzungsdaten über die folgenden Dienste erheben:</p>

<h3>Google AdSense</h3>
<p>Wir verwenden Google AdSense zur Anzeige von Werbung. Google kann Cookies und ähnliche Technologien verwenden, um Anzeigen basierend auf Ihren früheren Besuchen auf dieser und anderen Websites zu schalten. Sie können personalisierte Werbung in den <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google Anzeigeneinstellungen</a> deaktivieren.</p>

<h3>Analytik</h3>
<p>Wir können Analysedienste nutzen, um zu verstehen, wie Besucher unsere Website verwenden. Diese Daten sind anonym und aggregiert und können Informationen wie besuchte Seiten, Verweildauer, Browsertyp und Gerätetyp umfassen. Es werden keine personenbezogenen Daten erhoben.</p>

<h2>Cookies</h2>
<p>SlimPDF selbst verwendet nur einen einzigen localStorage-Eintrag, um Ihre Hell-/Dunkel-Modus-Präferenz zu speichern. Drittanbieterdienste (wie Google AdSense) können eigene Cookies setzen. Sie können die Cookie-Einstellungen in Ihren Browsereinstellungen verwalten.</p>

<h2>Links zu Drittanbietern</h2>
<p>Unsere Website kann Links zu externen Websites enthalten. Wir sind nicht verantwortlich für die Datenschutzpraktiken dieser Websites.</p>

<h2>Datensicherheit</h2>
<p>Da wir Ihre Dateien oder persönlichen Daten weder erheben noch speichern, besteht kein Risiko einer Datenverletzung in Bezug auf Ihre Dokumente. Die Website wird über HTTPS bereitgestellt, um eine sichere Kommunikation zu gewährleisten.</p>

<h2>Änderungen dieser Erklärung</h2>
<p>Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Änderungen werden auf dieser Seite mit einem aktualisierten Datum veröffentlicht. Die fortgesetzte Nutzung der Website nach Änderungen gilt als Akzeptanz der aktualisierten Erklärung.</p>

<h2>Kontakt</h2>
<p>Wenn Sie Fragen zu dieser Datenschutzerklärung haben, kontaktieren Sie uns unter <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Nutzungsbedingungen — SlimPDF',
        metaDescription: 'SlimPDF Nutzungsbedingungen. Verstehen Sie die Bedingungen für die Nutzung unserer kostenlosen PDF- und Bild-Tools.',
        metaKeywords: ['slimpdf nutzungsbedingungen', 'nutzungsbedingungen', 'agb', 'nutzungsrichtlinie'],
        title: 'Nutzungsbedingungen',
        content: `<p><em>Letzte Aktualisierung: 15. März 2026</em></p>

<h2>Annahme der Bedingungen</h2>
<p>Durch den Zugriff auf und die Nutzung von SlimPDF („der Dienst"), verfügbar unter <strong>slimpdf.org</strong>, stimmen Sie diesen Nutzungsbedingungen zu. Wenn Sie mit einem Teil dieser Bedingungen nicht einverstanden sind, nutzen Sie den Dienst bitte nicht.</p>

<h2>Beschreibung des Dienstes</h2>
<p>SlimPDF bietet kostenlose Online-Tools zur Verarbeitung von PDF-Dokumenten und Bildern, einschließlich Komprimierung, Zusammenführung, Skalierung und Formatkonvertierung. Die gesamte Dateiverarbeitung erfolgt lokal in Ihrem Webbrowser. Keine Dateien werden auf unsere Server hochgeladen.</p>

<h2>Nutzung des Dienstes</h2>
<p>Sie dürfen SlimPDF für persönliche und kommerzielle Zwecke nutzen, vorbehaltlich der folgenden Bedingungen:</p>
<ul>
<li>Sie werden den Dienst nicht für rechtswidrige Zwecke nutzen</li>
<li>Sie werden nicht versuchen, den Dienst zu stören oder zu beeinträchtigen</li>
<li>Sie werden nicht versuchen, auf den Dienst über automatisierte Mittel (Bots, Scraper) in einem Umfang zuzugreifen, der den Dienst für andere Nutzer beeinträchtigen könnte</li>
<li>Sie werden den Dienst nicht als Ihren eigenen weitervertreiben oder weiterverkaufen</li>
</ul>

<h2>Geistiges Eigentum</h2>
<p>Der Name SlimPDF, das Logo, das Website-Design und der Originalinhalt sind Eigentum von SlimPDF. Sie dürfen unser Branding oder unsere Website-Inhalte nicht ohne Erlaubnis kopieren, ändern oder verbreiten. Die Tools selbst verwenden Open-Source-Bibliotheken, die jeweils ihren eigenen Lizenzen unterliegen.</p>

<h2>Benutzerdateien</h2>
<p>Sie behalten das volle Eigentum an allen Dateien, die Sie mit SlimPDF verarbeiten. Da die gesamte Verarbeitung in Ihrem Browser stattfindet, haben wir keinen Zugriff auf Ihre Dateien. Sie sind dafür verantwortlich sicherzustellen, dass Sie das Recht haben, die Dateien zu verarbeiten, die Sie mit unseren Tools verwenden.</p>

<h2>Haftungsausschluss</h2>
<p>SlimPDF wird „wie besehen" und „wie verfügbar" ohne Gewährleistungen jeglicher Art bereitgestellt, weder ausdrücklich noch stillschweigend. Wir garantieren nicht, dass:</p>
<ul>
<li>Der Dienst ununterbrochen oder fehlerfrei sein wird</li>
<li>Die Ergebnisse der Tools Ihren spezifischen Anforderungen entsprechen</li>
<li>Mängel im Dienst behoben werden</li>
</ul>
<p>Obwohl wir nach Genauigkeit und Zuverlässigkeit streben, können die Ergebnisse der Dateiverarbeitung je nach Eingabedatei variieren. Wir empfehlen, das Ergebnis zu überprüfen, bevor Sie sich für kritische Zwecke darauf verlassen.</p>

<h2>Haftungsbeschränkung</h2>
<p>Im maximal gesetzlich zulässigen Umfang haften SlimPDF und seine Betreiber nicht für direkte, indirekte, zufällige, besondere oder Folgeschäden, die aus der Nutzung oder der Unmöglichkeit der Nutzung des Dienstes entstehen.</p>

<h2>Werbung</h2>
<p>SlimPDF zeigt Werbung über Google AdSense an, um den kostenlosen Betrieb des Dienstes zu unterstützen. Werbeinhalte werden von Google und seinen Partnern bereitgestellt und nicht von SlimPDF unterstützt.</p>

<h2>Änderungen der Bedingungen</h2>
<p>Wir können diese Nutzungsbedingungen jederzeit ändern. Änderungen werden sofort nach Veröffentlichung auf dieser Seite wirksam. Ihre fortgesetzte Nutzung des Dienstes nach Änderungen gilt als Akzeptanz der aktualisierten Bedingungen.</p>

<h2>Anwendbares Recht</h2>
<p>Diese Bedingungen unterliegen dem Recht Brasiliens und werden in Übereinstimmung damit ausgelegt, ohne Berücksichtigung von Kollisionsnormen.</p>

<h2>Kontakt</h2>
<p>Wenn Sie Fragen zu diesen Bedingungen haben, kontaktieren Sie uns unter <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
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
        heading: 'Alles, was Sie über PDF-Komprimierung wissen müssen',
        sections: [
          {
            heading: 'Wie die PDF-Komprimierung funktioniert',
            text: 'PDF-Dateien können eine Vielzahl von Elementen enthalten: Text, Schriftarten, Bilder, Vektorgrafiken, Metadaten und interne Querverweistabellen. Im Laufe der Zeit können PDFs beim Bearbeiten und Speichern redundante Daten ansammeln, die die Dateigröße aufblähen, ohne sichtbaren Inhalt hinzuzufügen. Der Kompressor von SlimPDF funktioniert, indem er die interne Struktur des PDFs von Grund auf neu aufbaut. Er kopiert alle Seiten in ein neues, sauberes Dokument, verwendet Objekt-Stream-Komprimierung zur Reduzierung des internen Overheads und entfernt optional Metadaten. Das Ergebnis ist ein schlankeres PDF, das identisch zum Original aussieht.',
          },
          {
            heading: 'Warum die Dateigröße wichtig ist',
            text: 'Große PDF-Dateien verursachen Probleme in vielen alltäglichen Situationen. E-Mail-Anbieter beschränken Anhänge typischerweise auf 10-25 MB. Upload-Formulare auf Websites, Bewerbungsportalen und Behördenwebseiten haben oft noch strengere Grenzen. Große PDFs brauchen bei langsamen Verbindungen länger zum Herunterladen und verbrauchen mehr Speicherplatz auf Ihrem Gerät. Durch die Komprimierung Ihrer PDFs machen Sie sie einfacher zu teilen, hochzuladen und zu speichern — ohne den Inhalt oder die visuelle Qualität Ihrer Dokumente zu beeinträchtigen.',
          },
          {
            heading: 'Vollständiger Datenschutz durch clientseitige Verarbeitung',
            text: 'Die meisten Online-PDF-Tools erfordern, dass Sie Ihre Datei auf einen Remote-Server hochladen, wo die Komprimierung stattfindet. Das bedeutet, dass Ihre sensiblen Dokumente — Verträge, Krankenakten, Finanzberichte, Ausweise — durch Drittanbieter-Infrastruktur geleitet werden. Bei SlimPDF existiert dieses Risiko nicht. Der gesamte Komprimierungsprozess läuft in Ihrem Browser mit der pdf-lib JavaScript-Bibliothek. Ihr PDF wird in den lokalen Speicher geladen, verarbeitet, und das Ergebnis steht zum Download bereit — alles ohne ein einziges Byte an irgendeinen Server zu senden. Das Tool funktioniert sogar offline, sobald die Seite geladen ist.',
          },
          {
            heading: 'Die richtige Komprimierungsstufe wählen',
            text: 'SlimPDF bietet drei Komprimierungsstufen. Niedrige Komprimierung bewahrt alle Metadaten und verwendet minimale interne Optimierung — ideal, wenn Sie die kleinstmögliche Änderung an der Datei wünschen. Mittlere Komprimierung wendet Objekt-Stream-Kodierung für ein gutes Gleichgewicht zwischen Größenreduktion und Metadatenerhalt an. Hohe Komprimierung entfernt alle Metadaten (Titel, Autor, Betreff, Schlüsselwörter, Produzent, Ersteller) zusätzlich zur vollständigen Strukturoptimierung und erzielt die maximale Dateigrößenreduktion. Für die meisten Anwendungsfälle bietet die mittlere Komprimierung den besten Kompromiss.',
          },
          {
            heading: 'Tipps für beste Ergebnisse',
            text: 'PDF-Komprimierung funktioniert am besten bei Dateien mit redundanten internen Strukturen oder umfangreichen Metadaten. Gescannte Dokumente (die im Wesentlichen große Bilder in einem PDF eingebettet sind) zeigen möglicherweise geringere Reduktionen, da die Bilddaten bereits komprimiert sind. Für beste Ergebnisse bei gescannten PDFs erwägen Sie, mit einer niedrigeren DPI zu scannen oder einen dedizierten Bildkomprimierungsschritt vor der PDF-Erstellung durchzuführen. Wenn Sie ein PDF mit vielen hochauflösenden Bildern reduzieren müssen, probieren Sie die hohe Komprimierungsstufe, um die Einsparungen zu maximieren.',
          },
        ],
        faq: [
          { question: 'Wie funktioniert die PDF-Komprimierung?', answer: 'SlimPDF komprimiert Ihr PDF, indem es die interne Struktur neu aufbaut, redundante Daten entfernt und Objekt-Streams zur Reduzierung der Dateigröße verwendet. Alles geschieht direkt in Ihrem Browser — Ihre Datei wird niemals auf einen Server hochgeladen.' },
          { question: 'Ist meine Datei beim Komprimieren sicher?', answer: 'Ja, zu 100%. Ihr PDF verlässt niemals Ihren Browser. Die gesamte Komprimierung wird lokal mit clientseitigem JavaScript durchgeführt. Keine Daten werden an irgendeinen Server gesendet, was es vollständig privat und sicher macht.' },
          { question: 'Wie stark kann ich meine PDF-Dateigröße reduzieren?', answer: 'Die Ergebnisse variieren je nach PDF-Inhalt. PDFs mit vielen Metadaten oder redundanten internen Strukturen können deutliche Reduktionen erzielen. Die hohe Komprimierungsstufe entfernt Metadaten für maximale Einsparungen. Typische Reduktionen liegen zwischen 5% und 40%.' },
          { question: 'Ist dieser PDF-Kompressor kostenlos?', answer: 'Ja, SlimPDF ist völlig kostenlos ohne Anmeldung. Keine Dateibeschränkungen, keine Wasserzeichen und keine versteckten Gebühren. Es funktioniert sogar offline, sobald die Seite geladen ist.' },
          { question: 'Kann ich passwortgeschützte PDFs komprimieren?', answer: 'SlimPDF kann versuchen, verschlüsselte PDFs zu öffnen, aber die Ergebnisse hängen von der Art des Schutzes ab. Einige Verschlüsselungsmethoden verhindern die Verarbeitung der Datei. Wenn Ihr PDF nicht komprimiert werden kann, versuchen Sie zunächst, den Passwortschutz zu entfernen.' },
        ],
      },
      'merge-pdf': {
        heading: 'Alles, was Sie über PDF-Zusammenführung wissen müssen',
        sections: [
          {
            heading: 'Wie die PDF-Zusammenführung funktioniert',
            text: 'Der PDF-Zusammenführer von SlimPDF erstellt ein neues leeres Dokument und kopiert die Seiten aus jeder Ihrer Quell-PDFs, wobei der ursprüngliche Seiteninhalt, die Abmessungen und die Formatierung erhalten bleiben. Das Tool verwendet die pdf-lib-Bibliothek, um diesen Prozess vollständig in Ihrem Browser abzuwickeln. Sie können beliebig viele Dateien hinzufügen und sie vor dem Zusammenführen umsortieren, um die gewünschte Reihenfolge zu erhalten. Das zusammengeführte PDF enthält alle Seiten in Ihrer gewählten Reihenfolge.',
          },
          {
            heading: 'Wann Sie PDFs zusammenführen müssen',
            text: 'Das Kombinieren von PDF-Dokumenten ist in vielen Zusammenhängen eine häufige Anforderung. Sie müssen möglicherweise mehrere gescannte Seiten in ein einzelnes Dokument zusammenführen, Kapitel eines Berichts kombinieren, Rechnungen zur Buchhaltung konsolidieren oder ein Portfolio von Arbeitsproben zusammenstellen. Anstatt zu drucken und erneut zu scannen oder teure PDF-Software zu kaufen, können Sie mit SlimPDF PDFs sofort und kostenlos zusammenführen.',
          },
          {
            heading: 'Datenschutz und Sicherheit',
            text: 'Wenn Sie PDFs mit SlimPDF zusammenführen, bleiben Ihre Dokumente vollständig auf Ihrem Gerät. Dies ist besonders wichtig beim Umgang mit sensiblen Materialien wie Rechtsverträgen, Finanzunterlagen oder persönlichen Ausweisdokumenten. Anders als serverbasierte Tools überträgt SlimPDF Ihre Dateien niemals über das Internet. Die Zusammenführung läuft lokal in Ihrem Browser, und das kombinierte PDF wird im Speicher Ihres Geräts erzeugt.',
          },
          {
            heading: 'Umsortierung und Organisation',
            text: 'Nach dem Hinzufügen von Dateien können Sie die Pfeiltasten nach oben und unten verwenden, um sie in die gewünschte Reihenfolge zu bringen. Das endgültige zusammengeführte PDF folgt genau dieser Sequenz. Dies ist besonders nützlich beim Kombinieren von Dokumenten, die einer bestimmten Reihenfolge folgen müssen, wie Kapitel in einem Buch, Seiten eines Formulars oder Abschnitte einer Präsentation.',
          },
          {
            heading: 'Tipps für beste Ergebnisse',
            text: 'Für die reibungsloseste Zusammenführung stellen Sie sicher, dass alle Ihre PDF-Dateien nicht passwortgeschützt sind. Wenn eine Datei Einschränkungen hat, versuchen Sie, diese vor dem Hinzufügen zur Zusammenführungswarteschlange zu entfernen. Es gibt kein festes Limit für die Anzahl der Dateien, die Sie zusammenführen können, aber sehr große Zusammenführungen (Hunderte von Dateien oder Tausende von Seiten) können durch den verfügbaren Arbeitsspeicher Ihres Geräts begrenzt sein. Für beste Leistung schließen Sie andere Browser-Tabs, um Ressourcen freizugeben.',
          },
        ],
        faq: [
          { question: 'Wie führe ich mehrere PDFs zu einem zusammen?', answer: 'Ziehen Sie Ihre PDF-Dateien einfach per Drag & Drop auf SlimPDF, ordnen Sie sie in der gewünschten Reihenfolge an und klicken Sie auf Zusammenführen. Das kombinierte PDF wird sofort in Ihrem Browser erstellt und steht zum Download bereit.' },
          { question: 'Gibt es ein Limit für die Anzahl der PDFs, die ich zusammenführen kann?', answer: 'Es gibt kein festes Limit. Sie können so viele PDF-Dateien hinzufügen, wie Sie benötigen. Da die gesamte Verarbeitung in Ihrem Browser stattfindet, ist die einzige Einschränkung der verfügbare Arbeitsspeicher Ihres Geräts.' },
          { question: 'Werden meine Dateien auf einen Server hochgeladen?', answer: 'Nein. SlimPDF führt PDFs vollständig in Ihrem Browser mit clientseitigem JavaScript zusammen. Ihre Dateien verlassen niemals Ihr Gerät, was vollständigen Datenschutz und Sicherheit gewährleistet.' },
          { question: 'Kann ich die Seiten vor dem Zusammenführen umsortieren?', answer: 'Ja. Nachdem Sie Ihre PDF-Dateien hinzugefügt haben, können Sie sie mit den Pfeiltasten nach oben und unten umsortieren. Das endgültige zusammengeführte PDF folgt der von Ihnen festgelegten Reihenfolge.' },
          { question: 'Beeinflusst das Zusammenführen die Qualität meiner PDFs?', answer: 'Nein. Beim Zusammenführen werden die Seiten unverändert aus den Quelldokumenten in das neue kombinierte PDF kopiert. Inhalt, Formatierung und Auflösung jeder Seite bleiben unverändert.' },
        ],
      },
      'compress-image': {
        heading: 'Alles, was Sie über Bildkomprimierung wissen müssen',
        sections: [
          {
            heading: 'Wie die Bildkomprimierung funktioniert',
            text: 'Der Bildkompressor von SlimPDF nutzt die integrierte Canvas API Ihres Browsers, um Bilder mit dem von Ihnen gewählten Qualitätsniveau neu zu kodieren. Wenn Sie den Qualitätsprozentsatz senken, verwirft der Encoder mehr visuelle Daten, die das menschliche Auge weniger wahrscheinlich bemerkt, was zu einer kleineren Datei führt. JPEG und WebP sind verlustbehaftete Formate, bei denen einige Daten bei der Komprimierung dauerhaft entfernt werden. PNG-Bilder bei hohen Qualitätseinstellungen werden als PNG (verlustfrei) beibehalten; bei niedrigeren Einstellungen werden sie für maximale Größenreduktion in JPEG konvertiert.',
          },
          {
            heading: 'Warum Bildkomprimierung wichtig ist',
            text: 'Unkomprimierte oder hochauflösende Bilder sind eine der größten Ursachen für langsame Website-Ladezeiten. Ein einzelnes nicht optimiertes Foto kann 5-10 MB groß sein, während die komprimierte Version bei vergleichbarer visueller Qualität nur 200-500 KB betragen kann. Bildkomprimierung ist unverzichtbar für Webentwickler, Blogger, E-Commerce-Verkäufer und alle, die Bilder online teilen. Kleinere Bilder bedeuten schnellere Seitenladezeiten, bessere SEO-Rankings, niedrigere Bandbreitenkosten und ein flüssigeres Nutzererlebnis.',
          },
          {
            heading: 'Vollständiger Datenschutz — Kein Server-Upload',
            text: 'Wenn Sie Bilder mit SlimPDF komprimieren, verlassen Ihre Fotos und Grafiken niemals Ihr Gerät. Jede Komprimierungsoperation läuft lokal in Ihrem Browser über die Canvas API. Dies ist entscheidend für Fotografen, Unternehmen und alle, die mit sensiblen oder urheberrechtlich geschützten Bildern arbeiten. Anders als die meisten Online-Kompressoren, die Ihre Bilder zum Verarbeiten auf einen Server hochladen, stellt SlimPDF sicher, dass Ihre Dateien zu 100% privat bleiben.',
          },
          {
            heading: 'Stapelverarbeitung für Effizienz',
            text: 'SlimPDF unterstützt Stapel-Bildkomprimierung, mit der Sie mehrere Bilder hinzufügen und alle auf einmal komprimieren können. Dies spart enorm viel Zeit, wenn Sie eine ganze Galerie, eine Reihe von Produktfotos oder eine Sammlung von Screenshots optimieren müssen. Nach der Komprimierung können Sie jedes Bild einzeln herunterladen oder den Button „Alle herunterladen" verwenden, um alles auf einmal zu erhalten.',
          },
          {
            heading: 'Die richtige Qualitätsbalance finden',
            text: 'Der Qualitätsregler reicht von 1% bis 100%. Für die meisten Anwendungsfälle liefert eine Qualitätseinstellung zwischen 60-80% hervorragende Ergebnisse — visuell ununterscheidbar vom Original für die meisten Betrachter, aber mit deutlich kleineren Dateigrößen. Für Webbilder ist 70-75% oft der optimale Wert. Für Druck- oder Archivierungszwecke verwenden Sie 85-95%. Je niedriger Sie gehen, desto kleiner die Datei, aber desto sichtbarer werden Artefakte, besonders in Bereichen mit sanften Farbverläufen oder feinen Details.',
          },
        ],
        faq: [
          { question: 'Wie funktioniert die Bildkomprimierung?', answer: 'SlimPDF nutzt die integrierte Canvas API Ihres Browsers, um Bilder mit dem gewählten Qualitätsniveau neu zu kodieren. Das Senken des Qualitätsprozentsatzes entfernt mehr visuelle Daten, was zu kleineren Dateien führt. Alles wird lokal verarbeitet — Ihre Bilder verlassen niemals Ihr Gerät.' },
          { question: 'Welche Bildformate kann ich komprimieren?', answer: 'Sie können JPEG-, PNG- und WebP-Bilder komprimieren. PNG-Bilder bei hohen Qualitätseinstellungen bleiben als PNG erhalten; andernfalls werden sie für maximale Komprimierung in JPEG konvertiert.' },
          { question: 'Werden meine Bilder auf einen Server hochgeladen?', answer: 'Nein. Die gesamte Bildkomprimierung findet vollständig in Ihrem Browser statt. Ihre Dateien werden niemals an einen Server gesendet, was SlimPDF zu 100% privat und sicher macht. Es funktioniert sogar offline nach dem Laden der Seite.' },
          { question: 'Kann ich mehrere Bilder gleichzeitig komprimieren?', answer: 'Ja. Sie können mehrere Bilder hinzufügen und alle in einem Stapel komprimieren. Nach der Komprimierung laden Sie jedes Bild einzeln oder alle auf einmal herunter. Das Tool ist völlig kostenlos ohne Anmeldung.' },
          { question: 'Welche Qualitätseinstellung sollte ich verwenden?', answer: 'Für die Webnutzung bieten 70-75% ein hervorragendes Gleichgewicht zwischen visueller Qualität und Dateigröße. Für den Druck verwenden Sie 85-95%. Der Qualitätsregler gibt Ihnen volle Kontrolle, um den richtigen Kompromiss für Ihre Bedürfnisse zu finden.' },
        ],
      },
      'resize-image': {
        heading: 'Alles, was Sie über Bildskalierung wissen müssen',
        sections: [
          {
            heading: 'Wie die Bildskalierung funktioniert',
            text: 'Der Bildskalierer von SlimPDF nutzt die Canvas API des Browsers, um Ihr Bild in neuen Abmessungen neu zu zeichnen. Wenn Sie eine Breite und Höhe angeben, erstellt das Tool ein neues Canvas dieser Größe und skaliert Ihr Originalbild passend. Die Seitenverhältnis-Sperre (standardmäßig aktiviert) sorgt für proportionale Skalierung — ändern Sie die Breite und die Höhe passt sich automatisch an. Für benutzerdefinierte Seitenverhältnisse entsperren Sie die Einschränkung und geben Sie die Abmessungen frei ein.',
          },
          {
            heading: 'Warum Skalierung wichtig ist',
            text: 'Bilder müssen häufig für verschiedene Zwecke skaliert werden. Social-Media-Plattformen haben spezifische Abmessungsanforderungen für Profilbilder, Titelbilder und Beiträge. Websites benötigen optimierte Bilder, die schnell laden, ohne größer als nötig zu sein. E-Mail-Clients können Probleme mit übergroßen Bildern haben. Die Skalierung auf die exakten Abmessungen, die Sie benötigen, vermeidet die Verschwendung von Bandbreite und Speicherplatz und stellt sicher, dass Ihre Bilder auf allen Plattformen korrekt angezeigt werden.',
          },
          {
            heading: 'Social-Media-Vorlagen',
            text: 'SlimPDF enthält integrierte Vorlagen für die beliebtesten Social-Media-Plattformen: Instagram (Beiträge, Stories), Twitter/X (Beiträge, Header), Facebook (Beiträge, Cover) und LinkedIn (Beiträge, Banner). Diese Vorlagen setzen die exakten Pixel-Abmessungen, die jede Plattform empfiehlt, und ersparen Ihnen die Mühe, die Spezifikationen nachzuschlagen. Klicken Sie einfach auf eine Vorlage und skalieren Sie — Ihr Bild hat die perfekte Größe für diese Plattform.',
          },
          {
            heading: 'Datenschutz und Offline-Nutzung',
            text: 'Wie alle SlimPDF-Tools verarbeitet der Bildskalierer Ihre Dateien vollständig in Ihrem Browser. Ihre Bilder werden niemals auf einen Server hochgeladen. Dies ist besonders wichtig für Profis, die Kundenfotos, medizinische Bilder oder vertrauliche Dokumente skalieren. Das Tool funktioniert offline, sobald die Seite geladen ist, und eignet sich ideal für die Nutzung unterwegs oder in Umgebungen ohne zuverlässigen Internetzugang.',
          },
          {
            heading: 'Ausgabeformat- und Qualitätsoptionen',
            text: 'Nach der Skalierung können Sie Ihr Ausgabeformat wählen: JPEG, PNG oder WebP. Für JPEG und WebP ermöglicht ein Qualitätsregler die Kontrolle über das Verhältnis zwischen Dateigröße und visueller Treue. Die PNG-Ausgabe ist verlustfrei und bewahrt jedes Pixel, führt aber zu größeren Dateien. Für die Webnutzung liefern JPEG oder WebP bei 80-90% Qualität typischerweise die besten Ergebnisse. Eine Live-Vorschau zeigt Ihnen genau, wie das skalierte Bild vor dem Herunterladen aussehen wird.',
          },
        ],
        faq: [
          { question: 'Wie skaliere ich ein Bild online?', answer: 'Laden Sie Ihr Bild auf SlimPDF hoch, geben Sie die gewünschte Breite und Höhe in Pixeln ein (oder verwenden Sie eine Social-Media-Vorlage), wählen Sie Ihr Ausgabeformat und klicken Sie auf Skalieren. Das skalierte Bild wird sofort in Ihrem Browser generiert und steht zum Download bereit.' },
          { question: 'Kann ich das Seitenverhältnis beim Skalieren beibehalten?', answer: 'Ja. Die Seitenverhältnis-Sperre ist standardmäßig aktiviert. Wenn Sie die Breite ändern, passt sich die Höhe automatisch an, um die Proportionen beizubehalten. Sie können sie entsperren, um benutzerdefinierte Abmessungen frei einzugeben.' },
          { question: 'Wird mein Bild auf einen Server hochgeladen?', answer: 'Nein. SlimPDF skaliert Bilder vollständig in Ihrem Browser mit der Canvas API. Ihre Dateien verlassen niemals Ihr Gerät, was 100% Datenschutz gewährleistet.' },
          { question: 'Welche Ausgabeformate werden unterstützt?', answer: 'Sie können Ihr skaliertes Bild als JPEG, PNG oder WebP exportieren. Für JPEG und WebP können Sie auch die Ausgabequalität anpassen.' },
          { question: 'Welche Größen haben die Social-Media-Vorlagen?', answer: 'SlimPDF enthält Vorlagen für Instagram-Beitrag (1080x1080), Instagram-Story (1080x1920), Twitter-Beitrag (1200x675), Twitter-Header (1500x500), Facebook-Beitrag (1200x630), Facebook-Cover (820x312), LinkedIn-Beitrag (1200x627) und LinkedIn-Banner (1584x396).' },
        ],
      },
      'convert-image': {
        heading: 'Alles, was Sie über Bildformat-Konvertierung wissen müssen',
        sections: [
          {
            heading: 'Bildformate verstehen',
            text: 'Verschiedene Bildformate dienen verschiedenen Zwecken. JPEG verwendet verlustbehaftete Komprimierung und ist ideal für Fotografien und komplexe Bilder, bei denen ein kleiner Qualitätsverlust akzeptabel ist. PNG verwendet verlustfreie Komprimierung und unterstützt Transparenz, was es perfekt für Logos, Icons und Grafiken macht. WebP ist ein modernes Format, das sowohl verlustbehaftete als auch verlustfreie Komprimierung mit kleineren Dateigrößen als JPEG oder PNG bietet. BMP ist ein unkomprimiertes Format, das hauptsächlich in Legacy-Anwendungen verwendet wird.',
          },
          {
            heading: 'Wann zwischen Formaten konvertieren',
            text: 'Formatkonvertierung ist in vielen Situationen erforderlich. Sie müssen möglicherweise ein PNG in JPEG konvertieren, um die Dateigröße für eine Website zu reduzieren. WebP wird nicht von allen Anwendungen unterstützt, daher gewährleistet die Konvertierung in JPEG oder PNG breitere Kompatibilität. Die Konvertierung von JPEG zu PNG ist nützlich, wenn Sie ein Bild zu einem Design hinzufügen müssen, das Transparenzunterstützung erfordert. BMP-Dateien aus älteren Systemen müssen oft in ein modernes Format für Web- oder E-Mail-Nutzung konvertiert werden.',
          },
          {
            heading: 'Qualitätskontrolle für verlustbehaftete Formate',
            text: 'Bei der Konvertierung in JPEG oder WebP (verlustbehaftete Formate) bietet SlimPDF einen Qualitätsregler, mit dem Sie das Verhältnis zwischen Dateigröße und visueller Qualität steuern können. Höhere Qualitätseinstellungen erzeugen größere Dateien mit mehr Details, während niedrigere Einstellungen kleinere Dateien mit einigen sichtbaren Artefakten erstellen. Für die meisten Konvertierungen liefert eine Qualität von 80-90% hervorragende Ergebnisse. PNG- und BMP-Konvertierungen sind verlustfrei — es wird kein Qualitätsregler benötigt, da keine Daten verworfen werden.',
          },
          {
            heading: 'Stapelkonvertierung',
            text: 'SlimPDF unterstützt Stapelkonvertierung, mit der Sie mehrere Bilder in einem Vorgang in das gleiche Zielformat konvertieren können. Dies ist besonders nützlich, wenn Sie eine Sammlung von Bildern von einem Format in ein anderes migrieren, wie das Konvertieren eines ganzen Ordners von PNGs in JPEG für die Web-Optimierung oder das Konvertieren von WebP-Bildern in PNG für die Kompatibilität mit älterer Software.',
          },
          {
            heading: 'Datenschutz und clientseitige Verarbeitung',
            text: 'Die gesamte Formatkonvertierung findet lokal in Ihrem Browser über die Canvas API statt. Ihre Bilder werden niemals auf einen Server hochgeladen. Dieser datenschutzorientierte Ansatz bedeutet, dass Sie sensible Fotos, urheberrechtlich geschützte Grafiken oder vertrauliche Dokumente sicher konvertieren können, ohne Risiko einer Datenexposition. Das Tool funktioniert offline, sobald es geladen ist, und unterstützt beliebig viele Bilder ohne serverbedingte Einschränkungen.',
          },
        ],
        faq: [
          { question: 'Welche Bildformate kann ich konvertieren?', answer: 'SlimPDF unterstützt die Konvertierung zwischen JPEG, PNG, WebP und BMP. Wählen Sie einfach Ihr Zielformat und das Tool erledigt den Rest. Die gesamte Verarbeitung findet in Ihrem Browser statt.' },
          { question: 'Verringert die Konvertierung die Bildqualität?', answer: 'Bei verlustbehafteten Formaten wie JPEG und WebP können Sie die Qualität mit einem Regler steuern. PNG und BMP sind verlustfrei, sodass bei der Konvertierung keine Qualität verloren geht. Wählen Sie das Format und Qualitätsniveau, das am besten zu Ihren Bedürfnissen passt.' },
          { question: 'Werden meine Bilder auf einen Server hochgeladen?', answer: 'Nein. Die gesamte Bildkonvertierung wird vollständig in Ihrem Browser mit der Canvas API durchgeführt. Ihre Dateien verlassen niemals Ihr Gerät, was vollständigen Datenschutz und Sicherheit gewährleistet.' },
          { question: 'Kann ich mehrere Bilder gleichzeitig konvertieren?', answer: 'Ja. Fügen Sie so viele Bilder hinzu, wie Sie möchten, und konvertieren Sie alle auf einmal in Ihr gewähltes Format. Laden Sie einzeln oder alle auf einmal herunter.' },
          { question: 'Welches Format sollte ich wählen?', answer: 'Verwenden Sie JPEG für Fotografien und komplexe Bilder (beste Dateigröße). Verwenden Sie PNG für Grafiken, Logos und Bilder, die Transparenz benötigen. Verwenden Sie WebP für moderne Web-Optimierung (kleinste Dateien). Verwenden Sie BMP nur für Kompatibilität mit Legacy-Anwendungen.' },
        ],
      },
      'split-pdf': {
        heading: 'Alles, was Sie über das Teilen von PDFs wissen müssen',
        sections: [
          {
            heading: 'So funktioniert das PDF-Teilen',
            text: 'Der PDF-Splitter von SlimPDF ermöglicht es Ihnen, bestimmte Seiten oder Seitenbereiche aus einem PDF-Dokument zu extrahieren. Das Tool liest Ihr Original-PDF, erstellt ein neues Dokument mit nur den von Ihnen ausgewählten Seiten und erzeugt ein sauberes, korrekt formatiertes PDF. Sie können einzelne Seiten (z.B. 1, 3, 5), Bereiche (z.B. 1-5) oder Kombinationen aus beidem (z.B. 1-3, 7, 10-12) angeben. Das Originaldokument wird niemals verändert — Sie erhalten immer eine neue Datei mit nur den benötigten Seiten.',
          },
          {
            heading: 'Häufige Anwendungsfälle für das PDF-Teilen',
            text: 'Das Teilen von PDFs ist in vielen beruflichen und privaten Situationen nützlich. Sie müssen möglicherweise ein bestimmtes Kapitel aus einem Lehrbuch extrahieren, einzelne Seiten eines Vertrags zur Prüfung herauslösen, ein mehrseitiges gescanntes Dokument in einzelne Abschnitte aufteilen oder eine einzelne Quittung aus einer zusammengefassten Abrechnung extrahieren. Anstatt zu drucken und erneut zu scannen, können Sie mit SlimPDF PDFs in Sekunden direkt im Browser teilen.',
          },
          {
            heading: 'Datenschutz und clientseitige Verarbeitung',
            text: 'Wenn Sie ein PDF mit SlimPDF teilen, verlässt Ihr Dokument niemals Ihr Gerät. Der gesamte Prozess läuft lokal in Ihrem Browser mit der pdf-lib JavaScript-Bibliothek. Dies ist besonders wichtig für sensible Dokumente wie Rechtsverträge, Krankenakten, Finanzberichte oder persönliche Ausweisdokumente. Es werden keine Daten an irgendeinen Server übertragen, und das Tool funktioniert offline, sobald die Seite geladen ist.',
          },
          {
            heading: 'Die Seitenbereich-Syntax verstehen',
            text: 'SlimPDF verwendet eine flexible Seitenbereich-Syntax. Geben Sie einzelne Seitenzahlen getrennt durch Kommas ein (1, 3, 5), um bestimmte Seiten zu extrahieren. Verwenden Sie Bindestriche für Bereiche (1-5 extrahiert die Seiten 1 bis 5). Kombinieren Sie beide Ansätze frei (1-3, 7, 10-12). Die Seiten werden ab 1 nummeriert. Das Tool überprüft Ihre Eingabe und warnt Sie, wenn Seitenzahlen die Gesamtseitenzahl des Dokuments überschreiten.',
          },
          {
            heading: 'Tipps für beste Ergebnisse',
            text: 'Notieren Sie sich vor dem Teilen die vom Tool angezeigte Gesamtseitenzahl, damit Sie die richtigen Seitennummern referenzieren können. Wenn Sie ein großes Dokument in mehrere kleinere Dateien aufteilen müssen, führen Sie das Tool mehrmals mit verschiedenen Seitenbereichen aus. Entfernen Sie bei passwortgeschützten PDFs zuerst den Schutz. Das geteilte PDF behält die originalen Seitenabmessungen, Inhalte und Formatierung bei — es wird nichts verändert, außer welche Seiten enthalten sind.',
          },
        ],
        faq: [
          { question: 'Wie teile ich ein PDF in einzelne Seiten auf?', answer: 'Laden Sie Ihr PDF auf SlimPDF hoch und geben Sie die Seitenzahlen oder Bereiche ein, die Sie extrahieren möchten (z.B. „1-3, 5, 8-10"). Klicken Sie auf Teilen und laden Sie das resultierende PDF mit nur Ihren ausgewählten Seiten herunter. Alles geschieht in Ihrem Browser.' },
          { question: 'Kann ich eine einzelne Seite aus einem PDF extrahieren?', answer: 'Ja. Geben Sie einfach die gewünschte Seitenzahl ein (z.B. „3") und das Tool erstellt ein neues PDF mit nur dieser Seite. Die Originaldatei wird nicht verändert.' },
          { question: 'Werden meine Dateien beim Teilen auf einen Server hochgeladen?', answer: 'Nein. SlimPDF teilt PDFs vollständig in Ihrem Browser mit clientseitigem JavaScript. Ihre Dateien verlassen niemals Ihr Gerät, was vollständigen Datenschutz und Sicherheit gewährleistet.' },
          { question: 'Gibt es ein Limit für die Anzahl der Seiten, die ich extrahieren kann?', answer: 'Es gibt kein festes Limit. Sie können jede beliebige Seitenkombination aus Ihrem Dokument extrahieren. Die einzige Einschränkung ist der verfügbare Arbeitsspeicher Ihres Geräts bei sehr großen PDFs.' },
          { question: 'Beeinflusst das Teilen die Qualität des PDFs?', answer: 'Nein. Die Seiten werden exakt so kopiert, wie sie im Originaldokument erscheinen. Inhalt, Formatierung, Schriftarten und Auflösung bleiben im geteilten PDF unverändert.' },
        ],
      },
      'rotate-pdf': {
        heading: 'Alles, was Sie über das Drehen von PDFs wissen müssen',
        sections: [
          {
            heading: 'So funktioniert die PDF-Drehung',
            text: 'Der PDF-Rotator von SlimPDF ändert die Seitenrotationseigenschaft jeder Seite in Ihrem PDF-Dokument. Sie können alle Seiten auf einmal oder gezielt einzelne Seiten drehen. Das Tool bietet drei Drehoptionen: 90 Grad im Uhrzeigersinn, 90 Grad gegen den Uhrzeigersinn und 180 Grad. Die Drehung wird auf die Anzeigeausrichtung der Seite angewendet, ohne den zugrundeliegenden Inhalt zu verändern, was eine perfekte Wiedergabetreue sicherstellt.',
          },
          {
            heading: 'Wann Sie PDFs drehen müssen',
            text: 'Gescannte Dokumente landen häufig in der falschen Ausrichtung — auf dem Kopf, seitwärts oder mit gemischten Ausrichtungen innerhalb derselben Datei. Dies passiert häufig bei Flachbettscannern, Handy-Kamera-Scans oder Dokumenten, die im Querformat gescannt wurden. Das Drehen dieser Seiten macht das Dokument lesbar und professionell aussehend, ohne die Originale erneut scannen zu müssen.',
          },
          {
            heading: 'Datenschutz an erster Stelle',
            text: 'Wie alle SlimPDF-Tools verarbeitet der PDF-Rotator Ihre Dateien vollständig in Ihrem Browser. Ihre Dokumente werden niemals auf irgendeinen Server hochgeladen. Dies ist entscheidend bei der Arbeit mit sensiblen Materialien wie Rechtsdokumenten, Finanzunterlagen oder Ausweisdokumenten. Die Drehoperation verwendet die pdf-lib-Bibliothek und läuft lokal im Speicher Ihres Geräts, ohne Netzwerkanfragen.',
          },
          {
            heading: 'Einzelne Seiten vs. alle Seiten drehen',
            text: 'SlimPDF bietet Ihnen die Flexibilität, alle Seiten im Dokument auf einmal zu drehen oder einzelne Seiten unabhängig voneinander zu rotieren. Dies ist besonders nützlich bei Dokumenten mit gemischter Ausrichtung — beispielsweise ein Bericht, bei dem die meisten Seiten im Hochformat sind, aber einige Diagramme oder Tabellen im Querformat. Sie können gezielt nur die Seiten drehen, die eine Korrektur benötigen.',
          },
          {
            heading: 'Tipps für beste Ergebnisse',
            text: 'Überprüfen Sie Ihr PDF vor dem Drehen, um festzustellen, welche Seiten angepasst werden müssen und in welche Richtung. Wenn eine Seite auf dem Kopf steht, verwenden Sie die 180-Grad-Drehung. Wenn sie seitwärts ist, verwenden Sie 90 Grad im oder gegen den Uhrzeigersinn, je nach Richtung. Für Dokumente mit durchgehend gleichen Ausrichtungsproblemen (z.B. alle Seiten seitwärts gescannt) spart die Option „Alle Seiten drehen" viel Zeit.',
          },
        ],
        faq: [
          { question: 'Wie drehe ich eine PDF-Seite?', answer: 'Laden Sie Ihr PDF auf SlimPDF hoch, wählen Sie die Drehrichtung (90° im Uhrzeigersinn, 90° gegen den Uhrzeigersinn oder 180°) und klicken Sie auf die Drehen-Schaltfläche. Sie können alle Seiten auf einmal oder einzelne Seiten drehen. Laden Sie das korrigierte PDF herunter, wenn Sie fertig sind.' },
          { question: 'Kann ich nur bestimmte Seiten in einem PDF drehen?', answer: 'Ja. Nach dem Hochladen Ihres PDFs können Sie einzelne Seiten in verschiedene Richtungen drehen. Dies ist nützlich bei Dokumenten mit gemischter Ausrichtung, bei denen nur einige Seiten eine Korrektur benötigen.' },
          { question: 'Sind meine Dateien beim Drehen sicher?', answer: 'Absolut. SlimPDF dreht PDFs vollständig in Ihrem Browser mit clientseitigem JavaScript. Ihre Dateien verlassen niemals Ihr Gerät, und es werden keine Daten an irgendeinen Server gesendet.' },
          { question: 'Beeinflusst das Drehen die Inhaltsqualität?', answer: 'Nein. Die Drehung ändert nur die Anzeigeausrichtung der Seite. Alle Texte, Bilder, Schriftarten und Formatierungen bleiben exakt so wie im Originaldokument.' },
          { question: 'Kann ich ein seitwärts gescanntes PDF drehen?', answer: 'Ja. Verwenden Sie die 90°-Drehung im oder gegen den Uhrzeigersinn, um seitwärts gescannte Seiten zu korrigieren. Wenn das gesamte Dokument seitwärts ist, verwenden Sie „Alle Seiten drehen" für eine Ein-Klick-Lösung.' },
        ],
      },
      'delete-pages': {
        heading: 'Alles, was Sie über das Löschen von PDF-Seiten wissen müssen',
        sections: [
          {
            heading: 'So funktioniert das Löschen von Seiten',
            text: 'Das Seitenlöschungs-Tool von SlimPDF erstellt ein neues PDF-Dokument, das alle Seiten Ihrer Originaldatei enthält, mit Ausnahme der von Ihnen zur Entfernung markierten Seiten. Das Tool kopiert jede Seite, die Sie behalten möchten, in ein neues Dokument und bewahrt dabei alle Inhalte, Formatierungen und Seitenabmessungen. Die Originaldatei wird niemals verändert — Sie laden ein neues PDF ohne die unerwünschten Seiten herunter.',
          },
          {
            heading: 'Häufige Gründe zum Löschen von PDF-Seiten',
            text: 'Es gibt viele Situationen, in denen Sie Seiten aus einem PDF entfernen müssen. Sie möchten vielleicht eine versehentlich gescannte leere Seite entfernen, ein Deckblatt vor dem Teilen eines Berichts löschen, Seiten mit veralteten Informationen aus einem Handbuch entfernen oder ein Dokument auf die relevanten Abschnitte kürzen, bevor Sie es per E-Mail versenden. Das Löschen von Seiten hilft Ihnen, sauberere und fokussiertere Dokumente zu erstellen.',
          },
          {
            heading: 'Datenschutz und Sicherheit',
            text: 'Das Löschen von Seiten aus sensiblen Dokumenten erfordert Vertrauen in das verwendete Tool. Bei SlimPDF verlassen Ihre Dokumente niemals Ihren Browser. Der gesamte Löschprozess läuft lokal mit der pdf-lib JavaScript-Bibliothek. Ob Sie Seiten aus Rechtsverträgen, Krankenakten oder Finanzdokumenten entfernen — Ihre Dateien bleiben vollständig privat und sicher auf Ihrem Gerät.',
          },
          {
            heading: 'Flexible Seitenauswahl',
            text: 'Sie können die zu löschenden Seiten mit einer flexiblen Syntax angeben: einzelne Seitenzahlen getrennt durch Kommas (z.B. 1, 4, 7), Bereiche mit Bindestrichen (z.B. 3-6) oder Kombinationen aus beidem (z.B. 1, 3-5, 8). Das Tool zeigt die Gesamtseitenzahl an, damit Sie leicht erkennen können, welche Seiten zu entfernen sind. Nach der Löschung zeigt es, wie viele Seiten im resultierenden Dokument verbleiben.',
          },
          {
            heading: 'Tipps für beste Ergebnisse',
            text: 'Überprüfen Sie Ihr PDF sorgfältig, bevor Sie Seiten löschen, um sicherzustellen, dass Sie die richtigen Seiten entfernen — die Löschung erstellt eine neue Datei, aber es ist einfacher, es beim ersten Mal richtig zu machen. Wenn Sie viele nicht zusammenhängende Seiten entfernen müssen, verwenden Sie die kommagetrennte Syntax. Zum Entfernen eines Seitenblocks ist die Bereichssyntax (z.B. 5-15) am bequemsten. Beachten Sie, dass sich die Seitenzahlen auf das aktuelle Dokument beziehen.',
          },
        ],
        faq: [
          { question: 'Wie lösche ich Seiten aus einem PDF?', answer: 'Laden Sie Ihr PDF auf SlimPDF hoch, geben Sie die Seitenzahlen ein, die Sie entfernen möchten (z.B. „2, 5-7"), und klicken Sie auf Seiten löschen. Ein neues PDF ohne diese Seiten wird sofort in Ihrem Browser erstellt und steht zum Download bereit.' },
          { question: 'Kann ich mehrere Seiten auf einmal löschen?', answer: 'Ja. Sie können einzelne Seiten (1, 3, 5), Bereiche (3-7) oder Kombinationen (1, 3-5, 8) angeben. Alle angegebenen Seiten werden in einem einzigen Vorgang entfernt.' },
          { question: 'Wird das Original-PDF verändert?', answer: 'Nein. SlimPDF erstellt ein neues PDF mit den entfernten Seiten. Ihre Originaldatei bleibt unverändert auf Ihrem Gerät.' },
          { question: 'Sind meine Dokumente beim Seitenlöschen sicher?', answer: 'Ja. Die gesamte Verarbeitung findet lokal in Ihrem Browser statt. Ihr PDF verlässt niemals Ihr Gerät und es werden keine Daten an irgendeinen Server gesendet, was vollständigen Datenschutz gewährleistet.' },
          { question: 'Kann ich eine Seitenlöschung rückgängig machen?', answer: 'Da die Originaldatei nicht verändert wird, können Sie jederzeit zur Originaldatei zurückkehren und sie mit einer anderen Seitenauswahl erneut verarbeiten. Wir empfehlen, Ihre Originaldatei aufzubewahren, bis Sie mit dem Ergebnis zufrieden sind.' },
        ],
      },
      'organize-pdf': {
        heading: 'Alles, was Sie über das Organisieren von PDF-Seiten wissen müssen',
        sections: [
          {
            heading: 'So funktioniert die PDF-Seitenorganisation',
            text: 'Der PDF-Organizer von SlimPDF ermöglicht es Ihnen, die Seitenreihenfolge Ihres PDF-Dokuments über eine visuelle Drag-and-Drop-Oberfläche neu zu ordnen. Jede Seite wird als Miniaturansicht angezeigt, und Sie können Seiten an neue Positionen ziehen, um Ihre gewünschte Reihenfolge zu erstellen. Sobald Sie mit der Anordnung zufrieden sind, erstellt das Tool ein neues PDF mit den Seiten in der aktualisierten Reihenfolge. Der Inhalt jeder Seite bleibt völlig unverändert.',
          },
          {
            heading: 'Wann PDF-Seiten neu ordnen',
            text: 'Die Neuordnung von PDF-Seiten ist in vielen Arbeitsabläufen unverzichtbar. Sie müssen möglicherweise Folien in einer Präsentations-PDF umordnen, gescannte Dokumente neu sortieren, die in der falschen Reihenfolge eingezogen wurden, einen Anhang an eine andere Position in einem Bericht verschieben oder ein Portfolio neu organisieren, um Ihre besten Arbeiten zuerst zu zeigen. Anstatt das gesamte Dokument neu zu erstellen, können Sie mit SlimPDF einfach Seiten in die richtige Reihenfolge ziehen.',
          },
          {
            heading: 'Visuelle Drag-and-Drop-Oberfläche',
            text: 'SlimPDF zeigt jede Seite als nummerierte Miniaturansicht an, was das Identifizieren und Umsortieren von Seiten visuell erleichtert. Klicken und ziehen Sie einfach eine Seitenminiatur, um sie an eine neue Position zu verschieben. Die Seitennummern werden in Echtzeit aktualisiert, während Sie umsortieren, sodass Sie immer genau wissen, wie die endgültige Reihenfolge aussehen wird. Dieser visuelle Ansatz ist wesentlich intuitiver als das manuelle Angeben von Seitenzahlen.',
          },
          {
            heading: 'Datenschutz und lokale Verarbeitung',
            text: 'Ihr PDF wird vollständig in Ihrem Browser verarbeitet, wenn Sie Seiten mit SlimPDF neu organisieren. Das Dokument verlässt niemals Ihr Gerät, was für vertrauliche Geschäftsdokumente, Rechtsdateien oder persönliche Unterlagen entscheidend ist. Die pdf-lib-Bibliothek übernimmt die gesamte Seitenmanipulation lokal, ohne Serverkommunikation. Das Tool funktioniert offline, sobald die Seite geladen ist.',
          },
          {
            heading: 'Tipps für effizientes Umsortieren',
            text: 'Planen Sie bei großen Dokumenten die gewünschte Seitenreihenfolge, bevor Sie beginnen. Wenn Sie erhebliche Änderungen an einem Dokument mit vielen Seiten vornehmen müssen, arbeiten Sie systematisch von Anfang bis Ende. Beachten Sie, dass das Tool Seitenminiaturen anzeigt, sodass Sie den Inhalt jeder Seite visuell bestätigen können. Überprüfen Sie nach dem Anwenden der neuen Reihenfolge das heruntergeladene PDF, um die Anordnung zu verifizieren, bevor Sie es teilen oder drucken.',
          },
        ],
        faq: [
          { question: 'Wie ordne ich Seiten in einem PDF neu?', answer: 'Laden Sie Ihr PDF auf SlimPDF hoch, und die Seitenminiaturen erscheinen in der aktuellen Reihenfolge. Ziehen und legen Sie Seiten ab, um sie umzusortieren, und klicken Sie dann auf „Neue Reihenfolge anwenden", um ein PDF mit der aktualisierten Reihenfolge zu erstellen.' },
          { question: 'Kann ich eine Seite vom Ende an den Anfang verschieben?', answer: 'Ja. Ziehen Sie einfach die Seitenminiatur von ihrer aktuellen Position und legen Sie sie am Anfang der Seitenliste ab. Sie können jede Seite an jede beliebige Position im Dokument verschieben.' },
          { question: 'Werden meine Dateien auf einen Server hochgeladen?', answer: 'Nein. SlimPDF organisiert PDFs vollständig in Ihrem Browser. Ihre Dateien verlassen niemals Ihr Gerät, was vollständigen Datenschutz und Sicherheit für alle Ihre Dokumente gewährleistet.' },
          { question: 'Gibt es ein Limit für die Seitenzahl, die ich organisieren kann?', answer: 'Es gibt kein festes Limit. Sie können PDFs jeder Größe organisieren. Bei sehr großen Dokumenten hängt die Leistung vom verfügbaren Arbeitsspeicher Ihres Geräts ab.' },
          { question: 'Verändert das Umsortieren den Seiteninhalt?', answer: 'Nein. Inhalt, Formatierung und Abmessungen jeder Seite bleiben exakt gleich. Es ändert sich nur die Reihenfolge der Seiten innerhalb des Dokuments.' },
        ],
      },
      'watermark-pdf': {
        heading: 'Alles, was Sie über PDF-Wasserzeichen wissen müssen',
        sections: [
          {
            heading: 'So funktioniert das PDF-Wasserzeichen',
            text: 'Das Wasserzeichen-Tool von SlimPDF legt benutzerdefinierten Text über jede Seite Ihres PDF-Dokuments. Sie können den Wasserzeichentext, die Schriftgröße, Deckkraft, Farbe und Position konfigurieren. Das Tool verwendet die pdf-lib-Bibliothek, um den Text direkt auf jede Seite des PDFs zu zeichnen. Das Wasserzeichen wird ein dauerhafter Bestandteil des Dokuments, sichtbar beim Anzeigen oder Drucken der Datei. Dieser Prozess läuft vollständig in Ihrem Browser.',
          },
          {
            heading: 'Warum Ihre PDFs mit Wasserzeichen versehen',
            text: 'Wasserzeichen erfüllen mehrere wichtige Zwecke. Sie können Dokumente als „VERTRAULICH", „ENTWURF" oder „MUSTER" kennzeichnen, um ihren Status zu kommunizieren. Unternehmen verwenden Wasserzeichen für das Branding, indem sie Firmennamen auf Dokumente setzen. Wasserzeichen helfen auch, das unbefugte Kopieren und Verbreiten proprietärer Inhalte zu verhindern. Lehrer und Verlage nutzen sie, um Vorschaukopien von Lehrmaterialien zu markieren.',
          },
          {
            heading: 'Anpassungsmöglichkeiten',
            text: 'SlimPDF bietet umfangreiche Anpassungen für Ihre Wasserzeichen. Wählen Sie einen beliebigen Text, von einem einzelnen Wort bis zu einem kurzen Satz. Passen Sie die Schriftgröße an, um das Wasserzeichen dezent oder auffällig zu gestalten. Steuern Sie die Deckkraft von nahezu unsichtbar bis vollständig deckend. Wählen Sie aus mehreren Positionsoptionen: Mitte, diagonal oder in jeder Ecke der Seite. Wählen Sie eine benutzerdefinierte Farbe passend zu Ihrem Branding oder Ihrer Vorliebe.',
          },
          {
            heading: 'Datenschutz und Offline-Verarbeitung',
            text: 'Das Hinzufügen von Wasserzeichen zu sensiblen Dokumenten erfordert Vertrauen in das Tool. Bei SlimPDF verlassen Ihre PDFs niemals Ihr Gerät. Der Wasserzeichenprozess läuft vollständig in Ihrem Browser mit clientseitigem JavaScript. Das bedeutet, dass Sie vertrauliche Verträge, Finanzberichte oder proprietäre Materialien sicher mit Wasserzeichen versehen können, ohne jegliches Risiko einer Datenexposition. Das Tool funktioniert offline, sobald es geladen ist.',
          },
          {
            heading: 'Tipps für wirkungsvolle Wasserzeichen',
            text: 'Für Entwurfs- oder Status-Wasserzeichen verwenden Sie die diagonale Positionierung mit großer Schriftgröße und niedriger Deckkraft (20-30%), damit das Wasserzeichen sichtbar ist, ohne den Inhalt zu verdecken. Für Branding funktioniert ein kleines Wasserzeichen in einer Ecke mit mittlerer Deckkraft gut. Verwenden Sie kontrastreiche Farben — helle Wasserzeichen auf dunklen Seiten und umgekehrt. Testen Sie verschiedene Deckkraftstufen, um die richtige Balance zwischen Sichtbarkeit und Lesbarkeit des darunterliegenden Inhalts zu finden.',
          },
        ],
        faq: [
          { question: 'Wie füge ich ein Wasserzeichen zu einem PDF hinzu?', answer: 'Laden Sie Ihr PDF hoch, geben Sie Ihren Wasserzeichentext ein, wählen Sie Schriftgröße, Deckkraft, Position und Farbe und klicken Sie auf Anwenden. Das Wasserzeichen wird auf jede Seite Ihres Dokuments angewendet und steht zum Download bereit.' },
          { question: 'Kann ich das Aussehen des Wasserzeichens anpassen?', answer: 'Ja. Sie können Text, Schriftgröße, Deckkraft (Transparenz), Position (Mitte, diagonal, Ecken) und Farbe anpassen. Dies gibt Ihnen die volle Kontrolle über das Erscheinungsbild des Wasserzeichens auf Ihrem Dokument.' },
          { question: 'Ist das Wasserzeichen dauerhaft?', answer: 'Ja. Der Wasserzeichentext wird direkt auf die PDF-Seiten gezeichnet und wird ein dauerhafter Bestandteil des Dokuments. Er erscheint beim Anzeigen, Drucken oder Teilen der Datei.' },
          { question: 'Sind meine Dateien beim Hinzufügen von Wasserzeichen sicher?', answer: 'Absolut. Das gesamte Wasserzeichen-Verfahren findet lokal in Ihrem Browser statt. Ihr PDF verlässt niemals Ihr Gerät und es werden keine Daten an irgendeinen Server gesendet.' },
          { question: 'Kann ich ein PDF mit einem Firmenlogo als Wasserzeichen versehen?', answer: 'Das aktuelle Tool unterstützt Text-Wasserzeichen. Für Logo- oder Bild-Wasserzeichen können Sie Ihren Firmennamen als Text eingeben. Text-Wasserzeichen sind leichtgewichtig und werden bei jeder Zoomstufe sauber dargestellt.' },
        ],
      },
      'crop-pdf': {
        heading: 'Alles, was Sie über das Zuschneiden von PDFs wissen müssen',
        sections: [
          {
            heading: 'So funktioniert das PDF-Zuschneiden',
            text: 'Das Zuschneidetool von SlimPDF passt den sichtbaren Bereich jeder PDF-Seite an, indem es die Crop-Box der Seite modifiziert. Sie geben an, wie viel von jeder Kante abgeschnitten werden soll — oben, unten, links und rechts — in Millimetern oder als Prozentsatz der Seitenabmessungen. Das Tool berechnet die Seitengrenzen neu und wendet die neue Crop-Box an, um eine zugeschnittene Version Ihres Dokuments zu erstellen. Der zugrundeliegende Inhalt bleibt erhalten; nur der sichtbare Bereich ändert sich.',
          },
          {
            heading: 'Wann PDF-Seiten zuschneiden',
            text: 'Das Zuschneiden von PDFs ist nützlich, um unerwünschte Weißräume oder Ränder aus Dokumenten zu entfernen. Gescannte Seiten haben oft ungleichmäßige Ränder, die unprofessionell aussehen. Präsentationsfolien, die in PDF konvertiert wurden, können übermäßige Ränder haben. Wissenschaftliche Arbeiten benötigen möglicherweise Randanpassungen für die Bindung. Das Zuschneiden kann auch Kopf- und Fußzeilen oder Wasserzeichen aus dem sichtbaren Bereich einer Seite entfernen, wenn diese sich an den Rändern befinden.',
          },
          {
            heading: 'Maßeinheiten',
            text: 'SlimPDF unterstützt zwei Maßeinheiten für das Zuschneiden: Millimeter und Prozent. Millimeter bieten präzise Kontrolle für druckorientierte Dokumente, bei denen exakte Abmessungen wichtig sind (z.B. 10 mm von jeder Seite abschneiden). Prozent ist nützlich, wenn Sie ein einheitliches proportionales Zuschneiden unabhängig von der Seitengröße wünschen (z.B. 5% von allen Kanten). Wechseln Sie zwischen den Einheiten je nach Ihren spezifischen Anforderungen.',
          },
          {
            heading: 'Datenschutz und lokale Verarbeitung',
            text: 'Wenn Sie ein PDF mit SlimPDF zuschneiden, bleibt Ihr Dokument vollständig auf Ihrem Gerät. Der Zuschneideprozess läuft lokal in Ihrem Browser mit der pdf-lib JavaScript-Bibliothek. Dies ist besonders wichtig für Dokumente mit sensiblen Informationen, die Sie vor dem Teilen zuschneiden müssen — die Datei passiert niemals einen externen Server oder Dienst.',
          },
          {
            heading: 'Tipps für präzises Zuschneiden',
            text: 'Beginnen Sie mit kleinen Werten und erhöhen Sie schrittweise, bis Sie das gewünschte Ergebnis erzielen. Für symmetrisches Zuschneiden (gleicher Betrag auf allen Seiten) geben Sie den gleichen Wert für alle vier Ränder ein. Für Dokumente mit spezifischen Schnittanforderungen (wie Druckbeschnitt) verwenden Sie Millimeter-Messungen für Genauigkeit. Beachten Sie, dass das Zuschneiden den sichtbaren Bereich ändert, aber den zugrundeliegenden Inhalt nicht dauerhaft entfernt — die Daten außerhalb der Crop-Box existieren noch in der Datei.',
          },
        ],
        faq: [
          { question: 'Wie schneide ich ein PDF zu?', answer: 'Laden Sie Ihr PDF hoch, setzen Sie die Zuschneideränder für jede Kante (oben, unten, links, rechts) in Millimetern oder Prozent und klicken Sie auf Zuschneiden. Das Tool schneidet alle Seiten auf die angegebenen Maße zu, und Sie können das zugeschnittene PDF sofort herunterladen.' },
          { question: 'Wird das Zuschneiden auf alle Seiten angewendet?', answer: 'Ja. Die Zuschneideränder werden einheitlich auf alle Seiten im Dokument angewendet. Dies gewährleistet konsistente Seitenabmessungen im gesamten PDF.' },
          { question: 'Kann ich das Zuschneiden rückgängig machen?', answer: 'Da SlimPDF eine neue zugeschnittene Datei erstellt, ohne das Original zu verändern, können Sie jederzeit zur Originaldatei zurückkehren und sie mit anderen Zuschneideeinstellungen erneut verarbeiten.' },
          { question: 'Sind meine Dateien beim Zuschneiden sicher?', answer: 'Ja. Das gesamte Zuschneiden findet lokal in Ihrem Browser mit clientseitigem JavaScript statt. Ihr PDF verlässt niemals Ihr Gerät, was vollständigen Datenschutz gewährleistet.' },
          { question: 'Was ist der Unterschied zwischen mm- und Prozent-Zuschnitt?', answer: 'Millimeter bieten absolute Maße, ideal für präzise Druckanforderungen. Prozent berechnet den Zuschnitt als Anteil der Seitenabmessungen, nützlich für einheitliches Zuschneiden bei verschiedenen Seitengrößen.' },
        ],
      },
      'sign-pdf': {
        heading: 'Alles, was Sie über das Unterschreiben von PDFs wissen müssen',
        sections: [
          {
            heading: 'So funktioniert die PDF-Unterschrift',
            text: 'Das Unterschriftstool von SlimPDF ermöglicht es Ihnen, eine Unterschrift mit Ihrer Maus oder Ihrem Touchscreen zu zeichnen und sie dann auf jeder Seite eines PDF-Dokuments zu platzieren. Die Unterschrift wird als Bild von einer Zeichenfläche erfasst und dann auf der angegebenen Seite an Ihrer gewählten Position und Größe eingebettet. Das Tool verwendet die pdf-lib-Bibliothek, um das Unterschriftsbild direkt in das PDF einzufügen. Das Ergebnis ist ein neues PDF mit Ihrer visuell eingebetteten Unterschrift.',
          },
          {
            heading: 'Wann Sie ein PDF unterschreiben müssen',
            text: 'Viele Situationen erfordern eine Unterschrift auf einem PDF-Dokument: Verträge oder Vereinbarungen unterschreiben, Vorschläge genehmigen, Formulare ausfüllen, Empfangsbestätigungen unterzeichnen oder Briefe und Zertifikate mit einer persönlichen Note versehen. Anstatt das Dokument auszudrucken, handschriftlich zu unterschreiben und wieder einzuscannen, können Sie mit SlimPDF Ihre Unterschrift in Sekunden digital hinzufügen. Das Ergebnis sieht professionell aus und spart Papier.',
          },
          {
            heading: 'Ihre Unterschrift zeichnen',
            text: 'SlimPDF bietet eine Zeichenfläche, auf der Sie Ihre Unterschrift mit einer Maus, einem Trackpad oder Touchscreen erstellen können. Nehmen Sie sich Zeit, um eine saubere Unterschrift zu zeichnen — Sie können die Fläche löschen und so oft wie nötig erneut versuchen. Auf Touch-Geräten wie Tablets und Smartphones erzeugt die Verwendung eines Fingers oder Eingabestifts natürlich aussehende Unterschriften. Die Fläche erfasst Ihre exakten Striche für ein authentisches Erscheinungsbild.',
          },
          {
            heading: 'Datenschutz und Sicherheit',
            text: 'Das Unterschreiben von Dokumenten beinhaltet oft sensible rechtliche oder finanzielle Unterlagen. Bei SlimPDF verlassen Ihr Dokument und Ihre Unterschrift niemals Ihr Gerät. Der gesamte Unterschriftsprozess läuft lokal in Ihrem Browser. Es werden keine Daten an irgendeinen Server übertragen. Dies macht SlimPDF ideal zum Unterschreiben vertraulicher Verträge, Geheimhaltungsvereinbarungen, medizinischer Formulare oder anderer Dokumente, bei denen Datenschutz entscheidend ist.',
          },
          {
            heading: 'Tipps für eine professionelle Unterschrift',
            text: 'Für die besten Ergebnisse zeichnen Sie Ihre Unterschrift langsam und bewusst. Verwenden Sie einen Eingabestift oder Finger auf einem Touchscreen für das natürlichste Ergebnis. Positionieren Sie die Unterschrift angemessen — typischerweise in der Nähe einer Unterschriftslinie oder am unteren Rand der relevanten Seite. Passen Sie die Größe so an, dass die Unterschrift natürlich in den verfügbaren Platz passt. Wenn Ihr erster Versuch nicht richtig aussieht, verwenden Sie die Löschen-Schaltfläche und versuchen Sie es erneut.',
          },
        ],
        faq: [
          { question: 'Wie unterschreibe ich ein PDF online?', answer: 'Laden Sie Ihr PDF hoch, zeichnen Sie Ihre Unterschrift auf der Zeichenfläche, wählen Sie die Seite, auf der Sie sie platzieren möchten, passen Sie Position und Größe an und klicken Sie auf Unterschrift anwenden. Ihr unterschriebenes PDF steht sofort zum Download bereit.' },
          { question: 'Ist dies eine rechtlich bindende digitale Unterschrift?', answer: 'SlimPDF fügt ein visuelles Unterschriftsbild zu Ihrem PDF hinzu. Obwohl dies eine persönliche Markierung darstellt, handelt es sich nicht um eine kryptografische digitale Signatur. Für rechtlich bindende digitale Signaturen kann je nach Rechtsgebiet ein zertifikatsbasiertes Signierungstool erforderlich sein.' },
          { question: 'Sind meine Dokumente beim Unterschreiben sicher?', answer: 'Ja. Alles geschieht lokal in Ihrem Browser. Ihr PDF und Ihre Unterschriftsdaten verlassen niemals Ihr Gerät, und es werden keine Informationen an irgendeinen Server gesendet.' },
          { question: 'Kann ich auf einer bestimmten Seite unterschreiben?', answer: 'Ja. Nach dem Hochladen Ihres PDFs können Sie auswählen, auf welcher Seite Sie Ihre Unterschrift platzieren möchten. Sie können auch die Position und Größe der Unterschrift auf dieser Seite anpassen.' },
          { question: 'Welche Geräte kann ich zum Zeichnen meiner Unterschrift verwenden?', answer: 'Sie können Ihre Unterschrift auf jedem Gerät mit einem Browser zeichnen — Desktop (mit Maus oder Trackpad), Tablet oder Smartphone (mit Finger oder Eingabestift). Touch-Geräte erzeugen oft die natürlichsten Unterschriften.' },
        ],
      },
      'pdf-to-images': {
        heading: 'Alles, was Sie über die Konvertierung von PDF zu Bildern wissen müssen',
        sections: [
          {
            heading: 'So funktioniert die PDF-zu-Bild-Konvertierung',
            text: 'Das PDF-zu-Bilder-Tool von SlimPDF rendert jede Seite Ihres PDF-Dokuments als separate Bilddatei. Das Tool liest das PDF, rendert jede Seite auf ein HTML-Canvas in Ihrer gewählten Skalierung und exportiert dann den Canvas-Inhalt in Ihrem ausgewählten Format (JPEG, PNG oder WebP). Dieser Prozess erzeugt hochwertige Bilder, die das visuelle Erscheinungsbild jeder PDF-Seite originalgetreu wiedergeben, einschließlich Text, Grafiken und eingebetteter Bilder.',
          },
          {
            heading: 'Häufige Anwendungsfälle',
            text: 'Die Konvertierung von PDFs in Bilder ist in vielen Szenarien nützlich. Sie müssen möglicherweise eine PDF-Seite als Bild in eine Präsentation einfügen, eine Dokumentenvorschau in sozialen Medien teilen, Bild-Miniaturansichten für ein Dokumentenverwaltungssystem erstellen oder Seiten als Bilder für Grafikdesign-Projekte extrahieren. Bildformate werden auch universell unterstützt, was sie einfacher zu teilen macht, wenn keine PDF-Anzeige verfügbar ist.',
          },
          {
            heading: 'Ausgabeformat- und Qualitätsoptionen',
            text: 'SlimPDF bietet drei Ausgabeformate zur Auswahl. JPEG erzeugt kleinere Dateien und eignet sich ideal für Seiten mit Fotografien oder komplexen Grafiken. PNG erzeugt größere, aber verlustfreie Dateien, perfekt für Seiten mit Text und Strichzeichnungen, bei denen Schärfe wichtig ist. WebP bietet das Beste aus beiden Welten — kleine Dateien mit hoher Qualität. Der Qualitätsregler steuert die Komprimierungsstufe für JPEG und WebP. Die Skalierungseinstellung ermöglicht höhere Auflösungen für schärfere Ausgabe.',
          },
          {
            heading: 'Datenschutz und browserbasierte Verarbeitung',
            text: 'Die gesamte PDF-zu-Bild-Konvertierung findet lokal in Ihrem Browser statt. Ihr PDF wird niemals auf irgendeinen Server hochgeladen. Dies ist unverzichtbar bei der Konvertierung vertraulicher Dokumente, Finanzberichte oder persönlicher Unterlagen in Bildformat. Das Rendering nutzt die Canvas API des Browsers, und der gesamte Prozess läuft ohne jegliche Netzwerkanfragen. Ihre Dateien bleiben vollständig privat.',
          },
          {
            heading: 'Tipps für hochwertige Ausgabe',
            text: 'Für die schärfsten Bilder verwenden Sie eine höhere Skalierungseinstellung (2x oder 3x). Dies ist besonders wichtig für Seiten mit kleinem Text oder feinen Details. Für Seiten, die hauptsächlich Text enthalten, erzeugt das PNG-Format bei 2x-Skalierung die klarsten Ergebnisse. Für fotografielastige Seiten bietet JPEG bei 80-90% Qualität ein gutes Gleichgewicht zwischen Dateigröße und visueller Qualität. Verwenden Sie den „Alle herunterladen"-Button, um alle Seitenbilder auf einmal zu speichern.',
          },
        ],
        faq: [
          { question: 'Wie konvertiere ich ein PDF in Bilder?', answer: 'Laden Sie Ihr PDF hoch, wählen Sie das Ausgabeformat (JPEG, PNG oder WebP), passen Sie Qualitäts- und Skalierungseinstellungen an und klicken Sie auf Konvertieren. Jede Seite wird als separates Bild gerendert, bereit zum einzelnen oder gesamten Download.' },
          { question: 'Welche Bildformate werden unterstützt?', answer: 'Sie können PDF-Seiten in JPEG-, PNG- oder WebP-Format konvertieren. JPEG und WebP bieten einstellbare Qualitätsoptionen, während PNG verlustfreie Ausgabe liefert.' },
          { question: 'Sind meine Dateien während der Konvertierung sicher?', answer: 'Ja. Die gesamte Konvertierung findet lokal in Ihrem Browser statt. Ihr PDF wird niemals auf einen Server hochgeladen, was vollständigen Datenschutz und Sicherheit gewährleistet.' },
          { question: 'Kann ich die Bildauflösung steuern?', answer: 'Ja. Verwenden Sie die Skalierungseinstellung, um die Ausgabeauflösung zu erhöhen. Eine Skalierung von 2x erzeugt Bilder mit doppelter Standardauflösung, was zu schärferem Text und schärferen Grafiken führt.' },
          { question: 'Kann ich nur bestimmte Seiten konvertieren?', answer: 'Das Tool konvertiert alle Seiten des PDFs in Bilder. Sie können nur die spezifischen Seitenbilder herunterladen, die Sie benötigen, oder zuerst das PDF-Teilen-Tool verwenden, um die gewünschten Seiten vor der Konvertierung zu extrahieren.' },
        ],
      },
      'images-to-pdf': {
        heading: 'Alles, was Sie über die Konvertierung von Bildern zu PDF wissen müssen',
        sections: [
          {
            heading: 'So funktioniert die Bild-zu-PDF-Konvertierung',
            text: 'Das Bilder-zu-PDF-Tool von SlimPDF nimmt ein oder mehrere Bilder (JPEG, PNG oder WebP) und platziert jedes auf einer Seite in einem neuen PDF-Dokument. Sie können die Seitengröße (A4, Letter oder an Bildabmessungen anpassen), die Ausrichtung (Hochformat, Querformat oder automatische Erkennung) und Randeinstellungen wählen. Jedes Bild wird auf seiner Seite zentriert und so skaliert, dass es in den verfügbaren Platz passt. Das Ergebnis ist ein sauberes, gut formatiertes PDF, bereit zum Drucken oder Teilen.',
          },
          {
            heading: 'Häufige Anwendungsfälle',
            text: 'Die Konvertierung von Bildern in PDF ist nützlich für das Erstellen von Fotoalben, das Zusammenstellen gescannter Dokumente in einer einzelnen Datei, das Vorbereiten von Bild-Portfolios für Kunden oder das Zusammenfassen von Quittungen und Belegen in einem organisierten Dokument. PDFs werden universell akzeptiert und behalten eine konsistente Formatierung über alle Geräte und Betriebssysteme bei, was sie ideal zum professionellen Teilen von Bildersammlungen macht.',
          },
          {
            heading: 'Seitengröße und Layout-Optionen',
            text: 'SlimPDF bietet drei Seitengrößen-Optionen: A4 (internationales Standardpapier), Letter (US-Standard) und An Bild anpassen (Seite entspricht exakt den Bildabmessungen). Für die Ausrichtung wählen Sie Hochformat, Querformat oder Automatisch (erkennt die Ausrichtung jedes Bildes und setzt die Seite entsprechend). Die Randeinstellungen reichen von Kein Rand (Bild füllt die Seite) bis Mittel (komfortabler Rahmen um jedes Bild). Diese Optionen ermöglichen Ihnen genau das PDF-Layout, das Sie benötigen.',
          },
          {
            heading: 'Datenschutz und lokale Verarbeitung',
            text: 'Ihre Bilder werden vollständig in Ihrem Browser verarbeitet, wenn Sie mit SlimPDF ein PDF erstellen. Keine Dateien werden auf irgendeinen Server hochgeladen. Dies ist wichtig bei der Konvertierung sensibler Fotos, vertraulicher gescannter Dokumente oder proprietärer Grafiken. Das Tool verwendet die pdf-lib-Bibliothek, um das PDF lokal zu erstellen, und das Ergebnis steht zum Download bereit, ohne jegliche Netzwerkkommunikation.',
          },
          {
            heading: 'Tipps für professionelle Ergebnisse',
            text: 'Für die beste Druckqualität verwenden Sie hochauflösende Bilder. A4- oder Letter-Seitengrößen mit kleinen Rändern funktionieren für die meisten professionellen Dokumente gut. Für Fotoalben verwenden Sie die automatische Ausrichtung, damit jede Seite dem Bild entspricht. Wenn Sie gescannte Dokumente kombinieren, stellen Sie sicher, dass die Bilder vor dem Hinzufügen korrekt gedreht sind. Sie können Bilder per Drag & Drop umsortieren, bevor Sie das PDF erstellen, um die exakte Seitenreihenfolge zu erhalten.',
          },
        ],
        faq: [
          { question: 'Wie konvertiere ich Bilder in ein PDF?', answer: 'Ziehen Sie Ihre Bilder per Drag & Drop auf SlimPDF, wählen Sie Seitengröße, Ausrichtung und Randeinstellungen und klicken Sie auf PDF erstellen. Alle Bilder werden in einem einzelnen PDF-Dokument kombiniert, bereit zum Download.' },
          { question: 'Welche Bildformate kann ich verwenden?', answer: 'SlimPDF akzeptiert JPEG-, PNG- und WebP-Bilder. Sie können verschiedene Formate im selben PDF mischen — jedes Bild wird auf einer eigenen Seite platziert.' },
          { question: 'Kann ich die Bilder vor dem Erstellen des PDFs umsortieren?', answer: 'Ja. Nach dem Hinzufügen Ihrer Bilder können Sie sie in die gewünschte Reihenfolge bringen. Die PDF-Seiten folgen genau dieser Reihenfolge.' },
          { question: 'Werden meine Bilder auf einen Server hochgeladen?', answer: 'Nein. Die gesamte Verarbeitung findet lokal in Ihrem Browser statt. Ihre Bilder verlassen niemals Ihr Gerät, was vollständigen Datenschutz und Sicherheit gewährleistet.' },
          { question: 'Gibt es ein Limit für die Anzahl der Bilder?', answer: 'Es gibt kein festes Limit. Sie können so viele Bilder hinzufügen, wie Sie benötigen. Bei sehr großen Stapeln hängt die Leistung vom verfügbaren Arbeitsspeicher Ihres Geräts ab.' },
        ],
      },
      'protect-pdf': {
        heading: 'Alles, was Sie über PDF-Passwortschutz wissen müssen',
        sections: [
          {
            heading: 'So funktioniert der PDF-Schutz',
            text: 'Das Schutztool von SlimPDF fügt Ihrem PDF-Dokument eine Passwortverschlüsselung hinzu. Wenn Sie ein Passwort festlegen, verschlüsselt das Tool das PDF, sodass jeder, der es öffnen möchte, zuerst das korrekte Passwort eingeben muss. Der Verschlüsselungsprozess nutzt die pdf-lib-Bibliothek und läuft vollständig in Ihrem Browser. Das resultierende geschützte PDF ist eine neue Datei — Ihr Originaldokument bleibt unverändert und unverschlüsselt.',
          },
          {
            heading: 'Wann Sie ein PDF mit Passwort schützen sollten',
            text: 'Passwortschutz ist unverzichtbar beim Teilen sensibler Dokumente per E-Mail, Cloud-Speicher oder Messaging-Plattformen. Vertrauliche Geschäftsberichte, Finanzauszüge, Rechtsverträge, persönliche Ausweisdokumente, Krankenakten und Steuerformulare profitieren alle vom Passwortschutz. Das Hinzufügen eines Passworts stellt sicher, dass nur vorgesehene Empfänger, die das Passwort kennen, auf den Dokumentinhalt zugreifen können.',
          },
          {
            heading: 'Ein starkes Passwort wählen',
            text: 'SlimPDF enthält eine Passwortstärke-Anzeige, die Ihnen hilft, ein sicheres Passwort zu wählen. Ein starkes Passwort sollte mindestens 8 Zeichen lang sein und eine Mischung aus Groß- und Kleinbuchstaben, Zahlen und Sonderzeichen enthalten. Vermeiden Sie gängige Wörter, persönliche Informationen oder einfache Muster. Die Stärkeanzeige zeigt, ob Ihr Passwort schwach, mittel oder stark ist, und hilft Ihnen bei einer fundierten Entscheidung.',
          },
          {
            heading: 'Datenschutz und Sicherheit',
            text: 'Der Schutz eines PDFs beinhaltet typischerweise sensible Inhalte, was den Datenschutz während des Schutzvorgangs besonders wichtig macht. Bei SlimPDF verlässt Ihr Dokument niemals Ihren Browser. Die Verschlüsselung wird lokal mit clientseitigem JavaScript durchgeführt, und es werden keine Daten an irgendeinen Server übertragen. Das bedeutet, dass Ihr ungeschütztes Dokument während des Schutzvorgangs niemals der Infrastruktur Dritter ausgesetzt ist.',
          },
          {
            heading: 'Tipps zum Umgang mit geschützten PDFs',
            text: 'Merken oder speichern Sie das von Ihnen festgelegte Passwort immer sicher — es gibt keinen Wiederherstellungsmechanismus, wenn Sie es vergessen. Teilen Sie das Passwort über einen separaten Kommunikationskanal als das PDF selbst (z.B. senden Sie das PDF per E-Mail und das Passwort per SMS). Für häufig aufgerufene Dokumente erwägen Sie die Verwendung eines Passwort-Managers. Wenn Sie den Schutz später entfernen müssen, benötigen Sie das ursprüngliche Passwort, um die Datei zu öffnen.',
          },
        ],
        faq: [
          { question: 'Wie füge ich einem PDF ein Passwort hinzu?', answer: 'Laden Sie Ihr PDF hoch, geben Sie Ihr gewünschtes Passwort ein, bestätigen Sie es und klicken Sie auf Schützen. SlimPDF erstellt ein neues verschlüsseltes PDF, das das Passwort zum Öffnen benötigt. Laden Sie die geschützte Datei herunter, wenn Sie bereit sind.' },
          { question: 'Welche Art der Verschlüsselung wird verwendet?', answer: 'SlimPDF verwendet die PDF-Standardverschlüsselung über die pdf-lib-Bibliothek. Das Passwort ist zum Öffnen und Anzeigen des Dokuments erforderlich und schützt seinen Inhalt vor unbefugtem Zugriff.' },
          { question: 'Sind meine Dateien während des Schutzvorgangs sicher?', answer: 'Ja. Der gesamte Verschlüsselungsprozess findet lokal in Ihrem Browser statt. Ihr ungeschütztes PDF wird niemals auf einen Server hochgeladen, wodurch sichergestellt wird, dass Ihr sensibles Dokument privat bleibt.' },
          { question: 'Kann ich den Passwortschutz später entfernen?', answer: 'Um den Passwortschutz zu entfernen, müssen Sie das PDF mit dem korrekten Passwort in einem PDF-Reader öffnen, der das Entfernen von Sicherheitseinstellungen unterstützt. Das Schutztool von SlimPDF ist zum Hinzufügen von Schutz konzipiert.' },
          { question: 'Was passiert, wenn ich das Passwort vergesse?', answer: 'Es gibt keinen Passwort-Wiederherstellungsmechanismus für verschlüsselte PDFs. Stellen Sie sicher, dass Sie Ihr Passwort sicher aufbewahren. Wenn Sie es vergessen, kann das verschlüsselte PDF nicht geöffnet werden.' },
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
      'split-pdf': {
        title: 'Diviser PDF',
        description: 'Extrayez des pages spécifiques ou des plages de pages d\'un document PDF.',
        metaTitle: 'Diviser PDF — Extraire des Pages de PDF Gratuitement',
        metaDescription: 'Divisez des fichiers PDF et extrayez des pages spécifiques ou des plages de pages. 100% gratuit et privé — les fichiers ne quittent jamais votre navigateur.',
        metaKeywords: ['diviser pdf', 'extraire pages pdf', 'séparateur pdf', 'séparer pages pdf', 'diviser pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        pageRange: 'Plage de pages',
        pageRangeHelp: 'ex. 1-3, 5, 8-10',
        split: 'Diviser PDF',
        splitting: 'Division du PDF...',
        extracting: 'Extraction des pages...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la division du PDF. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        errorRange: 'Plage de pages invalide. Veuillez vérifier le format et les numéros de page.',
        splitComplete: 'Division terminée !',
        downloadBtn: 'Télécharger le PDF divisé',
        pageCount: '{count} pages',
      },
      'rotate-pdf': {
        title: 'Pivoter PDF',
        description: 'Faites pivoter toutes les pages ou des pages individuelles d\'un document PDF de 90, 180 ou 270 degrés.',
        metaTitle: 'Pivoter PDF — Faire Pivoter les Pages PDF Gratuitement',
        metaDescription: 'Faites pivoter les pages PDF de 90, 180 ou 270 degrés. 100% gratuit et privé — les fichiers ne quittent jamais votre navigateur.',
        metaKeywords: ['pivoter pdf', 'rotation pages pdf', 'tourner pdf', 'faire pivoter pdf', 'rotation pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        rotateAll: 'Pivoter toutes les pages',
        rotateCW: '90° Horaire',
        rotateCCW: '90° Anti-horaire',
        rotate180: '180°',
        rotating: 'Rotation des pages...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la rotation du PDF. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        rotateComplete: 'Rotation terminée !',
        downloadBtn: 'Télécharger le PDF pivoté',
        pageCount: '{count} pages',
        page: 'Page',
      },
      'delete-pages': {
        title: 'Supprimer des pages PDF',
        description: 'Supprimez des pages spécifiques d\'un document PDF rapidement et facilement.',
        metaTitle: 'Supprimer des Pages PDF — Retirer des Pages de PDF Gratuitement',
        metaDescription: 'Supprimez les pages indésirables de vos documents PDF. 100% gratuit et privé — les fichiers ne quittent jamais votre navigateur.',
        metaKeywords: ['supprimer pages pdf', 'retirer pages pdf', 'suppression pages pdf', 'enlever pages pdf', 'éditeur pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        pagesToDelete: 'Pages à supprimer',
        pagesToDeleteHelp: 'ex. 1, 3, 5-7',
        deleteBtn: 'Supprimer les pages',
        deleting: 'Suppression des pages...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la suppression des pages. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        errorRange: 'Plage de pages invalide. Veuillez vérifier le format et les numéros de page.',
        deleteComplete: 'Suppression terminée !',
        downloadBtn: 'Télécharger le PDF mis à jour',
        pageCount: '{count} pages',
        remaining: '{count} pages restantes',
      },
      'organize-pdf': {
        title: 'Organiser PDF',
        description: 'Glissez-déposez pour réordonner les pages d\'un document PDF.',
        metaTitle: 'Organiser PDF — Réordonner les Pages PDF Gratuitement',
        metaDescription: 'Réordonnez les pages d\'un PDF par glisser-déposer. 100% gratuit et privé — les fichiers ne quittent jamais votre navigateur.',
        metaKeywords: ['organiser pdf', 'réordonner pages pdf', 'réarranger pdf', 'ordre pages pdf', 'organiseur pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        dragToReorder: 'Glissez les pages pour les réordonner',
        applyOrder: 'Appliquer le nouvel ordre',
        organizing: 'Réorganisation des pages...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la réorganisation du PDF. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        organizeComplete: 'Réorganisation terminée !',
        downloadBtn: 'Télécharger le PDF organisé',
        pageCount: '{count} pages',
        page: 'Page',
      },
      'watermark-pdf': {
        title: 'Filigrane PDF',
        description: 'Ajoutez des filigranes textuels personnalisés à vos documents PDF pour le marquage ou la protection.',
        metaTitle: 'Filigrane PDF — Ajouter un Filigrane au PDF Gratuitement',
        metaDescription: 'Ajoutez des filigranes textuels personnalisés à vos documents PDF. Choisissez la position, la taille, la couleur et l\'opacité. 100% gratuit et privé.',
        metaKeywords: ['filigrane pdf', 'ajouter filigrane pdf', 'watermark pdf', 'tampon pdf', 'filigrane pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        watermarkText: 'Texte du filigrane',
        watermarkPlaceholder: 'ex. CONFIDENTIEL',
        fontSize: 'Taille de police',
        opacity: 'Opacité',
        position: 'Position',
        center: 'Centre',
        diagonal: 'Diagonale',
        topLeft: 'Haut gauche',
        topRight: 'Haut droite',
        bottomLeft: 'Bas gauche',
        bottomRight: 'Bas droite',
        color: 'Couleur',
        applying: 'Application du filigrane...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de l\'ajout du filigrane. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        errorNoText: 'Veuillez saisir le texte du filigrane.',
        watermarkComplete: 'Filigrane appliqué !',
        downloadBtn: 'Télécharger le PDF filigrané',
      },
      'crop-pdf': {
        title: 'Rogner PDF',
        description: 'Rognez les marges et ajustez la zone visible des pages PDF.',
        metaTitle: 'Rogner PDF — Rogner les Marges PDF Gratuitement',
        metaDescription: 'Rognez et ajustez les marges des pages PDF. Ajustez les marges haut, bas, gauche et droite. 100% gratuit et privé.',
        metaKeywords: ['rogner pdf', 'recadrer pdf', 'marges pdf', 'couper pages pdf', 'rogner pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        topMargin: 'Haut',
        bottomMargin: 'Bas',
        leftMargin: 'Gauche',
        rightMargin: 'Droite',
        unit: 'Unité',
        mm: 'mm',
        percent: '%',
        cropping: 'Rognage des pages...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec du rognage du PDF. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        cropComplete: 'Rognage terminé !',
        downloadBtn: 'Télécharger le PDF rogné',
        pageCount: '{count} pages',
        cropBtn: 'Rogner PDF',
        allPages: 'Toutes les pages',
      },
      'sign-pdf': {
        title: 'Signer PDF',
        description: 'Dessinez votre signature et placez-la sur n\'importe quelle page d\'un document PDF.',
        metaTitle: 'Signer PDF — Ajouter une Signature au PDF Gratuitement',
        metaDescription: 'Dessinez et ajoutez votre signature à des documents PDF. Choisissez la page, la position et la taille. 100% gratuit et privé.',
        metaKeywords: ['signer pdf', 'ajouter signature pdf', 'signature pdf', 'e-signature pdf', 'signer pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        drawSignature: 'Dessinez votre signature',
        clearSignature: 'Effacer',
        signPage: 'Signer sur la page',
        pageNumber: 'Page {number}',
        signaturePosition: 'Position',
        signatureSize: 'Taille',
        applySignature: 'Appliquer la signature',
        signing: 'Application de la signature...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la signature du PDF. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        errorNoSignature: 'Veuillez d\'abord dessiner votre signature.',
        signComplete: 'Signature appliquée !',
        downloadBtn: 'Télécharger le PDF signé',
        pageCount: '{count} pages',
      },
      'pdf-to-images': {
        title: 'PDF en Images',
        description: 'Convertissez chaque page d\'un document PDF en images de haute qualité.',
        metaTitle: 'PDF en Images — Convertir les Pages PDF en Images Gratuitement',
        metaDescription: 'Convertissez les pages PDF en images JPEG, PNG ou WebP. Choisissez la qualité et l\'échelle. 100% gratuit et privé.',
        metaKeywords: ['pdf en image', 'pdf en jpg', 'pdf en png', 'convertir pdf en image', 'convertisseur pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        format: 'Format',
        quality: 'Qualité',
        scale: 'Échelle',
        converting: 'Conversion des pages...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la conversion du PDF. Le fichier est peut-être corrompu ou protégé par mot de passe.',
        convertComplete: 'Conversion terminée !',
        downloadAll: 'Tout télécharger',
        downloadBtn: 'Télécharger',
        pageCount: '{count} pages',
        page: 'Page',
      },
      'images-to-pdf': {
        title: 'Images en PDF',
        description: 'Combinez plusieurs images en un seul document PDF.',
        metaTitle: 'Images en PDF — Créer un PDF à partir d\'Images Gratuitement',
        metaDescription: 'Convertissez et combinez plusieurs images en un seul document PDF. Choisissez la taille de page et l\'orientation. 100% gratuit et privé.',
        metaKeywords: ['images en pdf', 'jpg en pdf', 'png en pdf', 'convertir images en pdf', 'image en pdf gratuit'],
        dropLabel: 'Déposez vos images ici',
        dropSublabel: 'JPEG, PNG ou WebP — plusieurs fichiers supportés',
        pageSize: 'Taille de page',
        a4: 'A4',
        letter: 'Letter',
        fitToImage: 'Ajuster à l\'image',
        orientation: 'Orientation',
        portrait: 'Portrait',
        landscape: 'Paysage',
        auto: 'Auto',
        margin: 'Marge',
        noMargin: 'Aucune',
        smallMargin: 'Petite',
        mediumMargin: 'Moyenne',
        creating: 'Création du PDF...',
        errorInvalid: 'Veuillez sélectionner des fichiers image valides (JPEG, PNG, WebP).',
        errorFailed: 'Échec de la création du PDF à partir des images.',
        createComplete: 'PDF créé !',
        downloadBtn: 'Télécharger le PDF',
        imageCount: '{count} images',
        clearAll: 'Tout effacer',
      },
      'protect-pdf': {
        title: 'Protéger PDF',
        description: 'Ajoutez une protection par mot de passe à vos documents PDF pour en restreindre l\'accès.',
        metaTitle: 'Protéger PDF — Protéger un PDF par Mot de Passe Gratuitement',
        metaDescription: 'Ajoutez une protection par mot de passe à vos documents PDF. Sécurisez vos fichiers avec le chiffrement. 100% gratuit et privé.',
        metaKeywords: ['protéger pdf', 'mot de passe pdf', 'chiffrer pdf', 'sécurité pdf', 'protection pdf gratuit'],
        dropLabel: 'Déposez votre PDF ici',
        dropSublabel: 'ou cliquez pour parcourir',
        changeFile: 'Changer de fichier',
        password: 'Mot de passe',
        confirmPassword: 'Confirmer le mot de passe',
        protecting: 'Chiffrement du PDF...',
        errorInvalid: 'Veuillez sélectionner un fichier PDF valide.',
        errorFailed: 'Échec de la protection du PDF. Le fichier est peut-être corrompu.',
        errorNoPassword: 'Veuillez saisir un mot de passe.',
        errorMismatch: 'Les mots de passe ne correspondent pas.',
        protectComplete: 'PDF protégé !',
        downloadBtn: 'Télécharger le PDF protégé',
        pageCount: '{count} pages',
        strength: 'Force du mot de passe',
        weak: 'Faible',
        medium: 'Moyen',
        strong: 'Fort',
      },
    },
    pages: {
      about: {
        metaTitle: 'À propos de SlimPDF — Outils PDF et Image Gratuits',
        metaDescription: 'Découvrez SlimPDF, une suite gratuite d\'outils PDF et image qui traite tout dans votre navigateur pour une confidentialité totale.',
        metaKeywords: ['à propos de slimpdf', 'outils pdf gratuits', 'outil pdf confidentialité', 'compresseur pdf navigateur'],
        title: 'À propos de SlimPDF',
        content: `<h2>Qu'est-ce que SlimPDF ?</h2>
<p>SlimPDF est une collection gratuite d'outils en ligne pour travailler avec des documents PDF et des images. Nos outils comprennent un compresseur de PDF, un outil de fusion de PDF, un compresseur d'images, un redimensionneur d'images et un convertisseur de format d'image. Chaque outil est conçu pour être rapide, facile à utiliser et entièrement gratuit — sans inscription, sans filigrane, sans limite de taille de fichier.</p>

<h2>Notre approche axée sur la confidentialité</h2>
<p>Ce qui distingue SlimPDF de pratiquement tous les autres outils PDF et image en ligne, c'est notre approche de la confidentialité. <strong>Vos fichiers ne quittent jamais votre appareil.</strong> Tout le traitement se fait directement dans votre navigateur web en utilisant la technologie JavaScript côté client. Aucun fichier n'est téléchargé vers un serveur — jamais.</p>
<p>La plupart des outils PDF et image en ligne exigent que vous téléchargiez vos fichiers sur leurs serveurs pour le traitement. Cela signifie que vos documents sensibles, vos photos personnelles et vos fichiers privés passent par une infrastructure tierce. Avec SlimPDF, ce risque n'existe tout simplement pas. Une fois la page chargée, les outils fonctionnent même hors ligne.</p>

<h2>Comment ça marche</h2>
<p>SlimPDF utilise les API modernes du navigateur pour gérer le traitement des fichiers. Les opérations PDF sont alimentées par la bibliothèque <strong>pdf-lib</strong>, qui peut créer, modifier et compresser des documents PDF entièrement en JavaScript. Les opérations d'image utilisent l'<strong>API Canvas</strong> native du navigateur, qui offre une manipulation d'images haute performance sans dépendances externes.</p>
<p>Lorsque vous sélectionnez un fichier, il est chargé dans la mémoire de votre navigateur. L'outil effectue l'opération demandée (compression, fusion, redimensionnement ou conversion de format) en utilisant ces bibliothèques côté client. Le résultat est ensuite disponible au téléchargement — le tout sans aucune requête réseau vers un serveur distant.</p>

<h2>Pourquoi nous avons créé SlimPDF</h2>
<p>Nous croyons que les outils de base pour les fichiers devraient être gratuits, privés et accessibles à tous. De nombreux services existants imposent des limites artificielles, exigent la création d'un compte, ajoutent des filigranes ou facturent des abonnements pour des opérations simples comme la compression d'un PDF ou le redimensionnement d'une image. Pire encore, la plupart téléchargent vos fichiers sur leurs serveurs, créant des risques inutiles pour la vie privée.</p>
<p>SlimPDF a été créé pour être l'alternative : un ensemble d'outils puissants et sans compromis qui respectent votre vie privée et ne coûtent rien. Que vous soyez étudiant, professionnel ou utilisateur occasionnel, SlimPDF est là pour vous aider.</p>

<h2>Technologie</h2>
<p>SlimPDF est construit avec <strong>Next.js</strong>, un framework web moderne pour des applications rapides et optimisées pour le référencement. Le site est généré de manière statique et déployé sur un CDN mondial pour des temps de chargement rapides dans le monde entier. Tous les outils fonctionnent entièrement dans votre navigateur — il n'y a pas de serveur backend traitant vos fichiers.</p>

<h2>Contact</h2>
<p>Questions, commentaires ou demandes de partenariat ? Contactez-nous à <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      privacy: {
        metaTitle: 'Politique de confidentialité — SlimPDF',
        metaDescription: 'Politique de confidentialité de SlimPDF. Vos fichiers ne quittent jamais votre navigateur — tout le traitement est effectué localement.',
        metaKeywords: ['slimpdf confidentialité', 'politique de confidentialité', 'protection des données', 'outil pdf sans téléchargement'],
        title: 'Politique de confidentialité',
        content: `<p><em>Dernière mise à jour : 15 mars 2026</em></p>

<h2>Aperçu</h2>
<p>SlimPDF (« nous », « notre ») s'engage à protéger votre vie privée. Cette Politique de confidentialité explique comment nous traitons vos informations lorsque vous utilisez notre site web à l'adresse <strong>slimpdf.org</strong>.</p>

<h2>Traitement des fichiers</h2>
<p><strong>Vos fichiers ne quittent jamais votre appareil.</strong> Tout le traitement PDF et image sur SlimPDF se fait entièrement dans votre navigateur web en utilisant du JavaScript côté client. Aucun fichier n'est téléchargé vers nos serveurs ou vers des serveurs tiers. Nous n'avons accès à aucun fichier que vous traitez avec nos outils.</p>
<p>Cela signifie :</p>
<ul>
<li>Nous ne pouvons pas voir, accéder à ou stocker vos fichiers</li>
<li>Aucune donnée de fichier n'est transmise via Internet</li>
<li>Vos fichiers restent sur votre appareil en permanence</li>
<li>Les outils fonctionnent hors ligne une fois la page chargée</li>
</ul>

<h2>Informations collectées</h2>
<p>Nous ne collectons aucune information personnelle telle que des noms, des adresses e-mail ou des identifiants de compte. Il n'y a pas de système d'inscription ou de connexion.</p>
<p>Nous pouvons collecter des données d'utilisation anonymes et agrégées via les services suivants :</p>

<h3>Google AdSense</h3>
<p>Nous utilisons Google AdSense pour afficher des publicités. Google peut utiliser des cookies et des technologies similaires pour diffuser des annonces basées sur vos visites précédentes sur ce site et d'autres. Vous pouvez désactiver la publicité personnalisée en visitant les <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Paramètres des annonces Google</a>.</p>

<h3>Analytique</h3>
<p>Nous pouvons utiliser des services d'analyse pour comprendre comment les visiteurs utilisent notre site web. Ces données sont anonymes et agrégées, et peuvent inclure des informations telles que les pages visitées, le temps passé sur le site, le type de navigateur et le type d'appareil. Aucune information personnellement identifiable n'est collectée.</p>

<h2>Cookies</h2>
<p>SlimPDF lui-même n'utilise qu'une seule entrée localStorage pour mémoriser votre préférence de mode sombre/clair. Les services tiers (tels que Google AdSense) peuvent définir leurs propres cookies. Vous pouvez gérer les préférences de cookies dans les paramètres de votre navigateur.</p>

<h2>Liens tiers</h2>
<p>Notre site web peut contenir des liens vers des sites externes. Nous ne sommes pas responsables des pratiques de confidentialité de ces sites web.</p>

<h2>Sécurité des données</h2>
<p>Puisque nous ne collectons ni ne stockons vos fichiers ou données personnelles, il n'y a aucun risque de violation de données concernant vos documents. Le site web est servi via HTTPS pour garantir une communication sécurisée.</p>

<h2>Modifications de cette politique</h2>
<p>Nous pouvons mettre à jour cette Politique de confidentialité de temps à autre. Les modifications seront publiées sur cette page avec une date mise à jour. L'utilisation continue du site web après les modifications constitue l'acceptation de la politique mise à jour.</p>

<h2>Contact</h2>
<p>Si vous avez des questions concernant cette Politique de confidentialité, contactez-nous à <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
      },
      terms: {
        metaTitle: 'Conditions d\'utilisation — SlimPDF',
        metaDescription: 'Conditions d\'utilisation de SlimPDF. Comprenez les termes et conditions d\'utilisation de nos outils gratuits.',
        metaKeywords: ['slimpdf conditions', 'conditions d\'utilisation', 'termes de service', 'politique d\'utilisation'],
        title: 'Conditions d\'utilisation',
        content: `<p><em>Dernière mise à jour : 15 mars 2026</em></p>

<h2>Acceptation des conditions</h2>
<p>En accédant à et en utilisant SlimPDF (« le Service »), disponible sur <strong>slimpdf.org</strong>, vous acceptez d'être lié par ces Conditions d'utilisation. Si vous n'êtes pas d'accord avec une partie de ces conditions, veuillez ne pas utiliser le Service.</p>

<h2>Description du service</h2>
<p>SlimPDF fournit des outils en ligne gratuits pour le traitement de documents PDF et d'images, y compris la compression, la fusion, le redimensionnement et la conversion de format. Tout le traitement des fichiers est effectué localement dans votre navigateur web. Aucun fichier n'est téléchargé vers nos serveurs.</p>

<h2>Utilisation du service</h2>
<p>Vous pouvez utiliser SlimPDF à des fins personnelles et commerciales, sous réserve des conditions suivantes :</p>
<ul>
<li>Vous n'utiliserez pas le Service à des fins illégales</li>
<li>Vous ne tenterez pas d'interférer avec ou de perturber le Service</li>
<li>Vous ne tenterez pas d'accéder au Service par des moyens automatisés (bots, scrapers) à un rythme susceptible de nuire au Service pour les autres utilisateurs</li>
<li>Vous ne redistribuerez pas et ne revendrez pas le Service comme étant le vôtre</li>
</ul>

<h2>Propriété intellectuelle</h2>
<p>Le nom SlimPDF, le logo, le design du site web et le contenu original sont la propriété de SlimPDF. Vous ne pouvez pas copier, modifier ou distribuer notre marque ou le contenu de notre site web sans autorisation. Les outils eux-mêmes utilisent des bibliothèques open source, chacune régie par ses propres licences.</p>

<h2>Fichiers utilisateur</h2>
<p>Vous conservez la pleine propriété de tous les fichiers que vous traitez avec SlimPDF. Puisque tout le traitement se fait dans votre navigateur, nous n'avons jamais accès à vos fichiers. Vous êtes responsable de vous assurer que vous avez le droit de traiter les fichiers que vous utilisez avec nos outils.</p>

<h2>Clause de non-responsabilité</h2>
<p>SlimPDF est fourni « tel quel » et « selon disponibilité » sans garantie d'aucune sorte, expresse ou implicite. Nous ne garantissons pas que :</p>
<ul>
<li>Le Service sera ininterrompu ou exempt d'erreurs</li>
<li>Les résultats des outils répondront à vos exigences spécifiques</li>
<li>Tout défaut du Service sera corrigé</li>
</ul>
<p>Bien que nous nous efforcions d'assurer la précision et la fiabilité, les résultats du traitement de fichiers peuvent varier en fonction du fichier d'entrée. Nous recommandons de vérifier le résultat avant de vous y fier pour des fins critiques.</p>

<h2>Limitation de responsabilité</h2>
<p>Dans la mesure maximale autorisée par la loi, SlimPDF et ses opérateurs ne seront pas responsables des dommages directs, indirects, accessoires, spéciaux ou consécutifs résultant de l'utilisation ou de l'impossibilité d'utiliser le Service.</p>

<h2>Publicité</h2>
<p>SlimPDF affiche des publicités via Google AdSense pour soutenir le fonctionnement gratuit du Service. Le contenu publicitaire est fourni par Google et ses partenaires et n'est pas approuvé par SlimPDF.</p>

<h2>Modifications des conditions</h2>
<p>Nous pouvons modifier ces Conditions d'utilisation à tout moment. Les modifications prendront effet immédiatement après leur publication sur cette page. Votre utilisation continue du Service après les modifications constitue l'acceptation des conditions mises à jour.</p>

<h2>Droit applicable</h2>
<p>Ces Conditions sont régies et interprétées conformément aux lois du Brésil, sans tenir compte de ses dispositions en matière de conflits de lois.</p>

<h2>Contact</h2>
<p>Si vous avez des questions concernant ces Conditions, contactez-nous à <a href="mailto:contato@slimpdf.org">contato@slimpdf.org</a>.</p>`,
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
        heading: 'Tout ce que vous devez savoir sur la compression PDF',
        sections: [
          {
            heading: 'Comment fonctionne la compression PDF',
            text: 'Les fichiers PDF peuvent contenir une variété d\'éléments : texte, polices, images, graphiques vectoriels, métadonnées et tables de références croisées internes. Au fil du temps, lorsque les documents sont édités et enregistrés, les PDFs peuvent accumuler des données redondantes qui gonflent la taille du fichier sans ajouter de contenu visible. Le compresseur de SlimPDF fonctionne en reconstruisant la structure interne du PDF à partir de zéro. Il copie toutes les pages dans un nouveau document propre, utilise la compression de flux d\'objets pour réduire la surcharge interne et supprime optionnellement les métadonnées. Le résultat est un PDF plus léger qui semble identique à l\'original.',
          },
          {
            heading: 'Pourquoi la taille du fichier est importante',
            text: 'Les fichiers PDF volumineux posent des problèmes dans de nombreuses situations quotidiennes. Les fournisseurs de messagerie limitent généralement la taille des pièces jointes à 10-25 Mo. Les formulaires de téléchargement sur les sites web, les candidatures d\'emploi et les portails gouvernementaux ont souvent des limites encore plus strictes. Les PDFs volumineux prennent plus de temps à télécharger sur des connexions lentes et consomment plus d\'espace de stockage sur votre appareil. En compressant vos PDFs, vous les rendez plus faciles à partager, télécharger et stocker — sans sacrifier le contenu ni la qualité visuelle de vos documents.',
          },
          {
            heading: 'Confidentialité totale avec le traitement côté client',
            text: 'La plupart des outils PDF en ligne exigent que vous téléchargiez votre fichier sur un serveur distant où la compression a lieu. Cela signifie que vos documents sensibles — contrats, dossiers médicaux, relevés financiers, pièces d\'identité — passent par une infrastructure tierce. Avec SlimPDF, ce risque n\'existe pas. L\'intégralité du processus de compression s\'exécute dans votre navigateur en utilisant la bibliothèque JavaScript pdf-lib. Votre PDF est lu dans la mémoire locale, traité, et le résultat est disponible au téléchargement — le tout sans qu\'un seul octet ne soit envoyé à un serveur. L\'outil fonctionne même hors ligne une fois la page chargée.',
          },
          {
            heading: 'Choisir le bon niveau de compression',
            text: 'SlimPDF propose trois niveaux de compression. La compression faible préserve toutes les métadonnées et utilise une optimisation interne minimale — idéale lorsque vous souhaitez le changement le plus minime possible du fichier. La compression moyenne applique l\'encodage de flux d\'objets pour un bon équilibre entre réduction de taille et préservation des métadonnées. La compression élevée supprime toutes les métadonnées (titre, auteur, sujet, mots-clés, producteur, créateur) en plus de l\'optimisation structurelle complète, offrant la réduction maximale de la taille du fichier. Pour la plupart des cas d\'utilisation, la compression moyenne offre le meilleur compromis.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'La compression PDF fonctionne le mieux sur les fichiers avec des structures internes redondantes ou des métadonnées extensives. Les documents numérisés (qui sont essentiellement de grandes images intégrées dans un PDF) peuvent voir des réductions plus faibles car les données d\'image sont déjà compressées. Pour de meilleurs résultats avec les PDFs numérisés, envisagez de numériser à une résolution (DPI) plus basse ou d\'utiliser une étape dédiée de compression d\'image avant de créer le PDF. Si vous devez réduire un PDF contenant de nombreuses images haute résolution, essayez le niveau de compression élevé pour maximiser les économies.',
          },
        ],
        faq: [
          { question: 'Comment fonctionne la compression PDF ?', answer: 'SlimPDF compresse votre PDF en reconstruisant sa structure interne, en supprimant les données redondantes et en utilisant des flux d\'objets pour réduire la taille du fichier. Tout se passe directement dans votre navigateur — votre fichier n\'est jamais téléchargé vers un serveur.' },
          { question: 'Mon fichier est-il sécurisé lors de la compression ?', answer: 'Oui, à 100%. Votre PDF ne quitte jamais votre navigateur. Toute la compression est effectuée localement en utilisant du JavaScript côté client. Aucune donnée n\'est envoyée à un serveur, ce qui le rend totalement privé et sécurisé.' },
          { question: 'De combien puis-je réduire la taille de mon PDF ?', answer: 'Les résultats varient en fonction du contenu du PDF. Les PDFs avec beaucoup de métadonnées ou des structures internes redondantes peuvent voir des réductions significatives. Le niveau de compression élevé supprime les métadonnées pour des économies maximales. Les réductions typiques vont de 5% à 40%.' },
          { question: 'Ce compresseur PDF est-il gratuit ?', answer: 'Oui, SlimPDF est entièrement gratuit sans inscription requise. Pas de limites de fichiers, pas de filigranes et pas de frais cachés. Il fonctionne même hors ligne une fois la page chargée.' },
          { question: 'Puis-je compresser des PDFs protégés par mot de passe ?', answer: 'SlimPDF peut tenter d\'ouvrir des PDFs chiffrés, mais les résultats dépendent du type de protection. Certaines méthodes de chiffrement empêcheront le traitement du fichier. Si votre PDF ne se compresse pas, essayez d\'abord de supprimer la protection par mot de passe.' },
        ],
      },
      'merge-pdf': {
        heading: 'Tout ce que vous devez savoir sur la fusion de PDFs',
        sections: [
          {
            heading: 'Comment fonctionne la fusion de PDFs',
            text: 'Le fusionneur de PDF de SlimPDF crée un nouveau document vierge et copie les pages de chacun de vos PDFs sources, en préservant le contenu, les dimensions et la mise en forme originaux de chaque page. L\'outil utilise la bibliothèque pdf-lib pour gérer ce processus entièrement dans votre navigateur. Vous pouvez ajouter autant de fichiers que vous le souhaitez et les réorganiser avant la fusion pour obtenir la séquence exacte dont vous avez besoin. Le PDF fusionné résultant contient toutes les pages dans l\'ordre que vous avez choisi.',
          },
          {
            heading: 'Quand vous avez besoin de fusionner des PDFs',
            text: 'Combiner des documents PDF est un besoin courant dans de nombreux contextes. Vous pourriez avoir besoin de fusionner plusieurs pages numérisées en un seul document, de combiner des chapitres d\'un rapport, de consolider des factures pour la comptabilité, ou d\'assembler un portfolio d\'échantillons de travail. Au lieu d\'imprimer et de re-numériser, ou de payer un logiciel PDF coûteux, SlimPDF vous permet de fusionner des PDFs instantanément et gratuitement.',
          },
          {
            heading: 'Confidentialité et sécurité',
            text: 'Lorsque vous fusionnez des PDFs avec SlimPDF, vos documents restent entièrement sur votre appareil. C\'est particulièrement important lorsque vous traitez des matériaux sensibles comme des contrats juridiques, des documents financiers ou des pièces d\'identité personnelles. Contrairement aux outils basés sur serveur, SlimPDF ne transmet jamais vos fichiers sur Internet. L\'opération de fusion s\'exécute localement dans votre navigateur, et le PDF combiné est généré dans la mémoire de votre appareil.',
          },
          {
            heading: 'Réorganisation et classement',
            text: 'Après avoir ajouté des fichiers, utilisez les flèches haut et bas pour les réorganiser dans l\'ordre souhaité. Le PDF fusionné final suivra exactement cette séquence. C\'est particulièrement utile lorsque vous combinez des documents qui doivent suivre un ordre spécifique, comme des chapitres d\'un livre, des pages d\'un formulaire ou des sections d\'une présentation.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'Pour une expérience de fusion optimale, assurez-vous que tous vos fichiers PDF ne sont pas protégés par mot de passe. Si un fichier a des restrictions, essayez de les supprimer avant de l\'ajouter à la file de fusion. Il n\'y a pas de limite fixe au nombre de fichiers que vous pouvez fusionner, mais des fusions très importantes (des centaines de fichiers ou des milliers de pages) peuvent être limitées par la mémoire disponible de votre appareil. Pour de meilleures performances, fermez les autres onglets du navigateur pour libérer des ressources.',
          },
        ],
        faq: [
          { question: 'Comment fusionner plusieurs PDFs en un seul ?', answer: 'Glissez-déposez simplement vos fichiers PDF sur SlimPDF, organisez-les dans l\'ordre souhaité et cliquez sur Fusionner. Le PDF combiné est créé instantanément dans votre navigateur et prêt à être téléchargé.' },
          { question: 'Y a-t-il une limite au nombre de PDFs que je peux fusionner ?', answer: 'Il n\'y a pas de limite fixe. Vous pouvez ajouter autant de fichiers PDF que nécessaire. Puisque tout le traitement se fait dans votre navigateur, la seule contrainte est la mémoire disponible de votre appareil.' },
          { question: 'Mes fichiers sont-ils téléchargés vers un serveur ?', answer: 'Non. SlimPDF fusionne les PDFs entièrement dans votre navigateur en utilisant du JavaScript côté client. Vos fichiers ne quittent jamais votre appareil, garantissant une confidentialité et une sécurité totales.' },
          { question: 'Puis-je réorganiser les pages avant la fusion ?', answer: 'Oui. Après avoir ajouté vos fichiers PDF, vous pouvez les réorganiser en utilisant les flèches haut et bas. Le PDF fusionné final suivra l\'ordre que vous avez défini.' },
          { question: 'La fusion affecte-t-elle la qualité de mes PDFs ?', answer: 'Non. La fusion copie les pages telles quelles des documents sources dans le nouveau PDF combiné. Le contenu, la mise en forme et la résolution de chaque page restent inchangés.' },
        ],
      },
      'compress-image': {
        heading: 'Tout ce que vous devez savoir sur la compression d\'images',
        sections: [
          {
            heading: 'Comment fonctionne la compression d\'images',
            text: 'Le compresseur d\'images de SlimPDF utilise l\'API Canvas native de votre navigateur pour ré-encoder les images au niveau de qualité que vous choisissez. Lorsque vous réduisez le pourcentage de qualité, l\'encodeur élimine davantage de données visuelles que l\'œil humain a moins de chances de remarquer, ce qui donne un fichier plus petit. JPEG et WebP sont des formats avec perte, ce qui signifie que certaines données sont définitivement supprimées lors de la compression. Les images PNG avec des paramètres de haute qualité sont conservées en PNG (sans perte) ; avec des paramètres plus bas, elles sont converties en JPEG pour une réduction maximale de la taille.',
          },
          {
            heading: 'Pourquoi la compression d\'images est importante',
            text: 'Les images non compressées ou haute résolution sont l\'une des principales causes de temps de chargement lents des sites web. Une seule photo non optimisée peut peser 5-10 Mo, alors que la version compressée à qualité visuelle comparable ne pèse que 200-500 Ko. La compression d\'images est essentielle pour les développeurs web, les blogueurs, les vendeurs e-commerce et quiconque partage des images en ligne. Des images plus petites signifient des chargements de page plus rapides, de meilleurs classements SEO, des coûts de bande passante réduits et une expérience utilisateur plus fluide.',
          },
          {
            heading: 'Confidentialité totale — Aucun téléchargement vers un serveur',
            text: 'Lorsque vous compressez des images avec SlimPDF, vos photos et graphiques ne quittent jamais votre appareil. Chaque opération de compression s\'exécute localement dans votre navigateur via l\'API Canvas. C\'est crucial pour les photographes, les entreprises et quiconque traite des images sensibles ou propriétaires. Contrairement à la plupart des compresseurs en ligne qui téléchargent vos images sur un serveur pour le traitement, SlimPDF garantit que vos fichiers restent 100% privés.',
          },
          {
            heading: 'Traitement par lots pour l\'efficacité',
            text: 'SlimPDF prend en charge la compression d\'images par lots, vous permettant d\'ajouter plusieurs images et de les compresser toutes en une seule fois. C\'est un gain de temps considérable lorsque vous devez optimiser une galerie entière, un ensemble de photos de produits ou une collection de captures d\'écran. Après la compression, vous pouvez télécharger chaque image individuellement ou utiliser le bouton Tout télécharger pour tout obtenir en une fois.',
          },
          {
            heading: 'Trouver le bon équilibre de qualité',
            text: 'Le curseur de qualité va de 1% à 100%. Pour la plupart des usages, un réglage de qualité entre 60-80% fournit d\'excellents résultats — visuellement indiscernables de l\'original pour la plupart des observateurs, mais avec des tailles de fichier significativement plus petites. Pour les images web, 70-75% est souvent le point optimal. Pour l\'impression ou l\'archivage, utilisez 85-95%. Plus vous descendez, plus le fichier est petit mais plus les artefacts deviennent visibles, surtout dans les zones de dégradés doux ou de détails fins.',
          },
        ],
        faq: [
          { question: 'Comment fonctionne la compression d\'images ?', answer: 'SlimPDF utilise l\'API Canvas native de votre navigateur pour ré-encoder les images au niveau de qualité choisi. Réduire le pourcentage de qualité supprime davantage de données visuelles, donnant des fichiers plus petits. Tout est traité localement — vos images ne quittent jamais votre appareil.' },
          { question: 'Quels formats d\'image puis-je compresser ?', answer: 'Vous pouvez compresser des images JPEG, PNG et WebP. Les images PNG avec des paramètres de haute qualité sont conservées en PNG ; sinon, elles sont converties en JPEG pour une compression maximale.' },
          { question: 'Mes images sont-elles téléchargées vers un serveur ?', answer: 'Non. Toute la compression d\'images se fait entièrement dans votre navigateur. Vos fichiers ne sont jamais envoyés à un serveur, ce qui rend SlimPDF 100% privé et sécurisé. Il fonctionne même hors ligne après le chargement de la page.' },
          { question: 'Puis-je compresser plusieurs images à la fois ?', answer: 'Oui. Vous pouvez ajouter plusieurs images et les compresser toutes en un lot. Après la compression, téléchargez chaque image individuellement ou toutes en une fois. L\'outil est entièrement gratuit sans inscription requise.' },
          { question: 'Quel réglage de qualité dois-je utiliser ?', answer: 'Pour le web, 70-75% offre un excellent équilibre entre qualité visuelle et taille de fichier. Pour l\'impression, utilisez 85-95%. Le curseur de qualité vous donne un contrôle total pour trouver le bon compromis pour vos besoins.' },
        ],
      },
      'resize-image': {
        heading: 'Tout ce que vous devez savoir sur le redimensionnement d\'images',
        sections: [
          {
            heading: 'Comment fonctionne le redimensionnement d\'images',
            text: 'Le redimensionneur d\'images de SlimPDF utilise l\'API Canvas du navigateur pour redessiner votre image dans de nouvelles dimensions. Lorsque vous spécifiez une largeur et une hauteur, l\'outil crée un nouveau canvas de cette taille et met votre image originale à l\'échelle. Le verrouillage du rapport d\'aspect (activé par défaut) assure une mise à l\'échelle proportionnelle — changez la largeur et la hauteur s\'ajuste automatiquement. Pour des rapports d\'aspect personnalisés, déverrouillez la contrainte et entrez les dimensions librement.',
          },
          {
            heading: 'Pourquoi le redimensionnement est important',
            text: 'Les images doivent souvent être redimensionnées pour différents usages. Les plateformes de réseaux sociaux ont des exigences spécifiques de dimensions pour les photos de profil, les photos de couverture et les publications. Les sites web ont besoin d\'images optimisées qui se chargent rapidement sans être plus grandes que nécessaire. Les clients de messagerie peuvent avoir des difficultés avec les images surdimensionnées. Redimensionner aux dimensions exactes dont vous avez besoin évite le gaspillage de bande passante et de stockage tout en garantissant que vos images s\'affichent correctement sur toutes les plateformes.',
          },
          {
            heading: 'Préréglages pour les réseaux sociaux',
            text: 'SlimPDF inclut des préréglages intégrés pour les plateformes de réseaux sociaux les plus populaires : Instagram (publications, stories), Twitter/X (publications, en-têtes), Facebook (publications, couvertures) et LinkedIn (publications, bannières). Ces préréglages définissent les dimensions exactes en pixels recommandées par chaque plateforme, vous épargnant la peine de rechercher les spécifications. Cliquez simplement sur un préréglage et redimensionnez — votre image sera parfaitement dimensionnée pour cette plateforme.',
          },
          {
            heading: 'Confidentialité et utilisation hors ligne',
            text: 'Comme tous les outils SlimPDF, le redimensionneur traite vos fichiers entièrement dans votre navigateur. Vos images ne sont jamais téléchargées vers un serveur. C\'est particulièrement important pour les professionnels qui redimensionnent des photos de clients, des images médicales ou des documents confidentiels. L\'outil fonctionne hors ligne une fois la page chargée, ce qui le rend idéal pour une utilisation en déplacement ou dans des environnements sans accès Internet fiable.',
          },
          {
            heading: 'Options de format et de qualité de sortie',
            text: 'Après le redimensionnement, vous pouvez choisir votre format de sortie : JPEG, PNG ou WebP. Pour JPEG et WebP, un curseur de qualité vous permet de contrôler l\'équilibre entre taille de fichier et fidélité visuelle. La sortie en PNG est sans perte, préservant chaque pixel mais donnant des fichiers plus grands. Pour le web, JPEG ou WebP à 80-90% de qualité fournit généralement les meilleurs résultats. Un aperçu en direct vous montre exactement à quoi ressemblera l\'image redimensionnée avant le téléchargement.',
          },
        ],
        faq: [
          { question: 'Comment redimensionner une image en ligne ?', answer: 'Chargez votre image sur SlimPDF, entrez la largeur et la hauteur souhaitées en pixels (ou utilisez un préréglage de réseau social), choisissez votre format de sortie et cliquez sur Redimensionner. L\'image redimensionnée est générée instantanément dans votre navigateur et prête à être téléchargée.' },
          { question: 'Puis-je conserver le rapport d\'aspect lors du redimensionnement ?', answer: 'Oui. Le verrouillage du rapport d\'aspect est activé par défaut. Lorsque vous changez la largeur, la hauteur s\'ajuste automatiquement pour maintenir les proportions. Vous pouvez le déverrouiller pour définir des dimensions personnalisées librement.' },
          { question: 'Mon image est-elle téléchargée vers un serveur ?', answer: 'Non. SlimPDF redimensionne les images entièrement dans votre navigateur en utilisant l\'API Canvas. Vos fichiers ne quittent jamais votre appareil, garantissant 100% de confidentialité.' },
          { question: 'Quels formats de sortie sont supportés ?', answer: 'Vous pouvez exporter votre image redimensionnée en JPEG, PNG ou WebP. Pour JPEG et WebP, vous pouvez également ajuster la qualité de sortie.' },
          { question: 'Quelles sont les tailles des préréglages pour les réseaux sociaux ?', answer: 'SlimPDF inclut des préréglages pour Post Instagram (1080x1080), Story Instagram (1080x1920), Post Twitter (1200x675), En-tête Twitter (1500x500), Post Facebook (1200x630), Couverture Facebook (820x312), Post LinkedIn (1200x627) et Bannière LinkedIn (1584x396).' },
        ],
      },
      'convert-image': {
        heading: 'Tout ce que vous devez savoir sur la conversion de format d\'image',
        sections: [
          {
            heading: 'Comprendre les formats d\'image',
            text: 'Les différents formats d\'image servent différents objectifs. JPEG utilise la compression avec perte et est idéal pour les photographies et les images complexes où une légère perte de qualité est acceptable. PNG utilise la compression sans perte et prend en charge la transparence, ce qui le rend parfait pour les logos, icônes et graphiques. WebP est un format moderne qui offre à la fois la compression avec et sans perte avec des tailles de fichier plus petites que JPEG ou PNG. BMP est un format non compressé utilisé principalement dans les applications héritées.',
          },
          {
            heading: 'Quand convertir entre les formats',
            text: 'La conversion de format est nécessaire dans de nombreuses situations. Vous pourriez avoir besoin de convertir un PNG en JPEG pour réduire la taille du fichier pour un site web. WebP n\'est pas pris en charge par toutes les applications, donc la conversion en JPEG ou PNG assure une compatibilité plus large. La conversion de JPEG en PNG est utile lorsque vous devez ajouter une image à un design qui nécessite le support de la transparence. Les fichiers BMP provenant de systèmes anciens doivent souvent être convertis dans un format moderne pour le web ou l\'e-mail.',
          },
          {
            heading: 'Contrôle de qualité pour les formats avec perte',
            text: 'Lors de la conversion en JPEG ou WebP (formats avec perte), SlimPDF fournit un curseur de qualité qui vous permet de contrôler le compromis entre taille de fichier et qualité visuelle. Des paramètres de qualité plus élevés produisent des fichiers plus grands avec plus de détails, tandis que des paramètres plus bas créent des fichiers plus petits avec quelques artefacts visibles. Pour la plupart des conversions, une qualité de 80-90% fournit d\'excellents résultats. Les conversions en PNG et BMP sont sans perte — aucun curseur de qualité n\'est nécessaire car aucune donnée n\'est supprimée.',
          },
          {
            heading: 'Conversion par lots',
            text: 'SlimPDF prend en charge la conversion par lots, vous permettant de convertir plusieurs images dans le même format cible en une seule opération. C\'est particulièrement utile lorsque vous migrez une collection d\'images d\'un format à un autre, comme convertir un dossier entier de PNGs en JPEG pour l\'optimisation web ou convertir des images WebP en PNG pour la compatibilité avec des logiciels plus anciens.',
          },
          {
            heading: 'Confidentialité et traitement côté client',
            text: 'Toute la conversion de format se fait localement dans votre navigateur via l\'API Canvas. Vos images ne sont jamais téléchargées vers un serveur. Cette approche axée sur la confidentialité signifie que vous pouvez convertir en toute sécurité des photos sensibles, des graphiques propriétaires ou des documents confidentiels sans aucun risque d\'exposition des données. L\'outil fonctionne hors ligne une fois chargé et prend en charge un nombre illimité d\'images sans limites imposées par un serveur.',
          },
        ],
        faq: [
          { question: 'Quels formats d\'image puis-je convertir ?', answer: 'SlimPDF prend en charge la conversion entre les formats JPEG, PNG, WebP et BMP. Sélectionnez simplement votre format cible et l\'outil s\'occupe du reste. Tout le traitement se fait dans votre navigateur.' },
          { question: 'La conversion réduira-t-elle la qualité de mon image ?', answer: 'Pour les formats avec perte comme JPEG et WebP, vous pouvez contrôler la qualité avec un curseur. PNG et BMP sont sans perte, donc aucune qualité n\'est perdue lors de la conversion. Choisissez le format et le niveau de qualité qui correspondent le mieux à vos besoins.' },
          { question: 'Mes images sont-elles téléchargées vers un serveur ?', answer: 'Non. Toute la conversion d\'images est effectuée entièrement dans votre navigateur en utilisant l\'API Canvas. Vos fichiers ne quittent jamais votre appareil, garantissant une confidentialité et une sécurité totales.' },
          { question: 'Puis-je convertir plusieurs images à la fois ?', answer: 'Oui. Ajoutez autant d\'images que vous le souhaitez et convertissez-les toutes dans le format choisi en un lot. Téléchargez individuellement ou toutes en une fois.' },
          { question: 'Quel format dois-je choisir ?', answer: 'Utilisez JPEG pour les photographies et les images complexes (meilleure taille de fichier). Utilisez PNG pour les graphiques, logos et images nécessitant la transparence. Utilisez WebP pour l\'optimisation web moderne (fichiers les plus petits). Utilisez BMP uniquement pour la compatibilité avec les applications héritées.' },
        ],
      },
      'split-pdf': {
        heading: 'Tout ce que vous devez savoir sur la division de PDF',
        sections: [
          {
            heading: 'Comment fonctionne la division de PDF',
            text: 'L\'outil de division de PDF de SlimPDF vous permet d\'extraire des pages spécifiques ou des plages de pages d\'un document PDF. L\'outil lit votre PDF original, crée un nouveau document contenant uniquement les pages sélectionnées et produit un PDF propre et correctement formaté. Vous pouvez spécifier des pages individuelles (ex : 1, 3, 5), des plages (ex : 1-5), ou des combinaisons des deux (ex : 1-3, 7, 10-12). Le document original n\'est jamais modifié — vous obtenez toujours un nouveau fichier avec seulement les pages dont vous avez besoin.',
          },
          {
            heading: 'Cas d\'utilisation courants',
            text: 'La division de PDF est utile dans de nombreux scénarios professionnels et personnels. Vous pourriez avoir besoin d\'extraire un chapitre spécifique d\'un manuel, d\'isoler certaines pages d\'un contrat pour révision, de séparer un document numérisé multi-pages en sections individuelles, ou d\'extraire un reçu unique d\'un relevé consolidé. Au lieu d\'imprimer et de numériser à nouveau, SlimPDF vous permet de diviser des PDF en quelques secondes directement dans votre navigateur.',
          },
          {
            heading: 'Confidentialité et traitement côté client',
            text: 'Lorsque vous divisez un PDF avec SlimPDF, votre document ne quitte jamais votre appareil. L\'ensemble du processus s\'exécute localement dans votre navigateur grâce à la bibliothèque JavaScript pdf-lib. C\'est particulièrement important pour les documents sensibles comme les contrats juridiques, les dossiers médicaux, les relevés financiers ou les documents d\'identité personnels. Aucune donnée n\'est transmise à un serveur, et l\'outil fonctionne hors ligne une fois la page chargée.',
          },
          {
            heading: 'Comprendre la syntaxe des plages de pages',
            text: 'SlimPDF utilise une syntaxe de plage de pages flexible. Entrez des numéros de page individuels séparés par des virgules (1, 3, 5) pour extraire des pages spécifiques. Utilisez des tirets pour les plages (1-5 extrait les pages 1 à 5). Combinez librement les deux approches (1-3, 7, 10-12). Les pages sont numérotées à partir de 1. L\'outil valide votre saisie et vous avertit si des numéros de page dépassent le nombre total de pages du document.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'Avant de diviser, notez le nombre total de pages affiché par l\'outil pour référencer les bons numéros de page. Si vous devez diviser un grand document en plusieurs fichiers plus petits, exécutez l\'outil plusieurs fois avec différentes plages de pages. Pour les PDF protégés par mot de passe, retirez d\'abord la protection. Le PDF divisé conserve les dimensions, le contenu et la mise en forme des pages originales — rien n\'est altéré sauf les pages incluses.',
          },
        ],
        faq: [
          { question: 'Comment diviser un PDF en pages individuelles ?', answer: 'Téléchargez votre PDF sur SlimPDF, puis entrez les numéros ou plages de pages à extraire (ex : « 1-3, 5, 8-10 »). Cliquez sur Diviser et téléchargez le PDF résultant contenant uniquement vos pages sélectionnées. Tout se passe dans votre navigateur.' },
          { question: 'Puis-je extraire une seule page d\'un PDF ?', answer: 'Oui. Entrez simplement le numéro de la page souhaitée (ex : « 3 ») et l\'outil créera un nouveau PDF contenant uniquement cette page. Le fichier original n\'est pas modifié.' },
          { question: 'Mes fichiers sont-ils téléchargés sur un serveur ?', answer: 'Non. SlimPDF divise les PDF entièrement dans votre navigateur en utilisant JavaScript côté client. Vos fichiers ne quittent jamais votre appareil, garantissant une confidentialité et une sécurité totales.' },
          { question: 'Y a-t-il une limite au nombre de pages extractibles ?', answer: 'Il n\'y a pas de limite fixe. Vous pouvez extraire toute combinaison de pages de votre document. La seule contrainte est la mémoire disponible de votre appareil pour les très gros PDF.' },
          { question: 'La division affecte-t-elle la qualité du PDF ?', answer: 'Non. Les pages sont copiées exactement telles qu\'elles apparaissent dans le document original. Le contenu, la mise en forme, les polices et la résolution restent inchangés dans le PDF divisé.' },
        ],
      },
      'rotate-pdf': {
        heading: 'Tout ce que vous devez savoir sur la rotation de PDF',
        sections: [
          {
            heading: 'Comment fonctionne la rotation de PDF',
            text: 'Le rotateur de PDF de SlimPDF modifie la propriété de rotation de chaque page de votre document PDF. Vous pouvez faire pivoter toutes les pages en même temps ou cibler des pages spécifiques. L\'outil prend en charge trois options de rotation : 90 degrés dans le sens horaire, 90 degrés dans le sens antihoraire et 180 degrés. La rotation est appliquée à l\'orientation d\'affichage de la page sans altérer le contenu sous-jacent, garantissant une fidélité parfaite.',
          },
          {
            heading: 'Quand faut-il pivoter des PDF',
            text: 'Les documents numérisés se retrouvent souvent avec des pages mal orientées — à l\'envers, de côté ou avec des orientations mixtes dans le même fichier. Cela arrive fréquemment avec les scanners à plat, les numérisations par téléphone ou les documents numérisés en mode paysage. Pivoter ces pages rend le document lisible et professionnel sans avoir besoin de numériser à nouveau les originaux.',
          },
          {
            heading: 'Approche axée sur la confidentialité',
            text: 'Comme tous les outils SlimPDF, le rotateur de PDF traite vos fichiers entièrement dans votre navigateur. Vos documents ne sont jamais téléchargés vers un serveur. C\'est essentiel lorsque vous travaillez avec des matériaux sensibles comme des documents juridiques, des dossiers financiers ou des pièces d\'identité. L\'opération de rotation utilise la bibliothèque pdf-lib et s\'exécute localement dans la mémoire de votre appareil, sans aucune requête réseau.',
          },
          {
            heading: 'Rotation individuelle ou globale',
            text: 'SlimPDF vous offre la flexibilité de faire pivoter toutes les pages du document en même temps ou de pivoter des pages individuelles indépendamment. C\'est particulièrement utile pour les documents à orientation mixte — par exemple, un rapport où la plupart des pages sont en portrait mais quelques graphiques ou tableaux sont en paysage. Vous pouvez pivoter sélectivement uniquement les pages qui nécessitent une correction.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'Prévisualisez votre PDF avant de le pivoter pour identifier quelles pages nécessitent un ajustement et dans quelle direction. Si une page est à l\'envers, utilisez la rotation de 180 degrés. Si elle est de côté, utilisez 90 degrés dans le sens horaire ou antihoraire selon la direction. Pour les documents avec des problèmes d\'orientation constants (ex : toutes les pages numérisées de côté), l\'option « Tout pivoter » fait gagner du temps.',
          },
        ],
        faq: [
          { question: 'Comment faire pivoter une page PDF ?', answer: 'Téléchargez votre PDF sur SlimPDF, sélectionnez la direction de rotation (90° horaire, 90° antihoraire ou 180°) et cliquez sur le bouton de rotation. Vous pouvez pivoter toutes les pages en même temps ou individuellement. Téléchargez le PDF corrigé une fois terminé.' },
          { question: 'Puis-je pivoter uniquement certaines pages ?', answer: 'Oui. Après avoir téléchargé votre PDF, vous pouvez pivoter des pages individuelles dans différentes directions. C\'est utile pour les documents à orientation mixte où seules certaines pages nécessitent une correction.' },
          { question: 'Mes fichiers sont-ils sécurisés lors de la rotation ?', answer: 'Absolument. SlimPDF pivote les PDF entièrement dans votre navigateur en utilisant JavaScript côté client. Vos fichiers ne quittent jamais votre appareil et aucune donnée n\'est envoyée à un serveur.' },
          { question: 'La rotation altère-t-elle le contenu du PDF ?', answer: 'Non. La rotation modifie uniquement l\'orientation d\'affichage de la page. Le texte, les images, les polices et toute la mise en forme restent parfaitement intacts.' },
          { question: 'Puis-je pivoter un PDF protégé par mot de passe ?', answer: 'Les PDF protégés doivent d\'abord être déverrouillés avant de pouvoir être modifiés. Retirez la protection, effectuez la rotation, puis réappliquez la protection si nécessaire.' },
        ],
      },
      'delete-pages': {
        heading: 'Tout ce que vous devez savoir sur la suppression de pages PDF',
        sections: [
          {
            heading: 'Comment fonctionne la suppression de pages',
            text: 'L\'outil de suppression de pages de SlimPDF vous permet de retirer des pages indésirables d\'un document PDF. L\'outil affiche un aperçu de chaque page, vous permettant de sélectionner visuellement les pages à supprimer. Un nouveau PDF est ensuite créé contenant uniquement les pages que vous souhaitez conserver. Le document original reste intact — vous téléchargez toujours une copie modifiée, jamais le fichier source.',
          },
          {
            heading: 'Quand supprimer des pages d\'un PDF',
            text: 'La suppression de pages est nécessaire dans de nombreuses situations. Vous pourriez avoir un document numérisé avec des pages blanches à retirer, un rapport avec des annexes inutiles, un formulaire avec des pages d\'instructions que vous ne souhaitez pas transmettre, ou un fichier PDF contenant des pages dupliquées. Cette fonctionnalité est essentielle pour les professionnels qui préparent des documents pour des clients, des tribunaux ou des organismes réglementaires.',
          },
          {
            heading: 'Confidentialité garantie',
            text: 'La suppression de pages s\'effectue entièrement dans votre navigateur grâce à la bibliothèque pdf-lib. Vos documents ne sont jamais envoyés à un serveur externe. C\'est un avantage majeur pour les avocats, les médecins, les comptables et tous les professionnels qui manipulent des documents confidentiels. Vous pouvez supprimer des pages en toute sécurité sans risque de fuite de données, même sans connexion Internet.',
          },
          {
            heading: 'Sélection visuelle des pages',
            text: 'SlimPDF affiche un aperçu miniature de chaque page du document, ce qui facilite l\'identification des pages à supprimer. Cliquez sur les pages que vous souhaitez retirer — elles seront mises en surbrillance. Cette approche visuelle est beaucoup plus intuitive que la saisie manuelle de numéros de page et réduit le risque d\'erreur, surtout pour les documents longs.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'Vérifiez attentivement les aperçus avant de confirmer la suppression. Pour les documents volumineux, prenez le temps de parcourir toutes les pages. Si vous devez conserver seulement quelques pages d\'un long document, il peut être plus efficace d\'utiliser l\'outil de division de PDF plutôt que de supprimer de nombreuses pages une par une. N\'oubliez pas que l\'opération crée un nouveau fichier — votre document original reste inchangé.',
          },
        ],
        faq: [
          { question: 'Comment supprimer des pages d\'un PDF ?', answer: 'Téléchargez votre PDF sur SlimPDF, sélectionnez visuellement les pages à supprimer en cliquant dessus, puis cliquez sur le bouton de suppression. Un nouveau PDF sans les pages sélectionnées sera généré et prêt à télécharger.' },
          { question: 'Le document original est-il modifié ?', answer: 'Non. SlimPDF crée toujours une copie modifiée de votre document. Le fichier original reste intact sur votre appareil. Vous pouvez ainsi travailler en toute confiance.' },
          { question: 'Mes fichiers restent-ils privés ?', answer: 'Oui. Tout le traitement s\'effectue localement dans votre navigateur. Aucun fichier n\'est transmis à un serveur. SlimPDF fonctionne même hors ligne une fois la page chargée.' },
          { question: 'Puis-je supprimer plusieurs pages à la fois ?', answer: 'Oui. Sélectionnez autant de pages que vous le souhaitez en cliquant dessus. Toutes les pages sélectionnées seront retirées en une seule opération pour créer le nouveau PDF.' },
          { question: 'Y a-t-il une limite de taille de fichier ?', answer: 'Il n\'y a pas de limite imposée par le serveur puisque tout est traité localement. La seule contrainte est la mémoire disponible de votre navigateur. La plupart des documents de taille courante sont traités sans problème.' },
        ],
      },
      'organize-pdf': {
        heading: 'Tout ce que vous devez savoir sur la réorganisation de pages PDF',
        sections: [
          {
            heading: 'Comment fonctionne la réorganisation de PDF',
            text: 'L\'outil de réorganisation de PDF de SlimPDF vous permet de modifier l\'ordre des pages dans un document PDF par simple glisser-déposer. L\'interface affiche un aperçu miniature de chaque page que vous pouvez déplacer librement pour créer l\'arrangement souhaité. Une fois satisfait de l\'ordre, l\'outil génère un nouveau PDF avec les pages dans leur nouvelle séquence, en utilisant la bibliothèque pdf-lib pour une reconstruction fidèle.',
          },
          {
            heading: 'Cas d\'utilisation de la réorganisation',
            text: 'La réorganisation de pages est courante dans de nombreux contextes professionnels. Vous pourriez avoir numérisé des pages dans le mauvais ordre, ou un rapport nécessite que les sections soient présentées différemment pour un public spécifique. Les enseignants réorganisent des supports de cours, les avocats réordonnent des pièces justificatives, et les designers ajustent l\'ordre des planches de présentation. Cette fonctionnalité transforme un processus autrement fastidieux en une opération simple et rapide.',
          },
          {
            heading: 'Interface glisser-déposer intuitive',
            text: 'L\'interface de réorganisation de SlimPDF utilise un système de glisser-déposer naturel et réactif. Chaque page est affichée sous forme de miniature avec son numéro de page. Il vous suffit de cliquer sur une page et de la faire glisser vers sa nouvelle position. L\'aperçu se met à jour en temps réel, vous permettant de voir immédiatement le résultat de chaque déplacement. Cette approche visuelle est bien plus intuitive que la saisie de numéros de page.',
          },
          {
            heading: 'Traitement 100% local',
            text: 'Comme tous les outils SlimPDF, la réorganisation de PDF s\'effectue entièrement dans votre navigateur. Vos documents ne sont jamais téléchargés vers un serveur. C\'est crucial pour les documents confidentiels, les contrats en cours de négociation ou les dossiers contenant des informations personnelles. La bibliothèque pdf-lib reconstruit le PDF localement, préservant toutes les métadonnées et la qualité du document original.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'Pour les documents longs, prenez le temps de planifier l\'ordre souhaité avant de commencer à déplacer les pages. Si plusieurs pages doivent être déplacées vers la même zone, déplacez-les une par une en commençant par la dernière pour éviter de perturber les positions déjà ajustées. Vérifiez l\'aperçu final avant de télécharger pour vous assurer que toutes les pages sont dans le bon ordre.',
          },
        ],
        faq: [
          { question: 'Comment réorganiser les pages d\'un PDF ?', answer: 'Téléchargez votre PDF sur SlimPDF, utilisez le glisser-déposer pour déplacer les pages dans l\'ordre souhaité, puis cliquez sur le bouton pour générer le nouveau PDF. L\'opération est instantanée et tout se passe dans votre navigateur.' },
          { question: 'L\'ordre des signets est-il mis à jour ?', answer: 'La réorganisation modifie l\'ordre physique des pages dans le document. Les signets et liens internes existants peuvent nécessiter un ajustement manuel après la réorganisation pour refléter le nouvel ordre.' },
          { question: 'Puis-je annuler un déplacement ?', answer: 'Oui. Vous pouvez continuer à déplacer les pages jusqu\'à ce que vous soyez satisfait de l\'arrangement. Le nouveau PDF n\'est généré que lorsque vous cliquez sur le bouton de confirmation.' },
          { question: 'Mes fichiers sont-ils sécurisés ?', answer: 'Absolument. Tout le traitement s\'effectue localement dans votre navigateur. Aucun fichier n\'est envoyé à un serveur. Vos documents restent entièrement privés et sécurisés.' },
          { question: 'Y a-t-il une limite au nombre de pages ?', answer: 'Il n\'y a pas de limite fixe. Cependant, les documents très volumineux (centaines de pages) peuvent être plus lents à afficher et à manipuler en raison des limitations de mémoire du navigateur.' },
        ],
      },
      'watermark-pdf': {
        heading: 'Tout ce que vous devez savoir sur le filigrane de PDF',
        sections: [
          {
            heading: 'Comment fonctionne le filigrane de PDF',
            text: 'L\'outil de filigrane de SlimPDF ajoute un texte ou une image en superposition sur chaque page de votre document PDF. Le filigrane est appliqué avec une transparence configurable, ce qui permet au contenu sous-jacent de rester lisible. Vous pouvez personnaliser le texte, la taille, la couleur, l\'opacité, la position et l\'angle de rotation du filigrane. L\'outil utilise la bibliothèque pdf-lib pour intégrer le filigrane directement dans la structure du PDF.',
          },
          {
            heading: 'Pourquoi ajouter un filigrane',
            text: 'Les filigranes servent plusieurs objectifs importants. Ils protègent la propriété intellectuelle en marquant les documents comme confidentiels ou en identifiant leur propriétaire. Les mentions « BROUILLON », « CONFIDENTIEL » ou « NE PAS DIFFUSER » préviennent la distribution non autorisée. Les photographes et designers utilisent des filigranes pour protéger leurs œuvres dans les aperçus envoyés aux clients. Les entreprises marquent les documents internes pour les distinguer des versions officielles.',
          },
          {
            heading: 'Options de personnalisation',
            text: 'SlimPDF offre de nombreuses options de personnalisation pour vos filigranes. Choisissez entre un filigrane textuel avec votre propre message ou une image. Ajustez la taille de la police, la couleur du texte et le niveau d\'opacité (de presque invisible à pleinement opaque). Contrôlez l\'angle de rotation pour un filigrane diagonal classique ou horizontal. Positionnez le filigrane au centre, en haut, en bas ou dans un coin de chaque page.',
          },
          {
            heading: 'Confidentialité et sécurité',
            text: 'L\'ajout de filigrane se fait entièrement dans votre navigateur. Vos documents ne sont jamais envoyés à un serveur externe. C\'est essentiel lorsque vous ajoutez des mentions de confidentialité à des documents sensibles — il serait paradoxal de télécharger un document confidentiel sur un serveur tiers pour y ajouter un filigrane « CONFIDENTIEL ». Avec SlimPDF, tout reste local et sécurisé.',
          },
          {
            heading: 'Conseils pour un filigrane efficace',
            text: 'Pour un filigrane professionnel, utilisez une opacité de 15-30% — suffisamment visible pour être remarqué mais pas au point de gêner la lecture. Un angle de 45 degrés est le plus courant pour les filigranes textuels. Utilisez une taille de police suffisamment grande pour couvrir la page mais pas trop imposante. Prévisualisez le résultat avant de télécharger pour vous assurer que le filigrane est bien positionné et lisible.',
          },
        ],
        faq: [
          { question: 'Comment ajouter un filigrane à un PDF ?', answer: 'Téléchargez votre PDF sur SlimPDF, saisissez le texte du filigrane ou choisissez une image, configurez l\'opacité, la taille, la couleur et la position, puis cliquez pour appliquer. Le PDF filigrané sera prêt à télécharger en quelques secondes.' },
          { question: 'Puis-je personnaliser l\'apparence du filigrane ?', answer: 'Oui. Vous pouvez ajuster le texte, la taille, la couleur, l\'opacité, l\'angle de rotation et la position du filigrane. Ces options vous permettent de créer un filigrane qui correspond exactement à vos besoins.' },
          { question: 'Le filigrane est-il appliqué à toutes les pages ?', answer: 'Oui, par défaut le filigrane est appliqué à chaque page du document pour une protection uniforme. Cela garantit que toutes les pages sont marquées de manière cohérente.' },
          { question: 'Mes documents restent-ils privés ?', answer: 'Absolument. Tout le traitement est effectué localement dans votre navigateur. Aucun fichier n\'est envoyé à un serveur. Vos documents confidentiels restent entièrement sécurisés.' },
          { question: 'Le filigrane peut-il être retiré après application ?', answer: 'Une fois le filigrane intégré dans le PDF, il fait partie du document. Il est difficile à retirer sans outils spécialisés, ce qui est l\'objectif d\'un filigrane de protection. Conservez toujours une copie de l\'original sans filigrane.' },
        ],
      },
      'crop-pdf': {
        heading: 'Tout ce que vous devez savoir sur le recadrage de PDF',
        sections: [
          {
            heading: 'Comment fonctionne le recadrage de PDF',
            text: 'L\'outil de recadrage de PDF de SlimPDF modifie la zone visible de chaque page en ajustant les marges du document. Vous définissez les marges à recadrer en haut, en bas, à gauche et à droite, et l\'outil modifie le cadre de recadrage (CropBox) du PDF. Le contenu en dehors de cette zone n\'est plus affiché, bien qu\'il reste techniquement dans le fichier. Cette opération est réalisée localement via la bibliothèque pdf-lib.',
          },
          {
            heading: 'Pourquoi recadrer un PDF',
            text: 'Le recadrage est utile pour retirer les marges excessives d\'un document, éliminer les en-têtes ou pieds de page indésirables, ajuster la zone d\'impression, ou isoler une partie spécifique du contenu. Les chercheurs recadrent souvent des articles académiques pour retirer les numéros de page et les en-têtes de revue. Les professionnels recadrent des documents numérisés pour éliminer les bords noirs ou les zones vides laissées par le scanner.',
          },
          {
            heading: 'Recadrage uniforme ou par page',
            text: 'SlimPDF vous permet d\'appliquer le même recadrage à toutes les pages ou de recadrer des pages individuellement. Le recadrage uniforme est idéal lorsque toutes les pages ont les mêmes marges à retirer (par exemple, des documents numérisés avec des bordures noires constantes). Le recadrage par page est utile lorsque les zones à recadrer varient d\'une page à l\'autre, comme dans un document avec des mises en page différentes.',
          },
          {
            heading: 'Confidentialité totale',
            text: 'Le recadrage de PDF s\'effectue entièrement dans votre navigateur. Aucun document n\'est envoyé vers un serveur externe. C\'est particulièrement important pour les documents contenant des informations sensibles. Que vous recadriez des contrats, des rapports financiers ou des documents médicaux, vos fichiers restent 100% privés sur votre appareil. L\'outil fonctionne même sans connexion Internet une fois la page chargée.',
          },
          {
            heading: 'Conseils pour un recadrage précis',
            text: 'Mesurez les marges que vous souhaitez retirer en prévisualisant le document. Commencez avec de petites valeurs et augmentez progressivement pour éviter de couper du contenu important. N\'oubliez pas que le contenu recadré reste dans le fichier — si la confidentialité est un enjeu, le recadrage seul ne supprime pas les données. Pour les documents numérisés, un recadrage de 5-10 mm sur chaque bord suffit généralement à éliminer les bordures du scanner.',
          },
        ],
        faq: [
          { question: 'Comment recadrer un PDF ?', answer: 'Téléchargez votre PDF sur SlimPDF, définissez les marges à recadrer (haut, bas, gauche, droite) en millimètres ou en points, puis appliquez le recadrage. Le PDF recadré sera prêt à télécharger immédiatement.' },
          { question: 'Le recadrage supprime-t-il définitivement le contenu ?', answer: 'Non. Le recadrage modifie la zone d\'affichage visible (CropBox) mais le contenu original reste dans le fichier. Pour supprimer définitivement du contenu, des outils d\'édition PDF plus avancés sont nécessaires.' },
          { question: 'Puis-je recadrer des pages individuellement ?', answer: 'Oui. Vous pouvez appliquer un recadrage uniforme à toutes les pages ou ajuster les marges de chaque page individuellement, selon vos besoins spécifiques.' },
          { question: 'Mes fichiers sont-ils sécurisés ?', answer: 'Oui. Tout le traitement se fait localement dans votre navigateur via la bibliothèque pdf-lib. Aucun fichier n\'est transmis à un serveur. Vos documents restent entièrement privés.' },
          { question: 'Puis-je annuler un recadrage ?', answer: 'Le fichier original n\'est jamais modifié — vous téléchargez toujours une nouvelle copie recadrée. Si le résultat ne vous convient pas, rechargez simplement l\'original et ajustez les paramètres de recadrage.' },
        ],
      },
      'sign-pdf': {
        heading: 'Tout ce que vous devez savoir sur la signature de PDF',
        sections: [
          {
            heading: 'Comment fonctionne la signature de PDF',
            text: 'L\'outil de signature de PDF de SlimPDF vous permet d\'ajouter votre signature à n\'importe quel document PDF. Vous pouvez dessiner votre signature à la main avec la souris ou un écran tactile, saisir votre nom pour générer une signature typographique, ou télécharger une image de votre signature. La signature est ensuite positionnée sur la page de votre choix à l\'emplacement exact que vous sélectionnez. L\'outil utilise pdf-lib pour intégrer la signature dans le document.',
          },
          {
            heading: 'Cas d\'utilisation de la signature électronique',
            text: 'La signature de PDF est devenue incontournable dans le monde professionnel numérique. Contrats, baux, formulaires administratifs, autorisations parentales, documents RH, devis et accusés de réception — tous ces documents nécessitent régulièrement une signature. Au lieu d\'imprimer, signer manuellement et numériser, SlimPDF vous permet de signer directement dans votre navigateur, économisant du temps, du papier et de l\'encre.',
          },
          {
            heading: 'Trois méthodes de signature',
            text: 'SlimPDF propose trois façons de créer votre signature. La méthode « dessiner » vous permet de tracer votre signature à main levée avec la souris, le trackpad ou un doigt sur écran tactile. La méthode « saisir » génère une signature élégante à partir de votre nom tapé au clavier, avec plusieurs styles de police disponibles. La méthode « image » vous permet d\'utiliser une photo ou un scan de votre signature réelle pour un résultat parfaitement authentique.',
          },
          {
            heading: 'Confidentialité de vos signatures',
            text: 'Votre signature est une donnée personnelle sensible. Avec SlimPDF, elle ne quitte jamais votre appareil. Contrairement aux services de signature en ligne qui stockent vos documents et signatures sur leurs serveurs, SlimPDF traite tout localement dans votre navigateur. Aucune inscription n\'est requise, aucun compte n\'est créé, et aucune donnée n\'est collectée. C\'est la méthode la plus sécurisée pour signer des documents en ligne.',
          },
          {
            heading: 'Conseils pour une signature professionnelle',
            text: 'Pour un résultat professionnel, dessinez votre signature lentement et avec assurance. Utilisez un appareil avec écran tactile pour un tracé plus naturel si possible. Positionnez la signature dans la zone prévue à cet effet sur le document. Ajustez la taille de la signature pour qu\'elle soit proportionnelle au champ de signature. N\'oubliez pas que cette signature est visuelle — pour une signature électronique juridiquement contraignante, consultez les exigences légales de votre juridiction.',
          },
        ],
        faq: [
          { question: 'Comment signer un PDF en ligne ?', answer: 'Téléchargez votre PDF sur SlimPDF, choisissez votre méthode de signature (dessiner, saisir ou image), créez votre signature, positionnez-la sur le document et téléchargez le PDF signé. Tout se fait dans votre navigateur en quelques secondes.' },
          { question: 'Ma signature est-elle juridiquement valable ?', answer: 'SlimPDF ajoute une signature visuelle à votre PDF. La validité juridique dépend des lois de votre pays et du contexte. Pour de nombreux documents courants, une signature visuelle est acceptée. Pour les actes juridiques formels, vérifiez les exigences spécifiques.' },
          { question: 'Ma signature est-elle stockée quelque part ?', answer: 'Non. Votre signature n\'est jamais envoyée à un serveur ni stockée en dehors de votre navigateur. SlimPDF traite tout localement, garantissant une confidentialité totale de cette donnée personnelle sensible.' },
          { question: 'Puis-je signer plusieurs pages ?', answer: 'Vous pouvez ajouter votre signature à la page de votre choix. Si vous devez signer plusieurs pages, vous pouvez positionner la signature sur chaque page individuellement.' },
          { question: 'Quels types de fichiers de signature sont acceptés ?', answer: 'Pour la méthode image, vous pouvez télécharger des fichiers PNG, JPEG ou WebP de votre signature. Les images avec fond transparent (PNG) donnent les meilleurs résultats car la signature s\'intègre naturellement au document.' },
        ],
      },
      'pdf-to-images': {
        heading: 'Tout ce que vous devez savoir sur la conversion PDF en images',
        sections: [
          {
            heading: 'Comment fonctionne la conversion PDF en images',
            text: 'L\'outil de conversion PDF en images de SlimPDF transforme chaque page de votre document PDF en une image individuelle. L\'outil utilise un moteur de rendu PDF dans le navigateur pour dessiner chaque page sur un canvas HTML5, puis exporte le résultat dans le format d\'image de votre choix (JPEG, PNG ou WebP). La résolution est configurable pour obtenir le niveau de détail souhaité, des miniatures basse résolution aux images haute qualité pour l\'impression.',
          },
          {
            heading: 'Pourquoi convertir un PDF en images',
            text: 'La conversion de PDF en images est utile dans de nombreuses situations. Vous pourriez avoir besoin d\'intégrer des pages PDF dans une présentation PowerPoint, publier des pages sur les réseaux sociaux, créer des miniatures pour un site web, ou partager un document avec quelqu\'un qui n\'a pas de lecteur PDF. Les images sont universellement supportées sur toutes les plateformes et applications, ce qui en fait le format le plus compatible pour le partage visuel.',
          },
          {
            heading: 'Options de format et de qualité',
            text: 'SlimPDF propose trois formats de sortie. PNG offre une qualité sans perte idéale pour les documents textuels et les graphiques nets. JPEG produit des fichiers plus compacts, parfaits pour les pages contenant des photographies. WebP combine le meilleur des deux avec des fichiers plus petits et une qualité élevée. Un curseur de qualité vous permet d\'ajuster le compromis entre taille de fichier et fidélité visuelle pour JPEG et WebP.',
          },
          {
            heading: 'Confidentialité et traitement local',
            text: 'La conversion PDF en images s\'effectue entièrement dans votre navigateur. Vos documents ne sont jamais envoyés à un serveur. C\'est particulièrement important pour les documents sensibles comme les relevés bancaires, les rapports médicaux ou les contrats. Le moteur de rendu fonctionne localement et l\'outil est utilisable même hors ligne une fois la page chargée.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'Pour les documents destinés au web ou aux réseaux sociaux, une résolution de 150 DPI suffit généralement. Pour l\'impression, optez pour 300 DPI ou plus. Choisissez PNG pour les documents avec beaucoup de texte et de lignes nettes, JPEG pour les pages riches en photos. Utilisez le téléchargement par lot pour récupérer toutes les images en une seule fois si votre PDF contient de nombreuses pages.',
          },
        ],
        faq: [
          { question: 'Comment convertir un PDF en images ?', answer: 'Téléchargez votre PDF sur SlimPDF, choisissez le format de sortie (JPEG, PNG ou WebP), ajustez la qualité si nécessaire, puis cliquez sur Convertir. Chaque page sera transformée en une image individuelle que vous pourrez télécharger.' },
          { question: 'Quelle résolution choisir ?', answer: 'Pour le web et les réseaux sociaux, 150 DPI est suffisant. Pour l\'impression, utilisez 300 DPI ou plus. Une résolution plus élevée produit des images plus détaillées mais des fichiers plus volumineux.' },
          { question: 'Mes fichiers sont-ils envoyés sur un serveur ?', answer: 'Non. Toute la conversion est effectuée localement dans votre navigateur. Vos PDF ne quittent jamais votre appareil, garantissant une confidentialité et une sécurité totales.' },
          { question: 'Puis-je convertir un PDF de plusieurs pages ?', answer: 'Oui. Chaque page du PDF est convertie en une image séparée. Vous pouvez télécharger les images individuellement ou toutes en une fois.' },
          { question: 'Quel format d\'image choisir ?', answer: 'PNG pour les documents textuels (qualité sans perte, texte net). JPEG pour les pages avec photos (fichiers plus compacts). WebP pour le meilleur compromis taille/qualité pour le web moderne.' },
        ],
      },
      'images-to-pdf': {
        heading: 'Tout ce que vous devez savoir sur la conversion d\'images en PDF',
        sections: [
          {
            heading: 'Comment fonctionne la conversion images en PDF',
            text: 'L\'outil de conversion d\'images en PDF de SlimPDF rassemble vos images et les intègre dans un document PDF unique. Chaque image est placée sur une page séparée, dimensionnée pour s\'adapter aux dimensions de la page. L\'outil prend en charge les formats JPEG, PNG et WebP. Vous pouvez réorganiser l\'ordre des images avant la conversion pour contrôler la séquence des pages dans le PDF final. La bibliothèque pdf-lib est utilisée pour construire le document PDF localement.',
          },
          {
            heading: 'Cas d\'utilisation courants',
            text: 'La conversion d\'images en PDF est courante dans de nombreux contextes. Les photographes créent des portfolios PDF à partir de leurs photos. Les étudiants compilent des photos de notes manuscrites en un seul document organisé. Les professionnels assemblent des photos de reçus ou de documents pour la comptabilité. Les agents immobiliers combinent des photos de propriétés en un dossier PDF. Les artistes créent des lookbooks ou des catalogues à partir de leurs œuvres.',
          },
          {
            heading: 'Ordre et organisation des images',
            text: 'SlimPDF vous permet de contrôler l\'ordre des images dans le PDF final. Après avoir ajouté vos images, vous pouvez les réorganiser par glisser-déposer pour définir la séquence des pages. C\'est essentiel lorsque l\'ordre des pages a une importance, comme pour un portfolio chronologique, un rapport photographique séquentiel ou des notes de cours dans le bon ordre. L\'aperçu vous montre l\'arrangement final avant la création du PDF.',
          },
          {
            heading: 'Confidentialité et traitement local',
            text: 'La conversion d\'images en PDF est traitée entièrement dans votre navigateur grâce à la bibliothèque pdf-lib. Vos images ne sont jamais envoyées à un serveur externe. C\'est crucial pour les photos personnelles, les documents confidentiels numérisés ou les images propriétaires. Aucune inscription n\'est requise et l\'outil fonctionne hors ligne une fois la page chargée, offrant une confidentialité maximale.',
          },
          {
            heading: 'Conseils pour de meilleurs résultats',
            text: 'Pour un PDF de qualité optimale, utilisez des images haute résolution. Les images JPEG avec une compression excessive produiront des pages PDF de qualité médiocre. Nommez vos fichiers de manière séquentielle (01.jpg, 02.jpg, etc.) avant de les ajouter pour faciliter l\'organisation. Vérifiez l\'orientation de chaque image avant la conversion — pivoter les images dans le mauvais sens est plus facile avant qu\'après la création du PDF.',
          },
        ],
        faq: [
          { question: 'Comment convertir des images en PDF ?', answer: 'Ajoutez vos images sur SlimPDF (JPEG, PNG ou WebP), réorganisez-les dans l\'ordre souhaité si nécessaire, puis cliquez sur Convertir. Un document PDF sera créé avec chaque image sur une page séparée, prêt à télécharger.' },
          { question: 'Combien d\'images puis-je combiner ?', answer: 'Il n\'y a pas de limite fixe au nombre d\'images. La seule contrainte est la mémoire de votre navigateur. La plupart des collections de taille courante (dizaines voire centaines d\'images) sont traitées sans problème.' },
          { question: 'Puis-je changer l\'ordre des images ?', answer: 'Oui. Utilisez le glisser-déposer pour réorganiser les images dans l\'ordre souhaité avant de créer le PDF. L\'ordre des images détermine l\'ordre des pages dans le document final.' },
          { question: 'Mes images sont-elles envoyées sur un serveur ?', answer: 'Non. Tout le traitement est effectué localement dans votre navigateur. Vos images ne quittent jamais votre appareil. SlimPDF garantit une confidentialité totale.' },
          { question: 'Quels formats d\'image sont acceptés ?', answer: 'SlimPDF accepte les images au format JPEG, PNG et WebP. Ces trois formats couvrent la grande majorité des images que vous rencontrerez au quotidien.' },
        ],
      },
      'protect-pdf': {
        heading: 'Tout ce que vous devez savoir sur la protection de PDF',
        sections: [
          {
            heading: 'Comment fonctionne la protection de PDF',
            text: 'L\'outil de protection de PDF de SlimPDF ajoute un chiffrement par mot de passe à votre document PDF. Lorsqu\'un mot de passe est défini, le document est chiffré et ne peut être ouvert qu\'en saisissant le mot de passe correct. L\'outil utilise la bibliothèque pdf-lib pour appliquer le chiffrement directement dans la structure du fichier PDF. Le niveau de chiffrement garantit que le contenu est illisible sans le mot de passe.',
          },
          {
            heading: 'Pourquoi protéger un PDF par mot de passe',
            text: 'La protection par mot de passe est essentielle pour les documents contenant des informations sensibles. Les rapports financiers, les dossiers médicaux, les contrats confidentiels, les documents d\'identité, les relevés bancaires et les données personnelles doivent être protégés lorsqu\'ils sont partagés par e-mail ou stockés dans le cloud. Un PDF protégé garantit que seules les personnes autorisées peuvent accéder au contenu, même si le fichier tombe entre de mauvaises mains.',
          },
          {
            heading: 'Choisir un mot de passe sécurisé',
            text: 'La sécurité de votre PDF dépend de la force de votre mot de passe. Utilisez au moins 8 caractères combinant lettres majuscules et minuscules, chiffres et caractères spéciaux. Évitez les mots du dictionnaire, les dates de naissance ou les séquences évidentes comme « 123456 ». Un mot de passe fort comme « Kx#9mP2$vL » est beaucoup plus difficile à deviner qu\'un mot simple. Notez votre mot de passe dans un endroit sûr — si vous l\'oubliez, le document sera inaccessible.',
          },
          {
            heading: 'Confidentialité maximale du processus',
            text: 'Le chiffrement de votre PDF s\'effectue entièrement dans votre navigateur. Votre document et votre mot de passe ne sont jamais envoyés à un serveur. C\'est un avantage majeur par rapport aux services en ligne de protection de PDF qui vous demandent de télécharger vos documents sensibles — justement ceux que vous souhaitez protéger — sur leurs serveurs. Avec SlimPDF, le processus est 100% local et sécurisé.',
          },
          {
            heading: 'Conseils pour la protection de documents',
            text: 'Protégez systématiquement les PDF contenant des données personnelles ou financières avant de les envoyer par e-mail. Communiquez le mot de passe par un canal différent de celui utilisé pour envoyer le document (par exemple, envoyez le PDF par e-mail et le mot de passe par SMS). Conservez une copie non protégée dans un endroit sécurisé au cas où vous oublieriez le mot de passe. Testez toujours le PDF protégé en l\'ouvrant avant de l\'envoyer au destinataire.',
          },
        ],
        faq: [
          { question: 'Comment protéger un PDF par mot de passe ?', answer: 'Téléchargez votre PDF sur SlimPDF, saisissez le mot de passe souhaité, confirmez-le, puis cliquez sur Protéger. Le PDF chiffré sera prêt à télécharger. Quiconque ouvrira le fichier devra saisir le mot de passe.' },
          { question: 'Quel niveau de chiffrement est utilisé ?', answer: 'SlimPDF utilise le chiffrement standard PDF pour protéger vos documents. Le contenu est rendu illisible sans le mot de passe correct, offrant une protection efficace pour la plupart des usages courants.' },
          { question: 'Mes fichiers sont-ils envoyés sur un serveur ?', answer: 'Non. Le chiffrement est effectué entièrement dans votre navigateur. Ni votre document ni votre mot de passe ne sont transmis à un serveur. C\'est la méthode la plus sécurisée pour protéger vos PDF.' },
          { question: 'Que se passe-t-il si j\'oublie le mot de passe ?', answer: 'Si vous oubliez le mot de passe, le document protégé sera inaccessible. SlimPDF ne stocke pas vos mots de passe. Conservez toujours une copie non protégée dans un endroit sûr et notez votre mot de passe.' },
          { question: 'Puis-je protéger plusieurs PDF à la fois ?', answer: 'L\'outil traite un PDF à la fois pour garantir la sécurité du processus. Vous pouvez protéger plusieurs documents en répétant l\'opération pour chaque fichier avec le même ou différents mots de passe.' },
        ],
      },
    },
  },
};

export function getDictionary(locale: Locale): SiteTranslations {
  const dict = dictionaries[locale] || dictionaries.en;
  // Merge editorial with EN fallback for missing entries
  if (locale !== 'en') {
    dict.editorial = { ...dictionaries.en.editorial, ...dict.editorial };
  }
  return dict;
}
