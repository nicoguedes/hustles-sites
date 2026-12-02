// UI strings used inside the interactive tool widgets (option labels, buttons, etc.).
// Kept separate from dictionaries.ts because these are shared across tools and are
// only needed by client components.

export interface ToolUi {
  loadingEngine: string;
  quality: string;
  qualitySmall: string;
  qualityBalanced: string;
  qualityHigh: string;
  outputFormat: string;
  startTime: string;
  endTime: string;
  frameRate: string;
  width: string;
  height: string;
  widthPx: string;
  heightPx: string;
  xOffset: string;
  yOffset: string;
  audioFormat: string;
  audioQuality: string;
  resolution: string;
  custom: string;
  rotation: string;
  rotateCw: string;
  rotateCcw: string;
  flipH: string;
  flipV: string;
  speed: string;
  filter: string;
  filters: Record<string, string>;
  removeAudioNote: string;
  videoFile: string;
  audioFile: string;
  remove: string;
  dropAudio: string;
  replaceAudio: string;
  replaceAudioHint: string;
  filesSelected: (n: number) => string;
  moveUp: string;
  moveDown: string;
}

const en: ToolUi = {
  loadingEngine: 'Loading video engine...',
  quality: 'Quality',
  qualitySmall: 'Small File',
  qualityBalanced: 'Balanced',
  qualityHigh: 'High Quality',
  outputFormat: 'Output Format',
  startTime: 'Start Time (MM:SS)',
  endTime: 'End Time (MM:SS)',
  frameRate: 'Frame Rate',
  width: 'Width',
  height: 'Height',
  widthPx: 'Width (px)',
  heightPx: 'Height (px)',
  xOffset: 'X Offset (px)',
  yOffset: 'Y Offset (px)',
  audioFormat: 'Audio Format',
  audioQuality: 'Audio Quality',
  resolution: 'Resolution',
  custom: 'Custom',
  rotation: 'Rotation',
  rotateCw: '90° CW',
  rotateCcw: '90° CCW',
  flipH: 'Flip H',
  flipV: 'Flip V',
  speed: 'Speed',
  filter: 'Filter',
  filters: {
    grayscale: 'Grayscale',
    sepia: 'Sepia',
    blur: 'Blur',
    sharpen: 'Sharpen',
    brighter: 'Bright +20%',
    darker: 'Bright -20%',
    highContrast: 'High Contrast',
    lowContrast: 'Low Contrast',
    vintage: 'Vintage',
    negative: 'Negative',
    mirror: 'Mirror',
    vignette: 'Vignette',
  },
  removeAudioNote:
    'This will create a silent copy of your video with all audio tracks removed. The video quality remains unchanged.',
  videoFile: '1. Video File',
  audioFile: '2. Audio File',
  remove: 'Remove',
  dropAudio: 'Drop audio file here',
  replaceAudio: 'Replace original audio',
  replaceAudioHint: 'If unchecked, both audio tracks will be mixed',
  filesSelected: (n) => `${n} file${n === 1 ? '' : 's'} selected`,
  moveUp: 'Move up',
  moveDown: 'Move down',
};

const ptBr: ToolUi = {
  loadingEngine: 'Carregando o motor de vídeo...',
  quality: 'Qualidade',
  qualitySmall: 'Arquivo Menor',
  qualityBalanced: 'Equilibrado',
  qualityHigh: 'Alta Qualidade',
  outputFormat: 'Formato de Saída',
  startTime: 'Início (MM:SS)',
  endTime: 'Fim (MM:SS)',
  frameRate: 'Taxa de Quadros',
  width: 'Largura',
  height: 'Altura',
  widthPx: 'Largura (px)',
  heightPx: 'Altura (px)',
  xOffset: 'Deslocamento X (px)',
  yOffset: 'Deslocamento Y (px)',
  audioFormat: 'Formato de Áudio',
  audioQuality: 'Qualidade do Áudio',
  resolution: 'Resolução',
  custom: 'Personalizado',
  rotation: 'Rotação',
  rotateCw: '90° horário',
  rotateCcw: '90° anti-horário',
  flipH: 'Espelhar H',
  flipV: 'Espelhar V',
  speed: 'Velocidade',
  filter: 'Filtro',
  filters: {
    grayscale: 'Preto e Branco',
    sepia: 'Sépia',
    blur: 'Desfoque',
    sharpen: 'Nitidez',
    brighter: 'Brilho +20%',
    darker: 'Brilho -20%',
    highContrast: 'Alto Contraste',
    lowContrast: 'Baixo Contraste',
    vintage: 'Vintage',
    negative: 'Negativo',
    mirror: 'Espelhar',
    vignette: 'Vinheta',
  },
  removeAudioNote:
    'Isso criará uma cópia silenciosa do seu vídeo, sem nenhuma faixa de áudio. A qualidade do vídeo permanece inalterada.',
  videoFile: '1. Arquivo de Vídeo',
  audioFile: '2. Arquivo de Áudio',
  remove: 'Remover',
  dropAudio: 'Solte o arquivo de áudio aqui',
  replaceAudio: 'Substituir o áudio original',
  replaceAudioHint: 'Se desmarcado, as duas faixas de áudio serão mixadas',
  filesSelected: (n) => `${n} arquivo${n === 1 ? '' : 's'} selecionado${n === 1 ? '' : 's'}`,
  moveUp: 'Mover para cima',
  moveDown: 'Mover para baixo',
};

const es: ToolUi = {
  loadingEngine: 'Cargando el motor de vídeo...',
  quality: 'Calidad',
  qualitySmall: 'Archivo Pequeño',
  qualityBalanced: 'Equilibrado',
  qualityHigh: 'Alta Calidad',
  outputFormat: 'Formato de Salida',
  startTime: 'Inicio (MM:SS)',
  endTime: 'Fin (MM:SS)',
  frameRate: 'Fotogramas por Segundo',
  width: 'Ancho',
  height: 'Alto',
  widthPx: 'Ancho (px)',
  heightPx: 'Alto (px)',
  xOffset: 'Desplazamiento X (px)',
  yOffset: 'Desplazamiento Y (px)',
  audioFormat: 'Formato de Audio',
  audioQuality: 'Calidad de Audio',
  resolution: 'Resolución',
  custom: 'Personalizado',
  rotation: 'Rotación',
  rotateCw: '90° horario',
  rotateCcw: '90° antihorario',
  flipH: 'Voltear H',
  flipV: 'Voltear V',
  speed: 'Velocidad',
  filter: 'Filtro',
  filters: {
    grayscale: 'Escala de Grises',
    sepia: 'Sepia',
    blur: 'Desenfoque',
    sharpen: 'Nitidez',
    brighter: 'Brillo +20%',
    darker: 'Brillo -20%',
    highContrast: 'Alto Contraste',
    lowContrast: 'Bajo Contraste',
    vintage: 'Vintage',
    negative: 'Negativo',
    mirror: 'Espejo',
    vignette: 'Viñeta',
  },
  removeAudioNote:
    'Se creará una copia silenciosa de tu vídeo sin ninguna pista de audio. La calidad del vídeo no cambia.',
  videoFile: '1. Archivo de Vídeo',
  audioFile: '2. Archivo de Audio',
  remove: 'Quitar',
  dropAudio: 'Suelta el archivo de audio aquí',
  replaceAudio: 'Reemplazar el audio original',
  replaceAudioHint: 'Si no se marca, se mezclarán ambas pistas de audio',
  filesSelected: (n) => `${n} archivo${n === 1 ? '' : 's'} seleccionado${n === 1 ? '' : 's'}`,
  moveUp: 'Subir',
  moveDown: 'Bajar',
};

const de: ToolUi = {
  loadingEngine: 'Video-Engine wird geladen...',
  quality: 'Qualität',
  qualitySmall: 'Kleine Datei',
  qualityBalanced: 'Ausgewogen',
  qualityHigh: 'Hohe Qualität',
  outputFormat: 'Ausgabeformat',
  startTime: 'Startzeit (MM:SS)',
  endTime: 'Endzeit (MM:SS)',
  frameRate: 'Bildrate',
  width: 'Breite',
  height: 'Höhe',
  widthPx: 'Breite (px)',
  heightPx: 'Höhe (px)',
  xOffset: 'X-Versatz (px)',
  yOffset: 'Y-Versatz (px)',
  audioFormat: 'Audioformat',
  audioQuality: 'Audioqualität',
  resolution: 'Auflösung',
  custom: 'Benutzerdefiniert',
  rotation: 'Drehung',
  rotateCw: '90° im Uhrzeigersinn',
  rotateCcw: '90° gegen den Uhrzeigersinn',
  flipH: 'Horizontal spiegeln',
  flipV: 'Vertikal spiegeln',
  speed: 'Geschwindigkeit',
  filter: 'Filter',
  filters: {
    grayscale: 'Graustufen',
    sepia: 'Sepia',
    blur: 'Weichzeichner',
    sharpen: 'Schärfen',
    brighter: 'Helligkeit +20%',
    darker: 'Helligkeit -20%',
    highContrast: 'Hoher Kontrast',
    lowContrast: 'Niedriger Kontrast',
    vintage: 'Vintage',
    negative: 'Negativ',
    mirror: 'Spiegeln',
    vignette: 'Vignette',
  },
  removeAudioNote:
    'Es wird eine stumme Kopie Ihres Videos ohne Tonspuren erstellt. Die Videoqualität bleibt unverändert.',
  videoFile: '1. Videodatei',
  audioFile: '2. Audiodatei',
  remove: 'Entfernen',
  dropAudio: 'Audiodatei hier ablegen',
  replaceAudio: 'Originalton ersetzen',
  replaceAudioHint: 'Wenn deaktiviert, werden beide Tonspuren gemischt',
  filesSelected: (n) => `${n} ${n === 1 ? 'Datei' : 'Dateien'} ausgewählt`,
  moveUp: 'Nach oben',
  moveDown: 'Nach unten',
};

const fr: ToolUi = {
  loadingEngine: 'Chargement du moteur vidéo...',
  quality: 'Qualité',
  qualitySmall: 'Fichier Léger',
  qualityBalanced: 'Équilibré',
  qualityHigh: 'Haute Qualité',
  outputFormat: 'Format de Sortie',
  startTime: 'Début (MM:SS)',
  endTime: 'Fin (MM:SS)',
  frameRate: "Images par Seconde",
  width: 'Largeur',
  height: 'Hauteur',
  widthPx: 'Largeur (px)',
  heightPx: 'Hauteur (px)',
  xOffset: 'Décalage X (px)',
  yOffset: 'Décalage Y (px)',
  audioFormat: 'Format Audio',
  audioQuality: 'Qualité Audio',
  resolution: 'Résolution',
  custom: 'Personnalisé',
  rotation: 'Rotation',
  rotateCw: '90° horaire',
  rotateCcw: '90° antihoraire',
  flipH: 'Miroir H',
  flipV: 'Miroir V',
  speed: 'Vitesse',
  filter: 'Filtre',
  filters: {
    grayscale: 'Noir et Blanc',
    sepia: 'Sépia',
    blur: 'Flou',
    sharpen: 'Netteté',
    brighter: 'Luminosité +20%',
    darker: 'Luminosité -20%',
    highContrast: 'Contraste Élevé',
    lowContrast: 'Contraste Faible',
    vintage: 'Vintage',
    negative: 'Négatif',
    mirror: 'Miroir',
    vignette: 'Vignette',
  },
  removeAudioNote:
    'Une copie silencieuse de votre vidéo sera créée, sans aucune piste audio. La qualité vidéo reste inchangée.',
  videoFile: '1. Fichier Vidéo',
  audioFile: '2. Fichier Audio',
  remove: 'Retirer',
  dropAudio: 'Déposez le fichier audio ici',
  replaceAudio: "Remplacer l'audio d'origine",
  replaceAudioHint: 'Si décoché, les deux pistes audio seront mixées',
  filesSelected: (n) => `${n} fichier${n === 1 ? '' : 's'} sélectionné${n === 1 ? '' : 's'}`,
  moveUp: 'Monter',
  moveDown: 'Descendre',
};

const toolUi: Record<string, ToolUi> = { en, 'pt-br': ptBr, es, de, fr };

export function getToolUi(locale: string): ToolUi {
  return toolUi[locale] ?? en;
}
