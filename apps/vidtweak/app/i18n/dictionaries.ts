import type { Locale } from './config';

export interface ToolTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  privacyNote: string;
  processBtn: string;
  processing: string;
  downloadBtn: string;
  errorInvalid: string;
  errorFailed: string;
  complete: string;
  startOver: string;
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
    editTools: string;
    convertTools: string;
    audioTools: string;
  };
  tools: Record<string, ToolTranslations>;
}

const dictionaries: Record<Locale, SiteTranslations> = {
  // ---------------------------------------------------------------------------
  // ENGLISH
  // ---------------------------------------------------------------------------
  en: {
    site: {
      title: 'VidTweak — Free Online Video Tools',
      description:
        'Compress, convert, trim, crop, merge, speed up, rotate, and extract audio from videos — all free, all in your browser. No upload required.',
      heroTitle1: 'Free Online Video Tools',
      heroTitle2: 'No Upload, 100% Private',
      heroSubtitle:
        'Compress, convert, trim, merge, and edit videos directly in your browser. Your files never leave your device — fast, free, and completely private.',
      privacyBadge:
        'All processing happens in your browser — files never leave your device',
      useTool: 'Use tool',
      privacyFooter: 'Your files never leave your browser',
      copyright: 'VidTweak. All rights reserved.',
      editTools: 'Editing Tools',
      convertTools: 'Convert & Extract',
      audioTools: 'Audio Tools',
    },
    tools: {
      compress: {
        title: 'Compress Video',
        description:
          'Reduce video file size while maintaining quality. Perfect for sharing and uploading.',
        metaTitle: 'Compress Video Online — Reduce Video Size Free | VidTweak',
        metaDescription:
          'Compress videos for free in your browser. Reduce MP4, WebM, and MOV file sizes without losing quality. No upload — 100% private.',
        metaKeywords: [
          'compress video',
          'reduce video size',
          'video compressor online',
          'shrink video',
          'free video compressor',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Compress Video',
        processing: 'Compressing...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to compress video. Please try again.',
        complete: 'Compression Complete!',
        startOver: 'Start Over',
      },
      convert: {
        title: 'Convert Video',
        description:
          'Convert videos between popular formats like MP4, WebM, MOV, and AVI.',
        metaTitle:
          'Convert Video Online Free — MP4, WebM, MOV Converter | VidTweak',
        metaDescription:
          'Convert video files between MP4, WebM, MOV, and AVI formats for free. Browser-based, no upload required. Fast and private.',
        metaKeywords: [
          'convert video',
          'video converter online',
          'mp4 to webm',
          'video format converter',
          'free video converter',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Convert Video',
        processing: 'Converting...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to convert video. Please try again.',
        complete: 'Conversion Complete!',
        startOver: 'Start Over',
      },
      merge: {
        title: 'Merge Videos',
        description:
          'Combine multiple video clips into a single file quickly and easily.',
        metaTitle:
          'Merge Videos Online Free — Combine Video Clips | VidTweak',
        metaDescription:
          'Merge and combine multiple videos into one file for free. Works in your browser — no upload, no watermark. Private and fast.',
        metaKeywords: [
          'merge videos',
          'combine videos',
          'join video clips',
          'video merger online',
          'free video joiner',
        ],
        dropLabel: 'Drop your videos here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Merge Videos',
        processing: 'Merging...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select valid video files.',
        errorFailed: 'Failed to merge videos. Please try again.',
        complete: 'Merge Complete!',
        startOver: 'Start Over',
      },
      trim: {
        title: 'Trim Video',
        description:
          'Cut and trim videos to the exact length you need. Remove unwanted parts easily.',
        metaTitle: 'Trim Video Online Free — Cut Video Clips | VidTweak',
        metaDescription:
          'Trim and cut videos for free in your browser. Set start and end points to keep exactly what you need. No upload, fully private.',
        metaKeywords: [
          'trim video',
          'cut video online',
          'video trimmer',
          'clip video free',
          'shorten video',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Trim Video',
        processing: 'Trimming...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to trim video. Please try again.',
        complete: 'Trim Complete!',
        startOver: 'Start Over',
      },
      resize: {
        title: 'Resize Video',
        description:
          'Change video resolution and dimensions. Resize for social media, web, or any platform.',
        metaTitle:
          'Resize Video Online Free — Change Video Resolution | VidTweak',
        metaDescription:
          'Resize videos for free. Change resolution and dimensions for Instagram, TikTok, YouTube, and more. Browser-based and private.',
        metaKeywords: [
          'resize video',
          'change video resolution',
          'video resizer online',
          'scale video',
          'resize video for instagram',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Resize Video',
        processing: 'Resizing...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to resize video. Please try again.',
        complete: 'Resize Complete!',
        startOver: 'Start Over',
      },
      crop: {
        title: 'Crop Video',
        description:
          'Crop videos to remove unwanted areas. Focus on the content that matters.',
        metaTitle: 'Crop Video Online Free — Remove Unwanted Areas | VidTweak',
        metaDescription:
          'Crop videos for free in your browser. Remove black bars, unwanted edges, and focus on what matters. No upload, 100% private.',
        metaKeywords: [
          'crop video',
          'video cropper online',
          'remove black bars',
          'crop video free',
          'cut video edges',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Crop Video',
        processing: 'Cropping...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to crop video. Please try again.',
        complete: 'Crop Complete!',
        startOver: 'Start Over',
      },
      speed: {
        title: 'Change Video Speed',
        description:
          'Speed up or slow down videos. Create slow-motion or time-lapse effects.',
        metaTitle:
          'Change Video Speed Online Free — Speed Up or Slow Down | VidTweak',
        metaDescription:
          'Speed up or slow down videos for free. Create slow-motion or time-lapse effects in your browser. No upload required.',
        metaKeywords: [
          'change video speed',
          'speed up video',
          'slow down video',
          'slow motion video',
          'video speed changer',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Change Speed',
        processing: 'Processing...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to change video speed. Please try again.',
        complete: 'Processing Complete!',
        startOver: 'Start Over',
      },
      rotate: {
        title: 'Rotate Video',
        description:
          'Rotate or flip videos by 90, 180, or 270 degrees. Fix orientation issues instantly.',
        metaTitle:
          'Rotate Video Online Free — Flip & Rotate 90°/180° | VidTweak',
        metaDescription:
          'Rotate and flip videos for free. Fix sideways videos, rotate 90, 180, or 270 degrees in your browser. No upload needed.',
        metaKeywords: [
          'rotate video',
          'flip video',
          'rotate video 90 degrees',
          'fix sideways video',
          'video rotator online',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Rotate Video',
        processing: 'Rotating...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to rotate video. Please try again.',
        complete: 'Rotation Complete!',
        startOver: 'Start Over',
      },
      'video-to-gif': {
        title: 'Video to GIF',
        description:
          'Convert video clips to animated GIFs. Create shareable GIFs from any video.',
        metaTitle:
          'Video to GIF Converter Online Free — Create GIFs | VidTweak',
        metaDescription:
          'Convert videos to animated GIFs for free. Create high-quality GIFs from MP4, WebM, and MOV files in your browser. Private and fast.',
        metaKeywords: [
          'video to gif',
          'convert video to gif',
          'gif maker',
          'mp4 to gif',
          'create gif from video',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Create GIF',
        processing: 'Creating GIF...',
        downloadBtn: 'Download GIF',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to create GIF. Please try again.',
        complete: 'GIF Created!',
        startOver: 'Start Over',
      },
      'extract-audio': {
        title: 'Extract Audio',
        description:
          'Extract the audio track from any video and save it as a separate file.',
        metaTitle:
          'Extract Audio from Video Online Free — Get Audio Track | VidTweak',
        metaDescription:
          'Extract audio from video files for free. Save audio tracks from MP4, WebM, and MOV videos. Browser-based, no upload required.',
        metaKeywords: [
          'extract audio from video',
          'get audio from video',
          'video to audio',
          'rip audio from video',
          'extract sound from video',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Extract Audio',
        processing: 'Extracting...',
        downloadBtn: 'Download Audio',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to extract audio. Please try again.',
        complete: 'Extraction Complete!',
        startOver: 'Start Over',
      },
      'remove-audio': {
        title: 'Remove Audio',
        description:
          'Strip audio from videos to create silent clips. Keep video, remove sound.',
        metaTitle:
          'Remove Audio from Video Online Free — Mute Video | VidTweak',
        metaDescription:
          'Remove audio from videos for free. Create silent video clips in your browser. No upload, no watermark, completely private.',
        metaKeywords: [
          'remove audio from video',
          'mute video',
          'strip audio video',
          'silent video',
          'remove sound from video',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Remove Audio',
        processing: 'Removing audio...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to remove audio. Please try again.',
        complete: 'Audio Removed!',
        startOver: 'Start Over',
      },
      'add-music': {
        title: 'Add Music to Video',
        description:
          'Add background music or audio tracks to your videos. Replace or mix audio easily.',
        metaTitle:
          'Add Music to Video Online Free — Background Audio | VidTweak',
        metaDescription:
          'Add music or audio to videos for free. Overlay background tracks, replace audio in your browser. Private — no files uploaded.',
        metaKeywords: [
          'add music to video',
          'add audio to video',
          'background music video',
          'overlay audio on video',
          'add sound to video',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Add Music',
        processing: 'Adding music...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to add music. Please try again.',
        complete: 'Music Added!',
        startOver: 'Start Over',
      },
      filters: {
        title: 'Video Filters',
        description:
          'Apply visual filters and effects to your videos. Adjust brightness, contrast, and more.',
        metaTitle:
          'Video Filters Online Free — Apply Effects & Adjustments | VidTweak',
        metaDescription:
          'Apply filters and visual effects to videos for free. Adjust brightness, contrast, saturation, and more in your browser. Fully private.',
        metaKeywords: [
          'video filters',
          'video effects online',
          'adjust video brightness',
          'video color correction',
          'free video filter',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Apply Filters',
        processing: 'Applying filters...',
        downloadBtn: 'Download',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to apply filters. Please try again.',
        complete: 'Filters Applied!',
        startOver: 'Start Over',
      },
      'video-to-mp3': {
        title: 'Video to MP3',
        description:
          'Convert any video to MP3 audio format. Extract music and audio from videos easily.',
        metaTitle:
          'Video to MP3 Converter Online Free — Extract MP3 | VidTweak',
        metaDescription:
          'Convert video to MP3 for free. Extract audio from MP4, WebM, and MOV videos as MP3 files. In-browser, no upload needed.',
        metaKeywords: [
          'video to mp3',
          'convert video to mp3',
          'mp4 to mp3',
          'extract mp3 from video',
          'video to mp3 converter',
        ],
        dropLabel: 'Drop your video here',
        dropSublabel: 'MP4, WebM, MOV, AVI supported',
        privacyNote: 'Files are processed locally and never uploaded',
        processBtn: 'Convert to MP3',
        processing: 'Converting to MP3...',
        downloadBtn: 'Download MP3',
        errorInvalid: 'Please select a valid video file.',
        errorFailed: 'Failed to convert to MP3. Please try again.',
        complete: 'Conversion Complete!',
        startOver: 'Start Over',
      },
    },
  },

  // ---------------------------------------------------------------------------
  // BRAZILIAN PORTUGUESE
  // ---------------------------------------------------------------------------
  'pt-br': {
    site: {
      title: 'VidTweak — Ferramentas de Video Online Gratis',
      description:
        'Comprima, converta, corte, recorte, junte, acelere, gire e extraia audio de videos — tudo gratis, tudo no navegador. Sem upload.',
      heroTitle1: 'Ferramentas de Video Online Gratis',
      heroTitle2: 'Sem Upload, 100% Privado',
      heroSubtitle:
        'Comprima, converta, corte, junte e edite videos direto no navegador. Seus arquivos nunca saem do seu dispositivo — rapido, gratis e totalmente privado.',
      privacyBadge:
        'Todo o processamento acontece no seu navegador — os arquivos nunca saem do seu dispositivo',
      useTool: 'Usar ferramenta',
      privacyFooter: 'Seus arquivos nunca saem do navegador',
      copyright: 'VidTweak. Todos os direitos reservados.',
      editTools: 'Ferramentas de Edicao',
      convertTools: 'Conversao e Extracao',
      audioTools: 'Ferramentas de Audio',
    },
    tools: {
      compress: {
        title: 'Comprimir Video',
        description:
          'Reduza o tamanho do arquivo de video mantendo a qualidade. Ideal para compartilhar e enviar.',
        metaTitle:
          'Comprimir Video Online Gratis — Reduzir Tamanho de Video | VidTweak',
        metaDescription:
          'Comprima videos gratis no navegador. Reduza o tamanho de arquivos MP4, WebM e MOV sem perder qualidade. Sem upload — 100% privado.',
        metaKeywords: [
          'comprimir video',
          'reduzir tamanho de video',
          'compressor de video online',
          'diminuir video',
          'comprimir video gratis',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Comprimir Video',
        processing: 'Comprimindo...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao comprimir o video. Tente novamente.',
        complete: 'Compressao Concluida!',
        startOver: 'Comecar de Novo',
      },
      convert: {
        title: 'Converter Video',
        description:
          'Converta videos entre formatos populares como MP4, WebM, MOV e AVI.',
        metaTitle:
          'Converter Video Online Gratis — Conversor MP4, WebM, MOV | VidTweak',
        metaDescription:
          'Converta videos entre MP4, WebM, MOV e AVI gratis. Funciona no navegador, sem upload necessario. Rapido e privado.',
        metaKeywords: [
          'converter video',
          'conversor de video online',
          'mp4 para webm',
          'converter formato de video',
          'conversor de video gratis',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Converter Video',
        processing: 'Convertendo...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao converter o video. Tente novamente.',
        complete: 'Conversao Concluida!',
        startOver: 'Comecar de Novo',
      },
      merge: {
        title: 'Juntar Videos',
        description:
          'Combine varios clipes de video em um unico arquivo de forma rapida e facil.',
        metaTitle:
          'Juntar Videos Online Gratis — Combinar Clips de Video | VidTweak',
        metaDescription:
          'Junte e combine varios videos em um unico arquivo gratis. Funciona no navegador — sem upload, sem marca d\'agua. Privado e rapido.',
        metaKeywords: [
          'juntar videos',
          'combinar videos',
          'unir videos online',
          'mesclar videos gratis',
          'juntar clips de video',
        ],
        dropLabel: 'Solte seus videos aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Juntar Videos',
        processing: 'Juntando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione arquivos de video validos.',
        errorFailed: 'Falha ao juntar os videos. Tente novamente.',
        complete: 'Juncao Concluida!',
        startOver: 'Comecar de Novo',
      },
      trim: {
        title: 'Cortar Video',
        description:
          'Corte e recorte videos no tamanho exato que voce precisa. Remova partes indesejadas facilmente.',
        metaTitle:
          'Cortar Video Online Gratis — Recortar e Aparar Video | VidTweak',
        metaDescription:
          'Corte e recorte videos gratis no navegador. Defina pontos de inicio e fim para manter exatamente o que precisa. Sem upload, totalmente privado.',
        metaKeywords: [
          'cortar video',
          'recortar video online',
          'aparar video gratis',
          'cortar trecho de video',
          'editar video online',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Cortar Video',
        processing: 'Cortando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao cortar o video. Tente novamente.',
        complete: 'Corte Concluido!',
        startOver: 'Comecar de Novo',
      },
      resize: {
        title: 'Redimensionar Video',
        description:
          'Altere a resolucao e as dimensoes do video. Redimensione para redes sociais, web ou qualquer plataforma.',
        metaTitle:
          'Redimensionar Video Online Gratis — Alterar Resolucao | VidTweak',
        metaDescription:
          'Redimensione videos gratis. Altere resolucao e dimensoes para Instagram, TikTok, YouTube e mais. No navegador, totalmente privado.',
        metaKeywords: [
          'redimensionar video',
          'mudar resolucao de video',
          'redimensionar video online',
          'escalar video',
          'redimensionar video para instagram',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Redimensionar Video',
        processing: 'Redimensionando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao redimensionar o video. Tente novamente.',
        complete: 'Redimensionamento Concluido!',
        startOver: 'Comecar de Novo',
      },
      crop: {
        title: 'Recortar Video',
        description:
          'Recorte videos para remover areas indesejadas. Foque no conteudo que importa.',
        metaTitle:
          'Recortar Video Online Gratis — Remover Areas Indesejadas | VidTweak',
        metaDescription:
          'Recorte videos gratis no navegador. Remova barras pretas, bordas indesejadas e foque no que importa. Sem upload, 100% privado.',
        metaKeywords: [
          'recortar video',
          'crop video online',
          'remover barras pretas',
          'recortar video gratis',
          'cortar bordas de video',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Recortar Video',
        processing: 'Recortando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao recortar o video. Tente novamente.',
        complete: 'Recorte Concluido!',
        startOver: 'Comecar de Novo',
      },
      speed: {
        title: 'Alterar Velocidade do Video',
        description:
          'Acelere ou desacelere videos. Crie efeitos de camera lenta ou time-lapse.',
        metaTitle:
          'Alterar Velocidade do Video Online Gratis — Acelerar ou Desacelerar | VidTweak',
        metaDescription:
          'Acelere ou desacelere videos gratis. Crie efeitos de camera lenta ou time-lapse no navegador. Sem upload necessario.',
        metaKeywords: [
          'alterar velocidade do video',
          'acelerar video',
          'desacelerar video',
          'camera lenta video',
          'mudar velocidade video',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Alterar Velocidade',
        processing: 'Processando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed:
          'Falha ao alterar a velocidade do video. Tente novamente.',
        complete: 'Processamento Concluido!',
        startOver: 'Comecar de Novo',
      },
      rotate: {
        title: 'Girar Video',
        description:
          'Gire ou inverta videos em 90, 180 ou 270 graus. Corrija a orientacao instantaneamente.',
        metaTitle:
          'Girar Video Online Gratis — Rotacionar 90°/180° | VidTweak',
        metaDescription:
          'Gire e inverta videos gratis. Corrija videos de lado, gire 90, 180 ou 270 graus no navegador. Sem upload necessario.',
        metaKeywords: [
          'girar video',
          'rotacionar video',
          'girar video 90 graus',
          'corrigir video de lado',
          'girar video online',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Girar Video',
        processing: 'Girando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao girar o video. Tente novamente.',
        complete: 'Rotacao Concluida!',
        startOver: 'Comecar de Novo',
      },
      'video-to-gif': {
        title: 'Video para GIF',
        description:
          'Converta clipes de video em GIFs animados. Crie GIFs compartilhaveis de qualquer video.',
        metaTitle:
          'Converter Video para GIF Online Gratis — Criar GIFs | VidTweak',
        metaDescription:
          'Converta videos para GIFs animados gratis. Crie GIFs de alta qualidade a partir de MP4, WebM e MOV no navegador. Privado e rapido.',
        metaKeywords: [
          'video para gif',
          'converter video para gif',
          'criar gif',
          'mp4 para gif',
          'fazer gif de video',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Criar GIF',
        processing: 'Criando GIF...',
        downloadBtn: 'Baixar GIF',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao criar o GIF. Tente novamente.',
        complete: 'GIF Criado!',
        startOver: 'Comecar de Novo',
      },
      'extract-audio': {
        title: 'Extrair Audio',
        description:
          'Extraia a faixa de audio de qualquer video e salve como arquivo separado.',
        metaTitle:
          'Extrair Audio de Video Online Gratis — Obter Faixa de Audio | VidTweak',
        metaDescription:
          'Extraia audio de videos gratis. Salve faixas de audio de MP4, WebM e MOV. No navegador, sem upload necessario.',
        metaKeywords: [
          'extrair audio de video',
          'tirar audio de video',
          'video para audio',
          'separar audio do video',
          'extrair som de video',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Extrair Audio',
        processing: 'Extraindo...',
        downloadBtn: 'Baixar Audio',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao extrair o audio. Tente novamente.',
        complete: 'Extracao Concluida!',
        startOver: 'Comecar de Novo',
      },
      'remove-audio': {
        title: 'Remover Audio',
        description:
          'Remova o audio de videos para criar clipes silenciosos. Mantenha o video, remova o som.',
        metaTitle:
          'Remover Audio de Video Online Gratis — Silenciar Video | VidTweak',
        metaDescription:
          'Remova o audio de videos gratis. Crie clipes de video silenciosos no navegador. Sem upload, sem marca d\'agua, totalmente privado.',
        metaKeywords: [
          'remover audio de video',
          'silenciar video',
          'tirar som do video',
          'video sem audio',
          'remover som de video',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Remover Audio',
        processing: 'Removendo audio...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao remover o audio. Tente novamente.',
        complete: 'Audio Removido!',
        startOver: 'Comecar de Novo',
      },
      'add-music': {
        title: 'Adicionar Musica ao Video',
        description:
          'Adicione musica de fundo ou faixas de audio aos seus videos. Substitua ou misture o audio facilmente.',
        metaTitle:
          'Adicionar Musica ao Video Online Gratis — Audio de Fundo | VidTweak',
        metaDescription:
          'Adicione musica ou audio a videos gratis. Sobreponha faixas de fundo, substitua o audio no navegador. Privado — nenhum arquivo enviado.',
        metaKeywords: [
          'adicionar musica ao video',
          'colocar audio no video',
          'musica de fundo video',
          'sobrepor audio em video',
          'adicionar som ao video',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Adicionar Musica',
        processing: 'Adicionando musica...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao adicionar musica. Tente novamente.',
        complete: 'Musica Adicionada!',
        startOver: 'Comecar de Novo',
      },
      filters: {
        title: 'Filtros de Video',
        description:
          'Aplique filtros visuais e efeitos aos seus videos. Ajuste brilho, contraste e muito mais.',
        metaTitle:
          'Filtros de Video Online Gratis — Aplicar Efeitos e Ajustes | VidTweak',
        metaDescription:
          'Aplique filtros e efeitos visuais em videos gratis. Ajuste brilho, contraste, saturacao e mais no navegador. Totalmente privado.',
        metaKeywords: [
          'filtros de video',
          'efeitos de video online',
          'ajustar brilho video',
          'correcao de cor video',
          'filtro de video gratis',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Aplicar Filtros',
        processing: 'Aplicando filtros...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao aplicar os filtros. Tente novamente.',
        complete: 'Filtros Aplicados!',
        startOver: 'Comecar de Novo',
      },
      'video-to-mp3': {
        title: 'Video para MP3',
        description:
          'Converta qualquer video para o formato de audio MP3. Extraia musicas e audio de videos facilmente.',
        metaTitle:
          'Converter Video para MP3 Online Gratis — Extrair MP3 | VidTweak',
        metaDescription:
          'Converta video para MP3 gratis. Extraia audio de videos MP4, WebM e MOV como arquivos MP3. No navegador, sem upload.',
        metaKeywords: [
          'video para mp3',
          'converter video para mp3',
          'mp4 para mp3',
          'extrair mp3 de video',
          'conversor video para mp3',
        ],
        dropLabel: 'Solte seu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos sao processados localmente e nunca sao enviados',
        processBtn: 'Converter para MP3',
        processing: 'Convertendo para MP3...',
        downloadBtn: 'Baixar MP3',
        errorInvalid: 'Selecione um arquivo de video valido.',
        errorFailed: 'Falha ao converter para MP3. Tente novamente.',
        complete: 'Conversao Concluida!',
        startOver: 'Comecar de Novo',
      },
    },
  },

  // ---------------------------------------------------------------------------
  // SPANISH
  // ---------------------------------------------------------------------------
  es: {
    site: {
      title: 'VidTweak — Herramientas de Video Online Gratis',
      description:
        'Comprime, convierte, recorta, une, acelera, gira y extrae audio de videos — todo gratis, todo en tu navegador. Sin subir archivos.',
      heroTitle1: 'Herramientas de Video Online Gratis',
      heroTitle2: 'Sin Subir Archivos, 100% Privado',
      heroSubtitle:
        'Comprime, convierte, recorta, une y edita videos directamente en tu navegador. Tus archivos nunca salen de tu dispositivo — rapido, gratis y completamente privado.',
      privacyBadge:
        'Todo el procesamiento ocurre en tu navegador — los archivos nunca salen de tu dispositivo',
      useTool: 'Usar herramienta',
      privacyFooter: 'Tus archivos nunca salen de tu navegador',
      copyright: 'VidTweak. Todos los derechos reservados.',
      editTools: 'Herramientas de Edicion',
      convertTools: 'Conversion y Extraccion',
      audioTools: 'Herramientas de Audio',
    },
    tools: {
      compress: {
        title: 'Comprimir Video',
        description:
          'Reduce el tamano del archivo de video manteniendo la calidad. Ideal para compartir y subir.',
        metaTitle:
          'Comprimir Video Online Gratis — Reducir Tamano de Video | VidTweak',
        metaDescription:
          'Comprime videos gratis en tu navegador. Reduce el tamano de MP4, WebM y MOV sin perder calidad. Sin subir archivos — 100% privado.',
        metaKeywords: [
          'comprimir video',
          'reducir tamano de video',
          'compresor de video online',
          'achica video',
          'comprimir video gratis',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Comprimir Video',
        processing: 'Comprimiendo...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al comprimir el video. Intentalo de nuevo.',
        complete: 'Compresion Completada!',
        startOver: 'Empezar de Nuevo',
      },
      convert: {
        title: 'Convertir Video',
        description:
          'Convierte videos entre formatos populares como MP4, WebM, MOV y AVI.',
        metaTitle:
          'Convertir Video Online Gratis — Conversor MP4, WebM, MOV | VidTweak',
        metaDescription:
          'Convierte videos entre MP4, WebM, MOV y AVI gratis. Funciona en tu navegador, sin subir archivos. Rapido y privado.',
        metaKeywords: [
          'convertir video',
          'conversor de video online',
          'mp4 a webm',
          'convertir formato de video',
          'conversor de video gratis',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Convertir Video',
        processing: 'Convirtiendo...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al convertir el video. Intentalo de nuevo.',
        complete: 'Conversion Completada!',
        startOver: 'Empezar de Nuevo',
      },
      merge: {
        title: 'Unir Videos',
        description:
          'Combina varios clips de video en un solo archivo de forma rapida y sencilla.',
        metaTitle:
          'Unir Videos Online Gratis — Combinar Clips de Video | VidTweak',
        metaDescription:
          'Une y combina varios videos en un solo archivo gratis. Funciona en tu navegador — sin subir archivos, sin marca de agua. Privado y rapido.',
        metaKeywords: [
          'unir videos',
          'combinar videos',
          'juntar videos online',
          'fusionar videos gratis',
          'unir clips de video',
        ],
        dropLabel: 'Suelta tus videos aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Unir Videos',
        processing: 'Uniendo...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona archivos de video validos.',
        errorFailed: 'Error al unir los videos. Intentalo de nuevo.',
        complete: 'Union Completada!',
        startOver: 'Empezar de Nuevo',
      },
      trim: {
        title: 'Recortar Video',
        description:
          'Corta y recorta videos a la duracion exacta que necesitas. Elimina partes no deseadas facilmente.',
        metaTitle:
          'Recortar Video Online Gratis — Cortar Clips de Video | VidTweak',
        metaDescription:
          'Recorta y corta videos gratis en tu navegador. Define puntos de inicio y fin para quedarte con lo que necesitas. Sin subir archivos, totalmente privado.',
        metaKeywords: [
          'recortar video',
          'cortar video online',
          'recortador de video',
          'acortar video gratis',
          'editar video online',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Recortar Video',
        processing: 'Recortando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al recortar el video. Intentalo de nuevo.',
        complete: 'Recorte Completado!',
        startOver: 'Empezar de Nuevo',
      },
      resize: {
        title: 'Redimensionar Video',
        description:
          'Cambia la resolucion y las dimensiones del video. Redimensiona para redes sociales, web o cualquier plataforma.',
        metaTitle:
          'Redimensionar Video Online Gratis — Cambiar Resolucion | VidTweak',
        metaDescription:
          'Redimensiona videos gratis. Cambia la resolucion y dimensiones para Instagram, TikTok, YouTube y mas. En tu navegador, totalmente privado.',
        metaKeywords: [
          'redimensionar video',
          'cambiar resolucion de video',
          'redimensionar video online',
          'escalar video',
          'redimensionar video para instagram',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Redimensionar Video',
        processing: 'Redimensionando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al redimensionar el video. Intentalo de nuevo.',
        complete: 'Redimension Completada!',
        startOver: 'Empezar de Nuevo',
      },
      crop: {
        title: 'Recortar Area de Video',
        description:
          'Recorta videos para eliminar areas no deseadas. Enfocate en el contenido que importa.',
        metaTitle:
          'Recortar Area de Video Online Gratis — Eliminar Bordes | VidTweak',
        metaDescription:
          'Recorta el area de videos gratis en tu navegador. Elimina barras negras, bordes no deseados y enfocate en lo importante. Sin subir archivos, 100% privado.',
        metaKeywords: [
          'recortar area video',
          'crop video online',
          'eliminar barras negras',
          'recortar video gratis',
          'cortar bordes de video',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Recortar Area',
        processing: 'Recortando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al recortar el video. Intentalo de nuevo.',
        complete: 'Recorte Completado!',
        startOver: 'Empezar de Nuevo',
      },
      speed: {
        title: 'Cambiar Velocidad del Video',
        description:
          'Acelera o ralentiza videos. Crea efectos de camara lenta o time-lapse.',
        metaTitle:
          'Cambiar Velocidad del Video Online Gratis — Acelerar o Ralentizar | VidTweak',
        metaDescription:
          'Acelera o ralentiza videos gratis. Crea efectos de camara lenta o time-lapse en tu navegador. Sin subir archivos.',
        metaKeywords: [
          'cambiar velocidad video',
          'acelerar video',
          'ralentizar video',
          'camara lenta video',
          'cambiar velocidad video online',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Cambiar Velocidad',
        processing: 'Procesando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed:
          'Error al cambiar la velocidad del video. Intentalo de nuevo.',
        complete: 'Procesamiento Completado!',
        startOver: 'Empezar de Nuevo',
      },
      rotate: {
        title: 'Girar Video',
        description:
          'Gira o voltea videos 90, 180 o 270 grados. Corrige la orientacion al instante.',
        metaTitle:
          'Girar Video Online Gratis — Rotar 90°/180° | VidTweak',
        metaDescription:
          'Gira y voltea videos gratis. Corrige videos al reves, gira 90, 180 o 270 grados en tu navegador. Sin subir archivos.',
        metaKeywords: [
          'girar video',
          'rotar video',
          'girar video 90 grados',
          'corregir video al reves',
          'girar video online',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Girar Video',
        processing: 'Girando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al girar el video. Intentalo de nuevo.',
        complete: 'Giro Completado!',
        startOver: 'Empezar de Nuevo',
      },
      'video-to-gif': {
        title: 'Video a GIF',
        description:
          'Convierte clips de video en GIFs animados. Crea GIFs para compartir desde cualquier video.',
        metaTitle:
          'Convertir Video a GIF Online Gratis — Crear GIFs | VidTweak',
        metaDescription:
          'Convierte videos a GIFs animados gratis. Crea GIFs de alta calidad desde MP4, WebM y MOV en tu navegador. Privado y rapido.',
        metaKeywords: [
          'video a gif',
          'convertir video a gif',
          'crear gif',
          'mp4 a gif',
          'hacer gif de video',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Crear GIF',
        processing: 'Creando GIF...',
        downloadBtn: 'Descargar GIF',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al crear el GIF. Intentalo de nuevo.',
        complete: 'GIF Creado!',
        startOver: 'Empezar de Nuevo',
      },
      'extract-audio': {
        title: 'Extraer Audio',
        description:
          'Extrae la pista de audio de cualquier video y guardala como archivo separado.',
        metaTitle:
          'Extraer Audio de Video Online Gratis — Obtener Pista de Audio | VidTweak',
        metaDescription:
          'Extrae audio de videos gratis. Guarda pistas de audio de MP4, WebM y MOV. En tu navegador, sin subir archivos.',
        metaKeywords: [
          'extraer audio de video',
          'sacar audio de video',
          'video a audio',
          'separar audio del video',
          'extraer sonido de video',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Extraer Audio',
        processing: 'Extrayendo...',
        downloadBtn: 'Descargar Audio',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al extraer el audio. Intentalo de nuevo.',
        complete: 'Extraccion Completada!',
        startOver: 'Empezar de Nuevo',
      },
      'remove-audio': {
        title: 'Eliminar Audio',
        description:
          'Elimina el audio de videos para crear clips silenciosos. Conserva el video, quita el sonido.',
        metaTitle:
          'Eliminar Audio de Video Online Gratis — Silenciar Video | VidTweak',
        metaDescription:
          'Elimina el audio de videos gratis. Crea clips de video silenciosos en tu navegador. Sin subir archivos, sin marca de agua, completamente privado.',
        metaKeywords: [
          'eliminar audio de video',
          'silenciar video',
          'quitar sonido del video',
          'video sin audio',
          'quitar audio de video',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Eliminar Audio',
        processing: 'Eliminando audio...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al eliminar el audio. Intentalo de nuevo.',
        complete: 'Audio Eliminado!',
        startOver: 'Empezar de Nuevo',
      },
      'add-music': {
        title: 'Agregar Musica al Video',
        description:
          'Agrega musica de fondo o pistas de audio a tus videos. Reemplaza o mezcla el audio facilmente.',
        metaTitle:
          'Agregar Musica al Video Online Gratis — Audio de Fondo | VidTweak',
        metaDescription:
          'Agrega musica o audio a videos gratis. Superpone pistas de fondo, reemplaza el audio en tu navegador. Privado — ningun archivo se sube.',
        metaKeywords: [
          'agregar musica al video',
          'poner audio al video',
          'musica de fondo video',
          'superponer audio en video',
          'agregar sonido al video',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Agregar Musica',
        processing: 'Agregando musica...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al agregar musica. Intentalo de nuevo.',
        complete: 'Musica Agregada!',
        startOver: 'Empezar de Nuevo',
      },
      filters: {
        title: 'Filtros de Video',
        description:
          'Aplica filtros visuales y efectos a tus videos. Ajusta brillo, contraste y mas.',
        metaTitle:
          'Filtros de Video Online Gratis — Aplicar Efectos y Ajustes | VidTweak',
        metaDescription:
          'Aplica filtros y efectos visuales a videos gratis. Ajusta brillo, contraste, saturacion y mas en tu navegador. Completamente privado.',
        metaKeywords: [
          'filtros de video',
          'efectos de video online',
          'ajustar brillo video',
          'correccion de color video',
          'filtro de video gratis',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Aplicar Filtros',
        processing: 'Aplicando filtros...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al aplicar los filtros. Intentalo de nuevo.',
        complete: 'Filtros Aplicados!',
        startOver: 'Empezar de Nuevo',
      },
      'video-to-mp3': {
        title: 'Video a MP3',
        description:
          'Convierte cualquier video a formato de audio MP3. Extrae musica y audio de videos facilmente.',
        metaTitle:
          'Convertir Video a MP3 Online Gratis — Extraer MP3 | VidTweak',
        metaDescription:
          'Convierte video a MP3 gratis. Extrae audio de videos MP4, WebM y MOV como archivos MP3. En tu navegador, sin subir archivos.',
        metaKeywords: [
          'video a mp3',
          'convertir video a mp3',
          'mp4 a mp3',
          'extraer mp3 de video',
          'conversor video a mp3',
        ],
        dropLabel: 'Suelta tu video aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Convertir a MP3',
        processing: 'Convirtiendo a MP3...',
        downloadBtn: 'Descargar MP3',
        errorInvalid: 'Selecciona un archivo de video valido.',
        errorFailed: 'Error al convertir a MP3. Intentalo de nuevo.',
        complete: 'Conversion Completada!',
        startOver: 'Empezar de Nuevo',
      },
    },
  },

  // ---------------------------------------------------------------------------
  // GERMAN
  // ---------------------------------------------------------------------------
  de: {
    site: {
      title: 'VidTweak — Kostenlose Online-Videowerkzeuge',
      description:
        'Videos komprimieren, konvertieren, schneiden, zusammenfuegen, beschleunigen, drehen und Audio extrahieren — alles kostenlos, alles im Browser. Kein Upload erforderlich.',
      heroTitle1: 'Kostenlose Online-Videowerkzeuge',
      heroTitle2: 'Kein Upload, 100% Privat',
      heroSubtitle:
        'Komprimieren, konvertieren, schneiden, zusammenfuegen und bearbeiten Sie Videos direkt in Ihrem Browser. Ihre Dateien verlassen niemals Ihr Geraet — schnell, kostenlos und voellig privat.',
      privacyBadge:
        'Die gesamte Verarbeitung erfolgt in Ihrem Browser — Dateien verlassen niemals Ihr Geraet',
      useTool: 'Werkzeug verwenden',
      privacyFooter: 'Ihre Dateien verlassen niemals Ihren Browser',
      copyright: 'VidTweak. Alle Rechte vorbehalten.',
      editTools: 'Bearbeitungswerkzeuge',
      convertTools: 'Konvertierung & Extraktion',
      audioTools: 'Audio-Werkzeuge',
    },
    tools: {
      compress: {
        title: 'Video komprimieren',
        description:
          'Reduzieren Sie die Videodateigroesse bei gleichbleibender Qualitaet. Ideal zum Teilen und Hochladen.',
        metaTitle:
          'Video online komprimieren — Videogroesse kostenlos reduzieren | VidTweak',
        metaDescription:
          'Komprimieren Sie Videos kostenlos im Browser. Reduzieren Sie MP4-, WebM- und MOV-Dateigroessen ohne Qualitaetsverlust. Kein Upload — 100% privat.',
        metaKeywords: [
          'Video komprimieren',
          'Videogroesse reduzieren',
          'Video-Kompressor online',
          'Video verkleinern',
          'Video komprimieren kostenlos',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video komprimieren',
        processing: 'Komprimierung laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Video konnte nicht komprimiert werden. Bitte versuchen Sie es erneut.',
        complete: 'Komprimierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      convert: {
        title: 'Video konvertieren',
        description:
          'Konvertieren Sie Videos zwischen gaengigen Formaten wie MP4, WebM, MOV und AVI.',
        metaTitle:
          'Video online konvertieren — Kostenloser MP4-, WebM-, MOV-Konverter | VidTweak',
        metaDescription:
          'Konvertieren Sie Videodateien kostenlos zwischen MP4, WebM, MOV und AVI. Browserbasiert, kein Upload erforderlich. Schnell und privat.',
        metaKeywords: [
          'Video konvertieren',
          'Video-Konverter online',
          'MP4 in WebM',
          'Videoformat konvertieren',
          'Video-Konverter kostenlos',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video konvertieren',
        processing: 'Konvertierung laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Video konnte nicht konvertiert werden. Bitte versuchen Sie es erneut.',
        complete: 'Konvertierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      merge: {
        title: 'Videos zusammenfuegen',
        description:
          'Kombinieren Sie mehrere Videoclips schnell und einfach zu einer einzigen Datei.',
        metaTitle:
          'Videos online zusammenfuegen — Clips kostenlos kombinieren | VidTweak',
        metaDescription:
          'Fuegen Sie mehrere Videos kostenlos zu einer Datei zusammen. Funktioniert im Browser — kein Upload, kein Wasserzeichen. Privat und schnell.',
        metaKeywords: [
          'Videos zusammenfuegen',
          'Videos kombinieren',
          'Videoclips verbinden',
          'Video-Merger online',
          'Videos zusammenfuegen kostenlos',
        ],
        dropLabel: 'Videos hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Videos zusammenfuegen',
        processing: 'Zusammenfuegen laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie gueltige Videodateien aus.',
        errorFailed:
          'Videos konnten nicht zusammengefuegt werden. Bitte versuchen Sie es erneut.',
        complete: 'Zusammenfuegen abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      trim: {
        title: 'Video schneiden',
        description:
          'Schneiden und kuerzen Sie Videos auf die gewuenschte Laenge. Entfernen Sie unerwuenschte Teile einfach.',
        metaTitle:
          'Video online schneiden — Clips kostenlos kuerzen | VidTweak',
        metaDescription:
          'Schneiden und kuerzen Sie Videos kostenlos im Browser. Setzen Sie Start- und Endpunkte, um genau das zu behalten, was Sie brauchen. Kein Upload, voellig privat.',
        metaKeywords: [
          'Video schneiden',
          'Video kuerzen online',
          'Video-Trimmer',
          'Video zuschneiden kostenlos',
          'Video bearbeiten online',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video schneiden',
        processing: 'Schneiden laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Video konnte nicht geschnitten werden. Bitte versuchen Sie es erneut.',
        complete: 'Schnitt abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      resize: {
        title: 'Video skalieren',
        description:
          'Aendern Sie Videoaufloesung und -abmessungen. Skalieren Sie fuer soziale Medien, Web oder jede Plattform.',
        metaTitle:
          'Video online skalieren — Aufloesung kostenlos aendern | VidTweak',
        metaDescription:
          'Skalieren Sie Videos kostenlos. Aendern Sie Aufloesung und Abmessungen fuer Instagram, TikTok, YouTube und mehr. Browserbasiert und privat.',
        metaKeywords: [
          'Video skalieren',
          'Videoaufloesung aendern',
          'Video-Resizer online',
          'Video vergroessern verkleinern',
          'Video skalieren fuer Instagram',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video skalieren',
        processing: 'Skalierung laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Video konnte nicht skaliert werden. Bitte versuchen Sie es erneut.',
        complete: 'Skalierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      crop: {
        title: 'Video zuschneiden',
        description:
          'Schneiden Sie Videos zu, um unerwuenschte Bereiche zu entfernen. Konzentrieren Sie sich auf den wichtigen Inhalt.',
        metaTitle:
          'Video online zuschneiden — Unerwuenschte Bereiche kostenlos entfernen | VidTweak',
        metaDescription:
          'Schneiden Sie Videos kostenlos im Browser zu. Entfernen Sie schwarze Balken, unerwuenschte Raender und fokussieren Sie das Wesentliche. Kein Upload, 100% privat.',
        metaKeywords: [
          'Video zuschneiden',
          'Video-Cropper online',
          'schwarze Balken entfernen',
          'Video zuschneiden kostenlos',
          'Videoraender schneiden',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video zuschneiden',
        processing: 'Zuschneiden laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Video konnte nicht zugeschnitten werden. Bitte versuchen Sie es erneut.',
        complete: 'Zuschnitt abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      speed: {
        title: 'Videogeschwindigkeit aendern',
        description:
          'Beschleunigen oder verlangsamen Sie Videos. Erstellen Sie Zeitlupen- oder Zeitraffereffekte.',
        metaTitle:
          'Videogeschwindigkeit online aendern — Beschleunigen oder Verlangsamen | VidTweak',
        metaDescription:
          'Beschleunigen oder verlangsamen Sie Videos kostenlos. Erstellen Sie Zeitlupen- oder Zeitraffereffekte im Browser. Kein Upload erforderlich.',
        metaKeywords: [
          'Videogeschwindigkeit aendern',
          'Video beschleunigen',
          'Video verlangsamen',
          'Zeitlupe Video',
          'Video-Geschwindigkeit online',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Geschwindigkeit aendern',
        processing: 'Verarbeitung laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Videogeschwindigkeit konnte nicht geaendert werden. Bitte versuchen Sie es erneut.',
        complete: 'Verarbeitung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      rotate: {
        title: 'Video drehen',
        description:
          'Drehen oder spiegeln Sie Videos um 90, 180 oder 270 Grad. Korrigieren Sie die Ausrichtung sofort.',
        metaTitle:
          'Video online drehen — Kostenlos 90°/180° rotieren | VidTweak',
        metaDescription:
          'Drehen und spiegeln Sie Videos kostenlos. Korrigieren Sie seitliche Videos, drehen Sie 90, 180 oder 270 Grad im Browser. Kein Upload noetig.',
        metaKeywords: [
          'Video drehen',
          'Video rotieren',
          'Video 90 Grad drehen',
          'seitliches Video korrigieren',
          'Video drehen online',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video drehen',
        processing: 'Drehen laeuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Video konnte nicht gedreht werden. Bitte versuchen Sie es erneut.',
        complete: 'Drehung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      'video-to-gif': {
        title: 'Video zu GIF',
        description:
          'Konvertieren Sie Videoclips in animierte GIFs. Erstellen Sie teilbare GIFs aus jedem Video.',
        metaTitle:
          'Video zu GIF konvertieren — Kostenlos GIFs erstellen | VidTweak',
        metaDescription:
          'Konvertieren Sie Videos kostenlos in animierte GIFs. Erstellen Sie hochwertige GIFs aus MP4-, WebM- und MOV-Dateien im Browser. Privat und schnell.',
        metaKeywords: [
          'Video zu GIF',
          'Video in GIF konvertieren',
          'GIF erstellen',
          'MP4 zu GIF',
          'GIF aus Video erstellen',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'GIF erstellen',
        processing: 'GIF wird erstellt...',
        downloadBtn: 'GIF herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'GIF konnte nicht erstellt werden. Bitte versuchen Sie es erneut.',
        complete: 'GIF erstellt!',
        startOver: 'Neu beginnen',
      },
      'extract-audio': {
        title: 'Audio extrahieren',
        description:
          'Extrahieren Sie die Audiospur aus jedem Video und speichern Sie sie als separate Datei.',
        metaTitle:
          'Audio aus Video extrahieren — Kostenlos Audiospur erhalten | VidTweak',
        metaDescription:
          'Extrahieren Sie Audio aus Videodateien kostenlos. Speichern Sie Audiospuren aus MP4-, WebM- und MOV-Videos. Browserbasiert, kein Upload erforderlich.',
        metaKeywords: [
          'Audio aus Video extrahieren',
          'Audio von Video trennen',
          'Video zu Audio',
          'Tonspur extrahieren',
          'Audio aus Video speichern',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Audio extrahieren',
        processing: 'Extraktion laeuft...',
        downloadBtn: 'Audio herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Audio konnte nicht extrahiert werden. Bitte versuchen Sie es erneut.',
        complete: 'Extraktion abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      'remove-audio': {
        title: 'Audio entfernen',
        description:
          'Entfernen Sie den Ton aus Videos, um stumme Clips zu erstellen. Video behalten, Ton entfernen.',
        metaTitle:
          'Audio aus Video entfernen — Video kostenlos stummschalten | VidTweak',
        metaDescription:
          'Entfernen Sie Audio aus Videos kostenlos. Erstellen Sie stumme Videoclips im Browser. Kein Upload, kein Wasserzeichen, voellig privat.',
        metaKeywords: [
          'Audio aus Video entfernen',
          'Video stummschalten',
          'Ton aus Video entfernen',
          'Video ohne Ton',
          'Audio entfernen Video',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Audio entfernen',
        processing: 'Audio wird entfernt...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Audio konnte nicht entfernt werden. Bitte versuchen Sie es erneut.',
        complete: 'Audio entfernt!',
        startOver: 'Neu beginnen',
      },
      'add-music': {
        title: 'Musik zum Video hinzufuegen',
        description:
          'Fuegen Sie Hintergrundmusik oder Audiospuren zu Ihren Videos hinzu. Ersetzen oder mischen Sie Audio einfach.',
        metaTitle:
          'Musik zum Video hinzufuegen — Kostenlos Hintergrundmusik | VidTweak',
        metaDescription:
          'Fuegen Sie Videos kostenlos Musik oder Audio hinzu. Ueberlagern Sie Hintergrundmusik, ersetzen Sie Audio im Browser. Privat — keine Dateien hochgeladen.',
        metaKeywords: [
          'Musik zum Video hinzufuegen',
          'Audio zum Video hinzufuegen',
          'Hintergrundmusik Video',
          'Audio ueber Video legen',
          'Ton zu Video hinzufuegen',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Musik hinzufuegen',
        processing: 'Musik wird hinzugefuegt...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Musik konnte nicht hinzugefuegt werden. Bitte versuchen Sie es erneut.',
        complete: 'Musik hinzugefuegt!',
        startOver: 'Neu beginnen',
      },
      filters: {
        title: 'Videofilter',
        description:
          'Wenden Sie visuelle Filter und Effekte auf Ihre Videos an. Passen Sie Helligkeit, Kontrast und mehr an.',
        metaTitle:
          'Videofilter online — Kostenlos Effekte und Anpassungen anwenden | VidTweak',
        metaDescription:
          'Wenden Sie Filter und visuelle Effekte kostenlos auf Videos an. Passen Sie Helligkeit, Kontrast, Saettigung und mehr im Browser an. Voellig privat.',
        metaKeywords: [
          'Videofilter',
          'Videoeffekte online',
          'Video Helligkeit anpassen',
          'Video Farbkorrektur',
          'Videofilter kostenlos',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Filter anwenden',
        processing: 'Filter werden angewendet...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Filter konnten nicht angewendet werden. Bitte versuchen Sie es erneut.',
        complete: 'Filter angewendet!',
        startOver: 'Neu beginnen',
      },
      'video-to-mp3': {
        title: 'Video zu MP3',
        description:
          'Konvertieren Sie jedes Video in das MP3-Audioformat. Extrahieren Sie Musik und Audio aus Videos einfach.',
        metaTitle:
          'Video zu MP3 konvertieren — Kostenlos MP3 extrahieren | VidTweak',
        metaDescription:
          'Konvertieren Sie Videos kostenlos zu MP3. Extrahieren Sie Audio aus MP4-, WebM- und MOV-Videos als MP3-Dateien. Im Browser, kein Upload noetig.',
        metaKeywords: [
          'Video zu MP3',
          'Video in MP3 konvertieren',
          'MP4 zu MP3',
          'MP3 aus Video extrahieren',
          'Video zu MP3 Konverter',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstuetzt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Zu MP3 konvertieren',
        processing: 'Konvertierung zu MP3...',
        downloadBtn: 'MP3 herunterladen',
        errorInvalid: 'Bitte waehlen Sie eine gueltige Videodatei aus.',
        errorFailed:
          'Konvertierung zu MP3 fehlgeschlagen. Bitte versuchen Sie es erneut.',
        complete: 'Konvertierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
    },
  },

  // ---------------------------------------------------------------------------
  // FRENCH
  // ---------------------------------------------------------------------------
  fr: {
    site: {
      title: 'VidTweak — Outils Video en Ligne Gratuits',
      description:
        'Compressez, convertissez, decoupez, fusionnez, accelerez, pivotez et extrayez l\'audio de vos videos — tout est gratuit, tout se fait dans votre navigateur. Aucun telechargement.',
      heroTitle1: 'Outils Video en Ligne Gratuits',
      heroTitle2: 'Aucun Telechargement, 100% Prive',
      heroSubtitle:
        'Compressez, convertissez, decoupez, fusionnez et editez vos videos directement dans votre navigateur. Vos fichiers ne quittent jamais votre appareil — rapide, gratuit et entierement prive.',
      privacyBadge:
        'Tout le traitement se fait dans votre navigateur — vos fichiers ne quittent jamais votre appareil',
      useTool: 'Utiliser l\'outil',
      privacyFooter: 'Vos fichiers ne quittent jamais votre navigateur',
      copyright: 'VidTweak. Tous droits reserves.',
      editTools: 'Outils d\'Edition',
      convertTools: 'Conversion et Extraction',
      audioTools: 'Outils Audio',
    },
    tools: {
      compress: {
        title: 'Compresser une Video',
        description:
          'Reduisez la taille du fichier video tout en conservant la qualite. Ideal pour le partage et la mise en ligne.',
        metaTitle:
          'Compresser une Video en Ligne — Reduire la Taille Gratuitement | VidTweak',
        metaDescription:
          'Compressez vos videos gratuitement dans votre navigateur. Reduisez la taille des fichiers MP4, WebM et MOV sans perte de qualite. Aucun telechargement — 100% prive.',
        metaKeywords: [
          'compresser video',
          'reduire taille video',
          'compresseur video en ligne',
          'diminuer taille video',
          'compresser video gratuit',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Compresser la Video',
        processing: 'Compression en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la compression. Veuillez reessayer.',
        complete: 'Compression terminee !',
        startOver: 'Recommencer',
      },
      convert: {
        title: 'Convertir une Video',
        description:
          'Convertissez des videos entre formats populaires comme MP4, WebM, MOV et AVI.',
        metaTitle:
          'Convertir une Video en Ligne Gratuit — Convertisseur MP4, WebM, MOV | VidTweak',
        metaDescription:
          'Convertissez des fichiers video entre MP4, WebM, MOV et AVI gratuitement. Dans votre navigateur, aucun telechargement requis. Rapide et prive.',
        metaKeywords: [
          'convertir video',
          'convertisseur video en ligne',
          'mp4 en webm',
          'convertir format video',
          'convertisseur video gratuit',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Convertir la Video',
        processing: 'Conversion en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la conversion. Veuillez reessayer.',
        complete: 'Conversion terminee !',
        startOver: 'Recommencer',
      },
      merge: {
        title: 'Fusionner des Videos',
        description:
          'Combinez plusieurs clips video en un seul fichier rapidement et facilement.',
        metaTitle:
          'Fusionner des Videos en Ligne Gratuit — Combiner des Clips | VidTweak',
        metaDescription:
          'Fusionnez et combinez plusieurs videos en un seul fichier gratuitement. Fonctionne dans votre navigateur — aucun telechargement, aucun filigrane. Prive et rapide.',
        metaKeywords: [
          'fusionner videos',
          'combiner videos',
          'assembler videos en ligne',
          'joindre videos gratuit',
          'fusionner clips video',
        ],
        dropLabel: 'Deposez vos videos ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Fusionner les Videos',
        processing: 'Fusion en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner des fichiers video valides.',
        errorFailed:
          'Echec de la fusion. Veuillez reessayer.',
        complete: 'Fusion terminee !',
        startOver: 'Recommencer',
      },
      trim: {
        title: 'Couper une Video',
        description:
          'Coupez et decoupez des videos a la duree exacte souhaitee. Supprimez facilement les parties indesirables.',
        metaTitle:
          'Couper une Video en Ligne Gratuit — Decouper des Clips | VidTweak',
        metaDescription:
          'Coupez et decoupez vos videos gratuitement dans votre navigateur. Definissez les points de debut et de fin. Aucun telechargement, entierement prive.',
        metaKeywords: [
          'couper video',
          'decouper video en ligne',
          'rogner video gratuit',
          'raccourcir video',
          'editer video en ligne',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Couper la Video',
        processing: 'Decoupe en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la decoupe. Veuillez reessayer.',
        complete: 'Decoupe terminee !',
        startOver: 'Recommencer',
      },
      resize: {
        title: 'Redimensionner une Video',
        description:
          'Modifiez la resolution et les dimensions d\'une video. Redimensionnez pour les reseaux sociaux, le web ou toute plateforme.',
        metaTitle:
          'Redimensionner une Video en Ligne Gratuit — Changer la Resolution | VidTweak',
        metaDescription:
          'Redimensionnez vos videos gratuitement. Changez la resolution et les dimensions pour Instagram, TikTok, YouTube et plus. Dans le navigateur, entierement prive.',
        metaKeywords: [
          'redimensionner video',
          'changer resolution video',
          'redimensionneur video en ligne',
          'modifier taille video',
          'redimensionner video pour instagram',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Redimensionner la Video',
        processing: 'Redimensionnement en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec du redimensionnement. Veuillez reessayer.',
        complete: 'Redimensionnement termine !',
        startOver: 'Recommencer',
      },
      crop: {
        title: 'Rogner une Video',
        description:
          'Rognez vos videos pour supprimer les zones indesirables. Concentrez-vous sur le contenu important.',
        metaTitle:
          'Rogner une Video en Ligne Gratuit — Supprimer les Zones Indesirables | VidTweak',
        metaDescription:
          'Rognez vos videos gratuitement dans votre navigateur. Supprimez les bandes noires, les bordures indesirables et concentrez-vous sur l\'essentiel. Aucun telechargement, 100% prive.',
        metaKeywords: [
          'rogner video',
          'recadrer video en ligne',
          'supprimer bandes noires',
          'rogner video gratuit',
          'couper bordures video',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Rogner la Video',
        processing: 'Rognage en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec du rognage. Veuillez reessayer.',
        complete: 'Rognage termine !',
        startOver: 'Recommencer',
      },
      speed: {
        title: 'Modifier la Vitesse de la Video',
        description:
          'Accelerez ou ralentissez vos videos. Creez des effets de ralenti ou d\'acceleration.',
        metaTitle:
          'Modifier la Vitesse de la Video en Ligne Gratuit — Accelerer ou Ralentir | VidTweak',
        metaDescription:
          'Accelerez ou ralentissez vos videos gratuitement. Creez des effets de ralenti ou de time-lapse dans votre navigateur. Aucun telechargement requis.',
        metaKeywords: [
          'modifier vitesse video',
          'accelerer video',
          'ralentir video',
          'ralenti video',
          'changer vitesse video en ligne',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Modifier la Vitesse',
        processing: 'Traitement en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la modification de vitesse. Veuillez reessayer.',
        complete: 'Traitement termine !',
        startOver: 'Recommencer',
      },
      rotate: {
        title: 'Pivoter une Video',
        description:
          'Pivotez ou retournez des videos de 90, 180 ou 270 degres. Corrigez l\'orientation instantanement.',
        metaTitle:
          'Pivoter une Video en Ligne Gratuit — Rotation 90°/180° | VidTweak',
        metaDescription:
          'Pivotez et retournez vos videos gratuitement. Corrigez les videos de travers, pivotez de 90, 180 ou 270 degres dans votre navigateur. Aucun telechargement necessaire.',
        metaKeywords: [
          'pivoter video',
          'tourner video',
          'pivoter video 90 degres',
          'corriger video de travers',
          'pivoter video en ligne',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Pivoter la Video',
        processing: 'Rotation en cours...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la rotation. Veuillez reessayer.',
        complete: 'Rotation terminee !',
        startOver: 'Recommencer',
      },
      'video-to-gif': {
        title: 'Video en GIF',
        description:
          'Convertissez des clips video en GIF animes. Creez des GIF partageables a partir de n\'importe quelle video.',
        metaTitle:
          'Convertir Video en GIF en Ligne Gratuit — Creer des GIF | VidTweak',
        metaDescription:
          'Convertissez des videos en GIF animes gratuitement. Creez des GIF de haute qualite a partir de fichiers MP4, WebM et MOV dans votre navigateur. Prive et rapide.',
        metaKeywords: [
          'video en gif',
          'convertir video en gif',
          'creer gif',
          'mp4 en gif',
          'faire gif a partir de video',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Creer le GIF',
        processing: 'Creation du GIF...',
        downloadBtn: 'Telecharger le GIF',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la creation du GIF. Veuillez reessayer.',
        complete: 'GIF cree !',
        startOver: 'Recommencer',
      },
      'extract-audio': {
        title: 'Extraire l\'Audio',
        description:
          'Extrayez la piste audio de n\'importe quelle video et enregistrez-la comme fichier separe.',
        metaTitle:
          'Extraire l\'Audio d\'une Video en Ligne Gratuit — Obtenir la Piste Audio | VidTweak',
        metaDescription:
          'Extrayez l\'audio des fichiers video gratuitement. Enregistrez les pistes audio de videos MP4, WebM et MOV. Dans votre navigateur, aucun telechargement requis.',
        metaKeywords: [
          'extraire audio de video',
          'separer audio de video',
          'video vers audio',
          'recuperer audio video',
          'extraire son de video',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Extraire l\'Audio',
        processing: 'Extraction en cours...',
        downloadBtn: 'Telecharger l\'Audio',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de l\'extraction audio. Veuillez reessayer.',
        complete: 'Extraction terminee !',
        startOver: 'Recommencer',
      },
      'remove-audio': {
        title: 'Supprimer l\'Audio',
        description:
          'Supprimez l\'audio des videos pour creer des clips silencieux. Gardez la video, supprimez le son.',
        metaTitle:
          'Supprimer l\'Audio d\'une Video en Ligne Gratuit — Rendre Muet | VidTweak',
        metaDescription:
          'Supprimez l\'audio de vos videos gratuitement. Creez des clips video silencieux dans votre navigateur. Aucun telechargement, aucun filigrane, entierement prive.',
        metaKeywords: [
          'supprimer audio video',
          'couper son video',
          'enlever audio de video',
          'video sans son',
          'rendre video muette',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Supprimer l\'Audio',
        processing: 'Suppression de l\'audio...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la suppression audio. Veuillez reessayer.',
        complete: 'Audio supprime !',
        startOver: 'Recommencer',
      },
      'add-music': {
        title: 'Ajouter de la Musique a une Video',
        description:
          'Ajoutez de la musique de fond ou des pistes audio a vos videos. Remplacez ou mixez l\'audio facilement.',
        metaTitle:
          'Ajouter de la Musique a une Video en Ligne Gratuit — Audio de Fond | VidTweak',
        metaDescription:
          'Ajoutez de la musique ou de l\'audio a vos videos gratuitement. Superposez des pistes de fond, remplacez l\'audio dans votre navigateur. Prive — aucun fichier telecharge.',
        metaKeywords: [
          'ajouter musique video',
          'mettre audio sur video',
          'musique de fond video',
          'superposer audio video',
          'ajouter son a video',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Ajouter la Musique',
        processing: 'Ajout de la musique...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de l\'ajout de musique. Veuillez reessayer.',
        complete: 'Musique ajoutee !',
        startOver: 'Recommencer',
      },
      filters: {
        title: 'Filtres Video',
        description:
          'Appliquez des filtres visuels et des effets a vos videos. Ajustez la luminosite, le contraste et plus encore.',
        metaTitle:
          'Filtres Video en Ligne Gratuit — Appliquer des Effets et Ajustements | VidTweak',
        metaDescription:
          'Appliquez des filtres et effets visuels a vos videos gratuitement. Ajustez luminosite, contraste, saturation et plus dans votre navigateur. Entierement prive.',
        metaKeywords: [
          'filtres video',
          'effets video en ligne',
          'ajuster luminosite video',
          'correction couleur video',
          'filtre video gratuit',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Appliquer les Filtres',
        processing: 'Application des filtres...',
        downloadBtn: 'Telecharger',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de l\'application des filtres. Veuillez reessayer.',
        complete: 'Filtres appliques !',
        startOver: 'Recommencer',
      },
      'video-to-mp3': {
        title: 'Video en MP3',
        description:
          'Convertissez n\'importe quelle video au format audio MP3. Extrayez facilement la musique et l\'audio des videos.',
        metaTitle:
          'Convertir Video en MP3 en Ligne Gratuit — Extraire MP3 | VidTweak',
        metaDescription:
          'Convertissez des videos en MP3 gratuitement. Extrayez l\'audio de videos MP4, WebM et MOV en fichiers MP3. Dans votre navigateur, aucun telechargement necessaire.',
        metaKeywords: [
          'video en mp3',
          'convertir video en mp3',
          'mp4 en mp3',
          'extraire mp3 de video',
          'convertisseur video mp3',
        ],
        dropLabel: 'Deposez votre video ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traites localement et ne sont jamais telecharges',
        processBtn: 'Convertir en MP3',
        processing: 'Conversion en MP3...',
        downloadBtn: 'Telecharger le MP3',
        errorInvalid: 'Veuillez selectionner un fichier video valide.',
        errorFailed:
          'Echec de la conversion en MP3. Veuillez reessayer.',
        complete: 'Conversion terminee !',
        startOver: 'Recommencer',
      },
    },
  },
};

export function getDictionary(locale: Locale): SiteTranslations {
  return dictionaries[locale] || dictionaries.en;
}
