import type { Locale } from './config';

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
  };
  tools: {
    'compress-pdf': ToolTranslations;
    'merge-pdf': MergeToolTranslations;
    'compress-image': CompressImageTranslations;
    'resize-image': ResizeImageTranslations;
    'convert-image': ConvertImageTranslations;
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
  },
};

export function getDictionary(locale: Locale): SiteTranslations {
  return dictionaries[locale] || dictionaries.en;
}
