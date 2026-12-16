import type { Locale } from './config';
import { editorialByLocale } from './editorial';

export interface ToolEditorial {
  howItWorks: string;
  howItWorksContent: string;
  whyItMatters: string;
  whyItMattersContent: string;
  privacyTitle: string;
  privacyContent: string;
  useCases: string;
  useCasesContent: string;
  tips: string;
  tipsContent: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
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
  processBtn: string;
  processing: string;
  downloadBtn: string;
  errorInvalid: string;
  errorFailed: string;
  complete: string;
  startOver: string;
  editorial?: ToolEditorial;
}

export interface PageTranslations {
  title: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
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
    footerAbout: string;
    footerPrivacy: string;
    footerTerms: string;
    footerLegal: string;
    homeWhatTitle: string;
    homeWhatContent: string;
    homePrivacyTitle: string;
    homePrivacyContent: string;
    homeFormatsTitle: string;
    homeFormatsContent: string;
    homeWhyTitle: string;
    homeWhyContent: string;
  };
  tools: Record<string, ToolTranslations>;
  pages: Record<string, PageTranslations>;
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
      footerAbout: 'About',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Use',
      footerLegal: 'Legal',
      homeWhatTitle: 'What is VidTweak?',
      homeWhatContent: 'VidTweak is a comprehensive suite of free online video editing tools that run entirely in your web browser. Whether you need to compress a large video for email, convert between formats for compatibility, trim clips for social media, or extract audio from a recording, VidTweak has you covered. Our tools support all major video formats including MP4, WebM, MOV, and AVI, making it easy to work with any video file you have.',
      homePrivacyTitle: 'Your Privacy Comes First',
      homePrivacyContent: 'Unlike most online video tools that require you to upload files to remote servers, VidTweak processes everything locally in your browser using WebAssembly technology. Your video and audio files never leave your device — they are never uploaded, stored, or accessed by anyone. This means your personal videos, confidential recordings, and private content stay completely private. No accounts, no cloud storage, no data collection.',
      homeFormatsTitle: 'Supported Formats & Features',
      homeFormatsContent: 'VidTweak supports a wide range of video formats: MP4 (H.264), WebM (VP8/VP9), MOV (QuickTime), and AVI. You can compress videos to reduce file size, convert between formats, trim and cut clips, merge multiple videos, resize for different platforms like Instagram, TikTok, and YouTube, crop unwanted areas, adjust playback speed, rotate and flip, apply visual filters, extract audio tracks, remove audio, add background music, and convert videos to GIF or MP3.',
      homeWhyTitle: 'Why Choose VidTweak?',
      homeWhyContent: 'VidTweak is 100% free with no hidden costs, watermarks, or file size limits. There is no software to install — everything works in your browser on any device. Processing is fast thanks to FFmpeg WebAssembly, and your files remain completely private since nothing is uploaded to any server. Whether you are a content creator, marketer, educator, or just someone who needs quick video edits, VidTweak makes professional video editing accessible to everyone.',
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
        editorial: {
          howItWorks: 'How Video Compression Works',
          howItWorksContent: 'Video compression reduces file size by encoding video data more efficiently. VidTweak uses the H.264 codec with adjustable Constant Rate Factor (CRF) to balance quality and file size. A higher CRF value produces smaller files with slightly lower quality, while a lower CRF preserves more detail. The process analyzes each frame and removes redundant visual information that the human eye is unlikely to notice, resulting in significantly smaller files that still look great.',
          whyItMatters: 'Why Video Compression Matters',
          whyItMattersContent: 'Large video files can be difficult to share via email, messaging apps, or social media platforms that impose upload size limits. Compressed videos load faster on websites, use less storage space on your device, and consume less bandwidth when streaming. Whether you are preparing a presentation, sharing family memories, or uploading content to social media, compression makes your videos more accessible and easier to distribute without sacrificing visual quality.',
          privacyTitle: 'Complete Privacy — No Uploads',
          privacyContent: 'Most online video compressors require you to upload your files to their servers, where they may be stored, analyzed, or even shared. VidTweak is different — all compression happens directly in your browser using FFmpeg WebAssembly technology. Your video files never leave your device, which means your personal, confidential, or sensitive content remains completely private. There are no accounts to create, no data collected, and no files stored on any server.',
          useCases: 'Common Use Cases',
          useCasesContent: 'Compress videos before attaching them to emails (most providers limit attachments to 25 MB). Reduce file sizes for faster uploads to YouTube, Instagram, TikTok, or Facebook. Save storage space on your phone or computer. Prepare lighter video files for website embedding to improve page load times. Compress screen recordings and tutorials for easier sharing with colleagues.',
          tips: 'Tips for Best Results',
          tipsContent: 'For social media sharing, the "Balanced" quality setting offers the best trade-off between size and quality. If you need the smallest possible file (for email attachments, for example), choose "Small File" — the quality loss is minimal for most content. For professional or archival purposes, use "High Quality" to preserve as much detail as possible. Videos with lots of motion (sports, action) benefit from higher quality settings, while talking-head videos compress very efficiently even at lower settings.',
          faqTitle: 'Frequently Asked Questions',
          faqs: [
            { q: 'How much can I reduce my video file size?', a: 'Depending on the original encoding and the quality setting you choose, you can typically reduce video file sizes by 30% to 80%. Videos that were originally encoded with high bitrates see the most dramatic reductions.' },
            { q: 'Will compression reduce my video quality?', a: 'Modern video compression is very efficient. At the "Balanced" setting, most people cannot notice any quality difference. The "Small File" setting may show slight quality loss in fast-moving scenes, but is perfectly acceptable for casual sharing.' },
            { q: 'What video formats are supported?', a: 'VidTweak accepts MP4, WebM, MOV, and AVI input files. The compressed output is always MP4 (H.264), which is universally compatible with all devices, browsers, and platforms.' },
            { q: 'Is there a file size limit?', a: 'Since processing happens in your browser, the limit depends on your device\'s available memory. Most modern devices can handle videos up to several hundred megabytes without issues.' },
            { q: 'Is my video uploaded to any server?', a: 'No. VidTweak processes your video entirely in your browser using WebAssembly. Your file never leaves your device — it is never uploaded, stored, or accessible to anyone else.' },
          ],
        },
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
        editorial: {
          howItWorks: 'How Video Conversion Works',
          howItWorksContent: 'Video conversion re-encodes your video from one format to another. Each video format (also called a container) uses different codecs to store video and audio data. MP4 uses H.264 video and AAC audio, WebM uses VP8/VP9 video and Opus/Vorbis audio, and MOV is Apple\'s QuickTime format. VidTweak uses FFmpeg WebAssembly to decode your source video and re-encode it in the target format, preserving quality while ensuring broad compatibility.',
          whyItMatters: 'Why Video Format Conversion Matters',
          whyItMattersContent: 'Different platforms, devices, and software require specific video formats. iOS devices prefer MOV, while Android and web browsers work best with MP4 or WebM. Some video editors only accept certain formats. Email clients and messaging apps may reject unsupported file types. Converting your videos ensures they play correctly everywhere — on any phone, tablet, computer, smart TV, or web platform.',
          privacyTitle: 'Private, Browser-Based Conversion',
          privacyContent: 'Traditional video converters either require software installation or force you to upload your files to a server. VidTweak processes everything in your browser using WebAssembly, so your videos never leave your device. This is especially important for personal or confidential content — there is zero risk of your files being intercepted, stored, or accessed by third parties.',
          useCases: 'Common Use Cases',
          useCasesContent: 'Convert MOV files from your iPhone to MP4 for universal compatibility. Convert MP4 to WebM for embedding on websites (WebM offers better compression for web delivery). Convert AVI legacy files to modern formats. Prepare videos in the exact format required by a video editor, presentation software, or online platform. Convert recordings from screen capture tools into a format suitable for sharing.',
          tips: 'Tips for Best Results',
          tipsContent: 'MP4 (H.264) is the most universally compatible format — choose it when in doubt. WebM offers excellent quality-to-size ratio and is ideal for web embedding. MOV is preferred for Apple ecosystem workflows (Final Cut Pro, iMovie). If your converted video appears to have quality issues, the source video may have been heavily compressed already — conversion cannot add quality that was not in the original.',
          faqTitle: 'Frequently Asked Questions',
          faqs: [
            { q: 'Does converting a video reduce its quality?', a: 'There is always a small quality loss when re-encoding video (this is called generation loss). However, with modern codecs like H.264, the quality difference is typically imperceptible. For the best results, avoid converting a video multiple times.' },
            { q: 'Which format should I choose?', a: 'MP4 is the safest choice for general use — it works on virtually every device and platform. WebM is excellent for web embedding. MOV is best if you are working in the Apple ecosystem.' },
            { q: 'Can I convert audio-only files?', a: 'This tool is designed for video files. For audio extraction, use our "Extract Audio" or "Video to MP3" tools instead.' },
            { q: 'How long does conversion take?', a: 'Conversion time depends on the video length, resolution, and your device\'s processing power. Short clips convert in seconds, while longer videos may take a few minutes. Processing happens on your device, so faster hardware means faster conversion.' },
          ],
        },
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
        editorial: {
          howItWorks: 'How Video Merging Works',
          howItWorksContent: 'Video merging (also called concatenation or joining) combines multiple video clips into a single continuous file. VidTweak uses FFmpeg to decode each video, align their streams, and re-encode them into one seamless output file. The tool handles differences in resolution and codec by re-encoding all clips to a common format, ensuring smooth transitions between segments.',
          whyItMatters: 'Why Merging Videos is Useful',
          whyItMattersContent: 'Many situations call for combining video clips: assembling footage from multiple takes into a single video, creating compilations of highlights, combining chapters of a presentation, or stitching together clips from different camera angles. Merging videos saves time for viewers who would otherwise need to open multiple files and eliminates the need for complex video editing software.',
          privacyTitle: 'Secure, Local Processing',
          privacyContent: 'All video merging is performed locally in your browser. Your video clips are never uploaded to any server, making VidTweak the safest option for combining confidential, personal, or sensitive video content. No registration required, no data stored.',
          useCases: 'Common Use Cases',
          useCasesContent: 'Combine multiple clips from a vacation or event into one video. Join parts of a presentation or tutorial recorded in separate sessions. Create highlight reels from sports footage. Merge story segments for social media. Assemble a portfolio reel from individual project clips.',
          tips: 'Tips for Best Results',
          tipsContent: 'For the smoothest results, use clips with the same resolution and frame rate. If your clips have different dimensions, VidTweak will re-encode them to match, but starting with consistent settings produces the best output. Order your clips before merging — they will be joined in the sequence you add them. Keep total combined duration reasonable for browser-based processing.',
          faqTitle: 'Frequently Asked Questions',
          faqs: [
            { q: 'Can I merge videos with different resolutions?', a: 'Yes, VidTweak will re-encode the clips to produce a unified output. The output resolution matches the first clip by default. For best quality, use clips with the same resolution.' },
            { q: 'Is there a limit on how many videos I can merge?', a: 'There is no hard limit on the number of clips, but since processing happens in your browser, very long combined videos may take more time and memory. For best performance, keep total duration under 30 minutes.' },
            { q: 'Will there be visible transitions between clips?', a: 'Clips are joined with a hard cut — there are no crossfade or transition effects. The result is a seamless continuous video file.' },
          ],
        },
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
        editorial: {
          howItWorks: 'How Video Trimming Works',
          howItWorksContent: 'Video trimming allows you to select a specific portion of a video by setting start and end timestamps. VidTweak uses FFmpeg to extract the selected segment, re-encoding only the portion you want to keep. This produces a clean cut at the exact timestamps you specify, resulting in a new video file containing only the content you need.',
          whyItMatters: 'Why Trimming Videos is Important',
          whyItMattersContent: 'Raw video recordings often contain unwanted sections — long introductions, pauses, mistakes, or irrelevant footage at the beginning or end. Trimming lets you remove these parts to create focused, professional-looking content. Shorter, trimmed videos also have smaller file sizes, making them easier to share, upload, and stream. Social media platforms often have duration limits, so trimming helps you fit within those constraints.',
          privacyTitle: 'Private Trimming in Your Browser',
          privacyContent: 'Your video is trimmed entirely within your browser. The file is never uploaded to any server, ensuring complete privacy. This is especially important when working with personal recordings, business presentations, or any content you do not want exposed to third-party services.',
          useCases: 'Common Use Cases',
          useCasesContent: 'Remove the first few seconds of "dead air" from a recording. Cut out the end of a meeting recording where people are saying goodbye. Extract a specific highlight from a longer video. Trim a clip to meet social media duration requirements (Instagram Reels, TikTok, YouTube Shorts). Remove mistakes from a tutorial or presentation recording.',
          tips: 'Tips for Best Results',
          tipsContent: 'Preview your video before trimming to identify the exact start and end points you want. For the cleanest cuts, try to trim at natural pauses in the audio or between scenes. If you need to remove a section from the middle of a video, trim the two halves separately and then use the Merge tool to combine them. Remember that the output is a new file — your original video remains untouched.',
          faqTitle: 'Frequently Asked Questions',
          faqs: [
            { q: 'Can I trim the middle of a video?', a: 'The trim tool extracts a continuous segment between a start and end time. To remove a middle section, trim the first and last parts separately, then use the Merge tool to join them.' },
            { q: 'Will trimming reduce video quality?', a: 'There may be a negligible quality change due to re-encoding, but it is imperceptible in practice. The output uses high-quality H.264 encoding to preserve the original visual quality.' },
            { q: 'What is the maximum video length I can trim?', a: 'There is no strict time limit. Processing time depends on the video duration and your device\'s capabilities. Most videos up to 30-60 minutes trim without issues.' },
            { q: 'Does trimming modify my original file?', a: 'No. Trimming creates a new file with only the selected segment. Your original video remains completely unchanged on your device.' },
          ],
        },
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
        editorial: {
          howItWorks: 'How Video to MP3 Conversion Works',
          howItWorksContent: 'The Video to MP3 tool extracts the audio stream from your video file and saves it as an MP3 file. VidTweak uses FFmpeg to decode the video container, isolate the audio track, and re-encode it as a high-quality MP3 file. The video frames are discarded, leaving you with a compact audio file that can be played on any device or music player.',
          whyItMatters: 'Why Convert Video to MP3?',
          whyItMattersContent: 'Videos contain both visual and audio information, but sometimes you only need the audio. Music videos, podcasts published as video, lectures, interviews, and conference talks often contain valuable audio content that is much more convenient to consume in audio-only format. MP3 files are dramatically smaller than video files, making them easier to store, share, and listen to on the go.',
          privacyTitle: 'Your Files Stay Private',
          privacyContent: 'VidTweak converts your video to MP3 entirely within your browser. No files are uploaded to any server. This is crucial for converting private recordings, confidential meetings, or any personal content where privacy matters. The conversion happens instantly on your device.',
          useCases: 'Common Use Cases',
          useCasesContent: 'Extract music from music videos to listen offline. Save the audio from a lecture or webinar recording. Convert podcast video episodes to audio for your music player. Create audio versions of presentations for listening during commutes. Extract dialogue or voiceover from video projects for repurposing.',
          tips: 'Tips for Best Results',
          tipsContent: 'The quality of the MP3 output depends on the audio quality in the original video. Videos with high-quality audio produce excellent MP3 files. If the original video has low audio bitrate, the MP3 will reflect that limitation. For music, ensure the source video has decent audio quality (128 kbps or higher). The resulting MP3 is encoded at 128 kbps, which provides a good balance between quality and file size for most content.',
          faqTitle: 'Frequently Asked Questions',
          faqs: [
            { q: 'What audio quality does the MP3 have?', a: 'The output MP3 is encoded at 128 kbps, which provides good quality suitable for music, speech, and general audio content. This is the same bitrate used by many streaming services.' },
            { q: 'Can I convert long videos to MP3?', a: 'Yes, you can convert videos of any duration. Longer videos take more processing time since the conversion happens in your browser. For very long recordings, allow a few minutes for the process to complete.' },
            { q: 'What video formats can I convert to MP3?', a: 'VidTweak accepts MP4, WebM, MOV, and AVI video files. Any video with an audio track can be converted to MP3.' },
            { q: 'What if my video has no audio?', a: 'If the video file does not contain an audio track, the conversion will produce an empty or very short MP3 file. Ensure your video has audio before converting.' },
          ],
        },
      },
    },
    pages: {
      privacy: {
        title: 'Privacy Policy',
        metaTitle: 'Privacy Policy | VidTweak',
        metaDescription: 'VidTweak privacy policy. Learn how we protect your data and privacy. All video processing happens in your browser — no files are ever uploaded.',
        content: `<h2>Privacy Policy</h2>
<p><strong>Last updated:</strong> March 15, 2026</p>
<p>VidTweak ("we", "us", or "our") operates the website vidtweak.com. This Privacy Policy explains how we collect, use, and protect information when you use our service.</p>

<h3>1. How VidTweak Works</h3>
<p>VidTweak provides free online video editing tools that run entirely in your web browser. All video and audio processing is performed locally on your device using WebAssembly technology (FFmpeg WASM). <strong>Your files are never uploaded to any server.</strong> We do not have access to, store, or process any of your video or audio files.</p>

<h3>2. Information We Collect</h3>
<p><strong>Files:</strong> We do NOT collect, upload, store, or access any video, audio, or other files you process using VidTweak. All file processing occurs entirely within your browser.</p>
<p><strong>Analytics:</strong> We may use privacy-respecting analytics to understand general usage patterns (such as which tools are most popular and which countries visitors come from). This data is aggregated and anonymized — we do not track individual users.</p>
<p><strong>Cookies:</strong> We use minimal cookies for essential functionality (such as storing your dark mode preference). Third-party advertising services (Google AdSense) may place cookies to serve relevant ads.</p>

<h3>3. Third-Party Services</h3>
<p><strong>Google AdSense:</strong> We display ads through Google AdSense to support the free operation of VidTweak. Google may use cookies and similar technologies to serve ads based on your browsing activity. You can learn more about Google's advertising practices at <a href="https://policies.google.com/technologies/ads">https://policies.google.com/technologies/ads</a>.</p>
<p><strong>Cloudflare:</strong> Our site is hosted on Cloudflare Pages, which may collect basic access logs (IP addresses, request timestamps) for security and performance purposes.</p>

<h3>4. Data Security</h3>
<p>Since we do not collect or store your files, there is no risk of your video or audio content being compromised through our service. Your files remain on your device at all times during processing.</p>

<h3>5. Children's Privacy</h3>
<p>VidTweak is not directed at children under the age of 13. We do not knowingly collect personal information from children.</p>

<h3>6. Changes to This Policy</h3>
<p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last updated" date.</p>

<h3>7. Contact Us</h3>
<p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      terms: {
        title: 'Terms of Use',
        metaTitle: 'Terms of Use | VidTweak',
        metaDescription: 'VidTweak terms of use. Read the terms and conditions for using our free online video editing tools.',
        content: `<h2>Terms of Use</h2>
<p><strong>Last updated:</strong> March 15, 2026</p>
<p>By using VidTweak ("the Service"), you agree to the following terms and conditions. Please read them carefully.</p>

<h3>1. Description of Service</h3>
<p>VidTweak provides free, browser-based video editing tools. All processing occurs locally on your device. We do not upload, store, or have access to any files you process.</p>

<h3>2. Acceptable Use</h3>
<p>You agree to use VidTweak only for lawful purposes. You are solely responsible for the content you process using our tools. You must not use VidTweak to process content that infringes on intellectual property rights, contains illegal material, or violates any applicable laws.</p>

<h3>3. Intellectual Property</h3>
<p>VidTweak and its original content, features, and functionality are owned by VidTweak and are protected by international copyright and other intellectual property laws. You retain full ownership and rights to any files you process using our tools.</p>

<h3>4. Disclaimer of Warranties</h3>
<p>VidTweak is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not guarantee that the Service will be uninterrupted, error-free, or that results will meet your specific requirements. Processing capabilities depend on your device's hardware and browser capabilities.</p>

<h3>5. Limitation of Liability</h3>
<p>To the fullest extent permitted by law, VidTweak shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service. Since all processing occurs on your device, we are not responsible for any data loss, file corruption, or device issues that may occur during processing.</p>

<h3>6. Third-Party Content</h3>
<p>VidTweak may display advertisements provided by third-party services (Google AdSense). We are not responsible for the content of these advertisements. Interaction with advertisers is solely between you and the advertiser.</p>

<h3>7. Modifications</h3>
<p>We reserve the right to modify or discontinue the Service at any time without notice. We may also update these Terms of Use from time to time. Continued use of the Service after changes constitutes acceptance of the new terms.</p>

<h3>8. Governing Law</h3>
<p>These terms shall be governed by and construed in accordance with the laws of Brazil, without regard to conflict of law principles.</p>

<h3>9. Contact</h3>
<p>For questions about these Terms, contact us at <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      about: {
        title: 'About VidTweak',
        metaTitle: 'About VidTweak — Free Private Video Tools',
        metaDescription: 'Learn about VidTweak, a suite of free online video editing tools that process everything in your browser. No uploads, no accounts, 100% private.',
        content: `<h2>About VidTweak</h2>
<p>VidTweak is a free suite of online video editing tools built with one core principle: <strong>your files should never leave your device</strong>.</p>

<h3>Our Mission</h3>
<p>We believe video editing should be accessible to everyone — without expensive software, without creating accounts, and most importantly, without sacrificing your privacy. VidTweak was created to provide professional-grade video tools that anyone can use directly in their web browser.</p>

<h3>How It Works</h3>
<p>VidTweak uses cutting-edge WebAssembly (WASM) technology to run FFmpeg — the industry-standard video processing library — directly in your browser. This means all video compression, conversion, trimming, merging, and editing happens on your device. Your files are never uploaded to any server, ensuring complete privacy and security.</p>

<h3>What We Offer</h3>
<p>Our suite includes 14 free video tools:</p>
<ul>
<li><strong>Compress Video</strong> — Reduce file size while maintaining quality</li>
<li><strong>Convert Video</strong> — Switch between MP4, WebM, MOV, and AVI formats</li>
<li><strong>Trim Video</strong> — Cut clips to the exact length you need</li>
<li><strong>Merge Videos</strong> — Combine multiple clips into one file</li>
<li><strong>Resize Video</strong> — Change resolution for any platform</li>
<li><strong>Crop Video</strong> — Remove unwanted areas from your video</li>
<li><strong>Change Speed</strong> — Speed up or slow down playback</li>
<li><strong>Rotate Video</strong> — Fix orientation or create effects</li>
<li><strong>Video to GIF</strong> — Create animated GIFs from video clips</li>
<li><strong>Extract Audio</strong> — Pull the audio track from any video</li>
<li><strong>Remove Audio</strong> — Create silent video clips</li>
<li><strong>Add Music</strong> — Overlay background audio on your videos</li>
<li><strong>Video Filters</strong> — Apply brightness, contrast, and color adjustments</li>
<li><strong>Video to MP3</strong> — Convert any video to MP3 audio</li>
</ul>

<h3>Privacy First</h3>
<p>Unlike most online video tools, VidTweak does not require you to upload your files. There are no accounts to create, no data collected, and no files stored on any server. Your content stays on your device — always.</p>

<h3>Contact</h3>
<p>Have questions, feedback, or suggestions? We would love to hear from you.</p>
<p>Email: <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a></p>`,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // BRAZILIAN PORTUGUESE
  // ---------------------------------------------------------------------------
  'pt-br': {
    site: {
      title: 'VidTweak — Ferramentas de Vídeo Online Grátis',
      description:
        'Comprima, converta, corte, recorte, junte, acelere, gire e extraia áudio de vídeos — tudo grátis, tudo no navegador. Sem upload.',
      heroTitle1: 'Ferramentas de Vídeo Online Grátis',
      heroTitle2: 'Sem Upload, 100% Privado',
      heroSubtitle:
        'Comprima, converta, corte, junte e edite vídeos direto no navegador. Seus arquivos nunca saem do seu dispositivo — rápido, grátis e totalmente privado.',
      privacyBadge:
        'Todo o processamento acontece no seu navegador — os arquivos nunca saem do seu dispositivo',
      useTool: 'Usar ferramenta',
      privacyFooter: 'Seus arquivos nunca saem do navegador',
      copyright: 'VidTweak. Todos os direitos reservados.',
      editTools: 'Ferramentas de Edição',
      convertTools: 'Conversão e Extração',
      audioTools: 'Ferramentas de Áudio',
      footerAbout: 'Sobre',
      footerPrivacy: 'Política de Privacidade',
      footerTerms: 'Termos de Uso',
      footerLegal: 'Legal',
      homeWhatTitle: 'O que é o VidTweak?',
      homeWhatContent: 'O VidTweak é um conjunto completo de ferramentas gratuitas de edição de vídeo online que funcionam inteiramente no seu navegador. Seja para comprimir um vídeo grande para enviar por e-mail, converter entre formatos, cortar clipes para redes sociais ou extrair áudio de uma gravação, o VidTweak tem a solução. Nossas ferramentas suportam os principais formatos de vídeo, incluindo MP4, WebM, MOV e AVI.',
      homePrivacyTitle: 'Sua Privacidade em Primeiro Lugar',
      homePrivacyContent: 'Diferente da maioria das ferramentas de vídeo online que exigem o upload dos seus arquivos para servidores remotos, o VidTweak processa tudo localmente no seu navegador usando tecnologia WebAssembly. Seus arquivos de vídeo e áudio nunca saem do seu dispositivo — jamais são enviados, armazenados ou acessados por qualquer pessoa. Sem contas, sem armazenamento em nuvem, sem coleta de dados.',
      homeFormatsTitle: 'Formatos e Recursos Suportados',
      homeFormatsContent: 'O VidTweak suporta uma ampla gama de formatos de vídeo: MP4 (H.264), WebM (VP8/VP9), MOV (QuickTime) e AVI. Você pode comprimir vídeos, converter entre formatos, cortar e aparar clipes, juntar vários vídeos, redimensionar para diferentes plataformas como Instagram, TikTok e YouTube, recortar áreas indesejadas, ajustar velocidade de reprodução, girar e espelhar, aplicar filtros visuais, extrair faixas de áudio, remover áudio, adicionar música de fundo e converter vídeos para GIF ou MP3.',
      homeWhyTitle: 'Por que Escolher o VidTweak?',
      homeWhyContent: 'O VidTweak é 100% gratuito, sem custos ocultos, marcas d\'água ou limites de tamanho de arquivo. Não há software para instalar — tudo funciona no seu navegador em qualquer dispositivo. O processamento é rápido graças ao FFmpeg WebAssembly, e seus arquivos permanecem completamente privados, pois nada é enviado para nenhum servidor.',
    },
    tools: {
      compress: {
        title: 'Comprimir Vídeo',
        description:
          'Reduza o tamanho do arquivo de vídeo mantendo a qualidade. Ideal para compartilhar e enviar.',
        metaTitle:
          'Comprimir Vídeo Online Grátis — Reduzir Tamanho de Vídeo | VidTweak',
        metaDescription:
          'Comprima vídeos grátis no navegador. Reduza o tamanho de arquivos MP4, WebM e MOV sem perder qualidade. Sem upload — 100% privado.',
        metaKeywords: [
          'comprimir vídeo',
          'reduzir tamanho de vídeo',
          'compressor de vídeo online',
          'diminuir vídeo',
          'comprimir vídeo grátis',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Comprimir Vídeo',
        processing: 'Comprimindo...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao comprimir o vídeo. Tente novamente.',
        complete: 'Compressão Concluída!',
        startOver: 'Começar de Novo',
      },
      convert: {
        title: 'Converter Vídeo',
        description:
          'Converta vídeos entre formatos populares como MP4, WebM, MOV e AVI.',
        metaTitle:
          'Converter Vídeo Online Grátis — Conversor MP4, WebM, MOV | VidTweak',
        metaDescription:
          'Converta vídeos entre MP4, WebM, MOV e AVI grátis. Funciona no navegador, sem upload necessário. Rápido e privado.',
        metaKeywords: [
          'converter vídeo',
          'conversor de vídeo online',
          'mp4 para webm',
          'converter formato de vídeo',
          'conversor de vídeo grátis',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Converter Vídeo',
        processing: 'Convertendo...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao converter o vídeo. Tente novamente.',
        complete: 'Conversão Concluída!',
        startOver: 'Começar de Novo',
      },
      merge: {
        title: 'Juntar Vídeos',
        description:
          'Combine vários clipes de vídeo em um único arquivo de forma rápida e fácil.',
        metaTitle:
          'Juntar Vídeos Online Grátis — Combinar Clips de Vídeo | VidTweak',
        metaDescription:
          'Junte e combine vários vídeos em um único arquivo grátis. Funciona no navegador — sem upload, sem marca d\'água. Privado e rápido.',
        metaKeywords: [
          'juntar vídeos',
          'combinar vídeos',
          'unir vídeos online',
          'mesclar vídeos grátis',
          'juntar clips de vídeo',
        ],
        dropLabel: 'Solte seus vídeos aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Juntar Vídeos',
        processing: 'Juntando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione arquivos de vídeo válidos.',
        errorFailed: 'Falha ao juntar os vídeos. Tente novamente.',
        complete: 'Junção Concluída!',
        startOver: 'Começar de Novo',
      },
      trim: {
        title: 'Cortar Vídeo',
        description:
          'Corte e recorte vídeos no tamanho exato que você precisa. Remova partes indesejadas fácilmente.',
        metaTitle:
          'Cortar Vídeo Online Grátis — Recortar e Aparar Vídeo | VidTweak',
        metaDescription:
          'Corte e recorte vídeos grátis no navegador. Defina pontos de início e fim para manter exatamente o que precisa. Sem upload, totalmente privado.',
        metaKeywords: [
          'cortar vídeo',
          'recortar vídeo online',
          'aparar vídeo grátis',
          'cortar trecho de vídeo',
          'editar vídeo online',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Cortar Vídeo',
        processing: 'Cortando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao cortar o vídeo. Tente novamente.',
        complete: 'Corte Concluído!',
        startOver: 'Começar de Novo',
      },
      resize: {
        title: 'Redimensionar Vídeo',
        description:
          'Altere a resolução e as dimensões do vídeo. Redimensione para redes sociais, web ou qualquer plataforma.',
        metaTitle:
          'Redimensionar Vídeo Online Grátis — Alterar Resolução | VidTweak',
        metaDescription:
          'Redimensione vídeos grátis. Altere resolução e dimensões para Instagram, TikTok, YouTube e mais. No navegador, totalmente privado.',
        metaKeywords: [
          'redimensionar vídeo',
          'mudar resolução de vídeo',
          'redimensionar vídeo online',
          'escalar vídeo',
          'redimensionar vídeo para instagram',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Redimensionar Vídeo',
        processing: 'Redimensionando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao redimensionar o vídeo. Tente novamente.',
        complete: 'Redimensionamento Concluído!',
        startOver: 'Começar de Novo',
      },
      crop: {
        title: 'Recortar Vídeo',
        description:
          'Recorte vídeos para remover áreas indesejadas. Foque no conteúdo que importa.',
        metaTitle:
          'Recortar Vídeo Online Grátis — Remover Áreas Indesejadas | VidTweak',
        metaDescription:
          'Recorte vídeos grátis no navegador. Remova barras pretas, bordas indesejadas e foque no que importa. Sem upload, 100% privado.',
        metaKeywords: [
          'recortar vídeo',
          'crop vídeo online',
          'remover barras pretas',
          'recortar vídeo grátis',
          'cortar bordas de vídeo',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Recortar Vídeo',
        processing: 'Recortando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao recortar o vídeo. Tente novamente.',
        complete: 'Recorte Concluído!',
        startOver: 'Começar de Novo',
      },
      speed: {
        title: 'Alterar Velocidade do Vídeo',
        description:
          'Acelere ou desacelere vídeos. Crie efeitos de câmera lenta ou time-lapse.',
        metaTitle:
          'Alterar Velocidade do Vídeo Online Grátis — Acelerar ou Desacelerar | VidTweak',
        metaDescription:
          'Acelere ou desacelere vídeos grátis. Crie efeitos de câmera lenta ou time-lapse no navegador. Sem upload necessário.',
        metaKeywords: [
          'alterar velocidade do vídeo',
          'acelerar vídeo',
          'desacelerar vídeo',
          'câmera lenta vídeo',
          'mudar velocidade vídeo',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Alterar Velocidade',
        processing: 'Processando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed:
          'Falha ao alterar a velocidade do vídeo. Tente novamente.',
        complete: 'Processamento Concluído!',
        startOver: 'Começar de Novo',
      },
      rotate: {
        title: 'Girar Vídeo',
        description:
          'Gire ou inverta vídeos em 90, 180 ou 270 graus. Corrija a orientação instantaneamente.',
        metaTitle:
          'Girar Vídeo Online Grátis — Rotacionar 90°/180° | VidTweak',
        metaDescription:
          'Gire e inverta vídeos grátis. Corrija vídeos de lado, gire 90, 180 ou 270 graus no navegador. Sem upload necessário.',
        metaKeywords: [
          'girar vídeo',
          'rotacionar vídeo',
          'girar vídeo 90 graus',
          'corrigir vídeo de lado',
          'girar vídeo online',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Girar Vídeo',
        processing: 'Girando...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao girar o vídeo. Tente novamente.',
        complete: 'Rotação Concluída!',
        startOver: 'Começar de Novo',
      },
      'video-to-gif': {
        title: 'Vídeo para GIF',
        description:
          'Converta clipes de vídeo em GIFs animados. Crie GIFs compartilháveis de qualquer vídeo.',
        metaTitle:
          'Converter Vídeo para GIF Online Grátis — Criar GIFs | VidTweak',
        metaDescription:
          'Converta vídeos para GIFs animados grátis. Crie GIFs de alta qualidade a partir de MP4, WebM e MOV no navegador. Privado e rápido.',
        metaKeywords: [
          'vídeo para gif',
          'converter vídeo para gif',
          'criar gif',
          'mp4 para gif',
          'fazer gif de vídeo',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Criar GIF',
        processing: 'Criando GIF...',
        downloadBtn: 'Baixar GIF',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao criar o GIF. Tente novamente.',
        complete: 'GIF Criado!',
        startOver: 'Começar de Novo',
      },
      'extract-audio': {
        title: 'Extrair Áudio',
        description:
          'Extraia a faixa de áudio de qualquer vídeo e salve como arquivo separado.',
        metaTitle:
          'Extrair Áudio de Vídeo Online Grátis — Obter Faixa de Áudio | VidTweak',
        metaDescription:
          'Extraia áudio de vídeos grátis. Salve faixas de áudio de MP4, WebM e MOV. No navegador, sem upload necessário.',
        metaKeywords: [
          'extrair áudio de vídeo',
          'tirar áudio de vídeo',
          'vídeo para áudio',
          'separar áudio do vídeo',
          'extrair som de vídeo',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Extrair Áudio',
        processing: 'Extraindo...',
        downloadBtn: 'Baixar Áudio',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao extrair o áudio. Tente novamente.',
        complete: 'Extração Concluída!',
        startOver: 'Começar de Novo',
      },
      'remove-audio': {
        title: 'Remover Áudio',
        description:
          'Remova o áudio de vídeos para criar clipes silenciosos. Mantenha o vídeo, remova o som.',
        metaTitle:
          'Remover Áudio de Vídeo Online Grátis — Silenciar Vídeo | VidTweak',
        metaDescription:
          'Remova o áudio de vídeos grátis. Crie clipes de vídeo silenciosos no navegador. Sem upload, sem marca d\'água, totalmente privado.',
        metaKeywords: [
          'remover áudio de vídeo',
          'silenciar vídeo',
          'tirar som do vídeo',
          'vídeo sem áudio',
          'remover som de vídeo',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Remover Áudio',
        processing: 'Removendo áudio...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao remover o áudio. Tente novamente.',
        complete: 'Áudio Removido!',
        startOver: 'Começar de Novo',
      },
      'add-music': {
        title: 'Adicionar Música ao Vídeo',
        description:
          'Adicione música de fundo ou faixas de áudio aos seus vídeos. Substitua ou misture o áudio fácilmente.',
        metaTitle:
          'Adicionar Música ao Vídeo Online Grátis — Áudio de Fundo | VidTweak',
        metaDescription:
          'Adicione música ou áudio a vídeos grátis. Sobreponha faixas de fundo, substitua o áudio no navegador. Privado — nenhum arquivo enviado.',
        metaKeywords: [
          'adicionar música ao vídeo',
          'colocar áudio no vídeo',
          'música de fundo vídeo',
          'sobrepor áudio em vídeo',
          'adicionar som ao vídeo',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Adicionar Música',
        processing: 'Adicionando música...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao adicionar música. Tente novamente.',
        complete: 'Música Adicionada!',
        startOver: 'Começar de Novo',
      },
      filters: {
        title: 'Filtros de Vídeo',
        description:
          'Aplique filtros visuais e efeitos aos seus vídeos. Ajuste brilho, contraste e muito mais.',
        metaTitle:
          'Filtros de Vídeo Online Grátis — Aplicar Efeitos e Ajustes | VidTweak',
        metaDescription:
          'Aplique filtros e efeitos visuais em vídeos grátis. Ajuste brilho, contraste, saturação e mais no navegador. Totalmente privado.',
        metaKeywords: [
          'filtros de vídeo',
          'efeitos de vídeo online',
          'ajustar brilho vídeo',
          'correção de cor vídeo',
          'filtro de vídeo grátis',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Aplicar Filtros',
        processing: 'Aplicando filtros...',
        downloadBtn: 'Baixar',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao aplicar os filtros. Tente novamente.',
        complete: 'Filtros Aplicados!',
        startOver: 'Começar de Novo',
      },
      'video-to-mp3': {
        title: 'Vídeo para MP3',
        description:
          'Converta qualquer vídeo para o formato de áudio MP3. Extraia músicas e áudio de vídeos fácilmente.',
        metaTitle:
          'Converter Vídeo para MP3 Online Grátis — Extrair MP3 | VidTweak',
        metaDescription:
          'Converta vídeo para MP3 grátis. Extraia áudio de vídeos MP4, WebM e MOV como arquivos MP3. No navegador, sem upload.',
        metaKeywords: [
          'vídeo para mp3',
          'converter vídeo para mp3',
          'mp4 para mp3',
          'extrair mp3 de vídeo',
          'conversor vídeo para mp3',
        ],
        dropLabel: 'Solte seu vídeo aqui',
        dropSublabel: 'MP4, WebM, MOV, AVI suportados',
        privacyNote:
          'Os arquivos são processados localmente e nunca são enviados',
        processBtn: 'Converter para MP3',
        processing: 'Convertendo para MP3...',
        downloadBtn: 'Baixar MP3',
        errorInvalid: 'Selecione um arquivo de vídeo válido.',
        errorFailed: 'Falha ao converter para MP3. Tente novamente.',
        complete: 'Conversão Concluída!',
        startOver: 'Começar de Novo',
      },
    },
    pages: {
      privacy: {
        title: 'Política de Privacidade',
        metaTitle: 'Política de Privacidade | VidTweak',
        metaDescription: 'Política de privacidade do VidTweak. Saiba como protegemos seus dados. Todo o processamento de vídeo acontece no seu navegador — nenhum arquivo é enviado.',
        content: `<h2>Política de Privacidade</h2>
<p><strong>Última atualização:</strong> 15 de março de 2026</p>
<p>O VidTweak ("nós") opera o site vidtweak.com. Esta Política de Privacidade explica como coletamos, usamos e protegemos informações quando você utiliza nosso serviço.</p>

<h3>1. Como o VidTweak Funciona</h3>
<p>O VidTweak oferece ferramentas gratuitas de edição de vídeo online que funcionam inteiramente no seu navegador. Todo o processamento de vídeo e áudio é realizado localmente no seu dispositivo usando tecnologia WebAssembly (FFmpeg WASM). <strong>Seus arquivos nunca são enviados para nenhum servidor.</strong></p>

<h3>2. Informações que Coletamos</h3>
<p><strong>Arquivos:</strong> NÃO coletamos, enviamos, armazenamos ou acessamos nenhum arquivo de vídeo, áudio ou outro que você processe usando o VidTweak.</p>
<p><strong>Análises:</strong> Podemos usar análises que respeitam a privacidade para entender padrões gerais de uso. Esses dados são agregados e anônimos.</p>
<p><strong>Cookies:</strong> Usamos cookies mínimos para funcionalidade essencial. Serviços de publicidade de terceiros (Google AdSense) podem utilizar cookies para exibir anúncios relevantes.</p>

<h3>3. Serviços de Terceiros</h3>
<p><strong>Google AdSense:</strong> Exibimos anúncios através do Google AdSense para manter o VidTweak gratuito. O Google pode usar cookies para exibir anúncios com base na sua atividade de navegação.</p>
<p><strong>Cloudflare:</strong> Nosso site é hospedado no Cloudflare Pages, que pode coletar registros básicos de acesso para fins de segurança e desempenho.</p>

<h3>4. Segurança dos Dados</h3>
<p>Como não coletamos nem armazenamos seus arquivos, não há risco de seu conteúdo ser comprometido através do nosso serviço.</p>

<h3>5. Privacidade de Crianças</h3>
<p>O VidTweak não é direcionado a crianças menores de 13 anos. Não coletamos intencionalmente informações pessoais de crianças.</p>

<h3>6. Alterações nesta Política</h3>
<p>Podemos atualizar esta Política de Privacidade periodicamente. As alterações serão publicadas nesta página.</p>

<h3>7. Contato</h3>
<p>Em caso de dúvidas, entre em contato pelo e-mail <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      terms: {
        title: 'Termos de Uso',
        metaTitle: 'Termos de Uso | VidTweak',
        metaDescription: 'Termos de uso do VidTweak. Leia os termos e condições para o uso das nossas ferramentas gratuitas de edição de vídeo.',
        content: `<h2>Termos de Uso</h2>
<p><strong>Última atualização:</strong> 15 de março de 2026</p>
<p>Ao usar o VidTweak ("o Serviço"), você concorda com os seguintes termos e condições.</p>

<h3>1. Descrição do Serviço</h3>
<p>O VidTweak oferece ferramentas gratuitas de edição de vídeo baseadas no navegador. Todo o processamento ocorre localmente no seu dispositivo. Não enviamos, armazenamos ou temos acesso a nenhum arquivo que você processe.</p>

<h3>2. Uso Aceitável</h3>
<p>Você concorda em usar o VidTweak apenas para fins legais. Você é o único responsável pelo conteúdo que processa usando nossas ferramentas.</p>

<h3>3. Propriedade Intelectual</h3>
<p>O VidTweak e seu conteúdo original são de propriedade do VidTweak e protegidos por leis de direitos autorais. Você mantém a propriedade total dos arquivos que processa.</p>

<h3>4. Isenção de Garantias</h3>
<p>O VidTweak é fornecido "como está" sem garantias de qualquer tipo. Não garantimos que o Serviço será ininterrupto ou livre de erros.</p>

<h3>5. Limitação de Responsabilidade</h3>
<p>Na extensão máxima permitida por lei, o VidTweak não será responsável por danos indiretos, incidentais ou consequenciais decorrentes do uso do Serviço.</p>

<h3>6. Conteúdo de Terceiros</h3>
<p>O VidTweak pode exibir anúncios de serviços de terceiros (Google AdSense). Não somos responsáveis pelo conteúdo desses anúncios.</p>

<h3>7. Modificações</h3>
<p>Reservamo-nos o direito de modificar ou descontinuar o Serviço a qualquer momento. O uso continuado após alterações constitui aceitação dos novos termos.</p>

<h3>8. Lei Aplicável</h3>
<p>Estes termos são regidos pelas leis do Brasil.</p>

<h3>9. Contato</h3>
<p>Para dúvidas sobre estes Termos, entre em contato pelo e-mail <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      about: {
        title: 'Sobre o VidTweak',
        metaTitle: 'Sobre o VidTweak — Ferramentas de Vídeo Gratuitas e Privadas',
        metaDescription: 'Conheça o VidTweak, um conjunto de ferramentas gratuitas de edição de vídeo que processam tudo no seu navegador. Sem uploads, sem contas, 100% privado.',
        content: `<h2>Sobre o VidTweak</h2>
<p>O VidTweak é um conjunto gratuito de ferramentas de edição de vídeo online construído com um princípio central: <strong>seus arquivos nunca devem sair do seu dispositivo</strong>.</p>

<h3>Nossa Missão</h3>
<p>Acreditamos que a edição de vídeo deve ser acessível a todos — sem software caro, sem criar contas e, acima de tudo, sem sacrificar sua privacidade. O VidTweak foi criado para oferecer ferramentas de vídeo de nível profissional que qualquer pessoa pode usar direto no navegador.</p>

<h3>Como Funciona</h3>
<p>O VidTweak usa tecnologia WebAssembly (WASM) de ponta para executar o FFmpeg — a biblioteca padrão da indústria para processamento de vídeo — diretamente no seu navegador. Isso significa que toda compressão, conversão, corte, junção e edição de vídeo acontece no seu dispositivo. Seus arquivos nunca são enviados para nenhum servidor.</p>

<h3>O que Oferecemos</h3>
<p>Nosso conjunto inclui 14 ferramentas de vídeo gratuitas: Comprimir Vídeo, Converter Vídeo, Cortar Vídeo, Unir Vídeos, Redimensionar Vídeo, Recortar Vídeo, Alterar Velocidade, Girar Vídeo, Vídeo para GIF, Extrair Áudio, Remover Áudio, Adicionar Música, Filtros de Vídeo e Vídeo para MP3.</p>

<h3>Privacidade em Primeiro Lugar</h3>
<p>Diferente da maioria das ferramentas de vídeo online, o VidTweak não exige que você envie seus arquivos. Não há contas para criar, dados coletados ou arquivos armazenados em servidores. Seu conteúdo permanece no seu dispositivo — sempre.</p>

<h3>Contato</h3>
<p>Tem perguntas, feedback ou sugestões? Adoraríamos ouvir de você.</p>
<p>E-mail: <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a></p>`,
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
        'Comprime, convierte, recorta, une y edita videos directamente en tu navegador. Tus archivos nunca salen de tu dispositivo — rápido, gratis y completamente privado.',
      privacyBadge:
        'Todo el procesamiento ocurre en tu navegador — los archivos nunca salen de tu dispositivo',
      useTool: 'Usar herramienta',
      privacyFooter: 'Tus archivos nunca salen de tu navegador',
      copyright: 'VidTweak. Todos los derechos reservados.',
      editTools: 'Herramientas de Edición',
      convertTools: 'Conversión y Extracción',
      audioTools: 'Herramientas de Audio',
      footerAbout: 'Acerca de',
      footerPrivacy: 'Política de Privacidad',
      footerTerms: 'Términos de Uso',
      footerLegal: 'Legal',
      homeWhatTitle: '¿Qué es VidTweak?',
      homeWhatContent: 'VidTweak es un conjunto completo de herramientas gratuitas de edición de vídeo en línea que funcionan completamente en tu navegador. Ya sea que necesites comprimir un vídeo grande para enviar por correo electrónico, convertir entre formatos, recortar clips para redes sociales o extraer audio de una grabación, VidTweak tiene la solución. Nuestras herramientas soportan los principales formatos de vídeo, incluyendo MP4, WebM, MOV y AVI.',
      homePrivacyTitle: 'Tu Privacidad es lo Primero',
      homePrivacyContent: 'A diferencia de la mayoría de herramientas de vídeo en línea que requieren subir archivos a servidores remotos, VidTweak procesa todo localmente en tu navegador usando tecnología WebAssembly. Tus archivos de vídeo y audio nunca salen de tu dispositivo — nunca se suben, almacenan ni acceden por terceros. Sin cuentas, sin almacenamiento en la nube, sin recolección de datos.',
      homeFormatsTitle: 'Formatos y Funciones Compatibles',
      homeFormatsContent: 'VidTweak soporta una amplia gama de formatos de vídeo: MP4 (H.264), WebM (VP8/VP9), MOV (QuickTime) y AVI. Puedes comprimir vídeos, convertir entre formatos, cortar y recortar clips, unir varios vídeos, redimensionar para diferentes plataformas como Instagram, TikTok y YouTube, recortar áreas no deseadas, ajustar la velocidad de reproducción, girar y voltear, aplicar filtros visuales, extraer pistas de audio, eliminar audio, agregar música de fondo y convertir vídeos a GIF o MP3.',
      homeWhyTitle: '¿Por qué Elegir VidTweak?',
      homeWhyContent: 'VidTweak es 100% gratuito, sin costos ocultos, marcas de agua ni límites de tamaño de archivo. No hay software que instalar — todo funciona en tu navegador en cualquier dispositivo. El procesamiento es rápido gracias a FFmpeg WebAssembly, y tus archivos permanecen completamente privados ya que nada se sube a ningún servidor.',
    },
    tools: {
      compress: {
        title: 'Comprimir Video',
        description:
          'Reduce el tamaño del archivo de video manteniendo la calidad. Ideal para compartir y subir.',
        metaTitle:
          'Comprimir Video Online Gratis — Reducir Tamaño de Video | VidTweak',
        metaDescription:
          'Comprime videos gratis en tu navegador. Reduce el tamaño de MP4, WebM y MOV sin perder calidad. Sin subir archivos — 100% privado.',
        metaKeywords: [
          'comprimir video',
          'reducir tamaño de video',
          'compresor de video online',
          'achica video',
          'comprimir video gratis',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Comprimir Video',
        processing: 'Comprimiendo...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al comprimir el video. Inténtalo de nuevo.',
        complete: '¡Compresión Completada!',
        startOver: 'Empezar de Nuevo',
      },
      convert: {
        title: 'Convertir Video',
        description:
          'Convierte videos entre formatos populares como MP4, WebM, MOV y AVI.',
        metaTitle:
          'Convertir Video Online Gratis — Conversor MP4, WebM, MOV | VidTweak',
        metaDescription:
          'Convierte videos entre MP4, WebM, MOV y AVI gratis. Funciona en tu navegador, sin subir archivos. Rápido y privado.',
        metaKeywords: [
          'convertir video',
          'conversor de video online',
          'mp4 a webm',
          'convertir formato de video',
          'conversor de video gratis',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Convertir Video',
        processing: 'Convirtiendo...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al convertir el video. Inténtalo de nuevo.',
        complete: '¡Conversión Completada!',
        startOver: 'Empezar de Nuevo',
      },
      merge: {
        title: 'Unir Videos',
        description:
          'Combina varios clips de video en un solo archivo de forma rápida y sencilla.',
        metaTitle:
          'Unir Videos Online Gratis — Combinar Clips de Video | VidTweak',
        metaDescription:
          'Une y combina varios videos en un solo archivo gratis. Funciona en tu navegador — sin subir archivos, sin marca de agua. Privado y rápido.',
        metaKeywords: [
          'unir videos',
          'combinar videos',
          'juntar videos online',
          'fusionar videos gratis',
          'unir clips de video',
        ],
        dropLabel: 'Suelta tus videos aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Unir Videos',
        processing: 'Uniendo...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona archivos de video válidos.',
        errorFailed: 'Error al unir los videos. Inténtalo de nuevo.',
        complete: '¡Unión Completada!',
        startOver: 'Empezar de Nuevo',
      },
      trim: {
        title: 'Recortar Video',
        description:
          'Corta y recorta videos a la duración exacta que necesitas. Elimina partes no deseadas fácilmente.',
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
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Recortar Video',
        processing: 'Recortando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al recortar el video. Inténtalo de nuevo.',
        complete: '¡Recorte Completado!',
        startOver: 'Empezar de Nuevo',
      },
      resize: {
        title: 'Redimensionar Video',
        description:
          'Cambia la resolución y las dimensiones del video. Redimensiona para redes sociales, web o cualquier plataforma.',
        metaTitle:
          'Redimensionar Video Online Gratis — Cambiar Resolución | VidTweak',
        metaDescription:
          'Redimensiona videos gratis. Cambia la resolución y dimensiones para Instagram, TikTok, YouTube y más. En tu navegador, totalmente privado.',
        metaKeywords: [
          'redimensionar video',
          'cambiar resolución de video',
          'redimensionar video online',
          'escalar video',
          'redimensionar video para instagram',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Redimensionar Video',
        processing: 'Redimensionando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al redimensionar el video. Inténtalo de nuevo.',
        complete: '¡Redimensión Completada!',
        startOver: 'Empezar de Nuevo',
      },
      crop: {
        title: 'Recortar Área de Video',
        description:
          'Recorta videos para eliminar áreas no deseadas. Enfócate en el contenido que importa.',
        metaTitle:
          'Recortar Área de Video Online Gratis — Eliminar Bordes | VidTweak',
        metaDescription:
          'Recorta el área de videos gratis en tu navegador. Elimina barras negras, bordes no deseados y enfócate en lo importante. Sin subir archivos, 100% privado.',
        metaKeywords: [
          'recortar área video',
          'crop video online',
          'eliminar barras negras',
          'recortar video gratis',
          'cortar bordes de video',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Recortar Área',
        processing: 'Recortando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al recortar el video. Inténtalo de nuevo.',
        complete: '¡Recorte Completado!',
        startOver: 'Empezar de Nuevo',
      },
      speed: {
        title: 'Cambiar Velocidad del Video',
        description:
          'Acelera o ralentiza videos. Crea efectos de cámara lenta o time-lapse.',
        metaTitle:
          'Cambiar Velocidad del Video Online Gratis — Acelerar o Ralentizar | VidTweak',
        metaDescription:
          'Acelera o ralentiza videos gratis. Crea efectos de cámara lenta o time-lapse en tu navegador. Sin subir archivos.',
        metaKeywords: [
          'cambiar velocidad video',
          'acelerar video',
          'ralentizar video',
          'cámara lenta video',
          'cambiar velocidad video online',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Cambiar Velocidad',
        processing: 'Procesando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed:
          'Error al cambiar la velocidad del video. Inténtalo de nuevo.',
        complete: '¡Procesamiento Completado!',
        startOver: 'Empezar de Nuevo',
      },
      rotate: {
        title: 'Girar Video',
        description:
          'Gira o voltea videos 90, 180 o 270 grados. Corrige la orientación al instante.',
        metaTitle:
          'Girar Video Online Gratis — Rotar 90°/180° | VidTweak',
        metaDescription:
          'Gira y voltea videos gratis. Corrige videos al revés, gira 90, 180 o 270 grados en tu navegador. Sin subir archivos.',
        metaKeywords: [
          'girar video',
          'rotar video',
          'girar video 90 grados',
          'corregir video al revés',
          'girar video online',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Girar Video',
        processing: 'Girando...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al girar el video. Inténtalo de nuevo.',
        complete: '¡Giro Completado!',
        startOver: 'Empezar de Nuevo',
      },
      'video-to-gif': {
        title: 'Video a GIF',
        description:
          'Convierte clips de video en GIFs animados. Crea GIFs para compartir desde cualquier video.',
        metaTitle:
          'Convertir Video a GIF Online Gratis — Crear GIFs | VidTweak',
        metaDescription:
          'Convierte videos a GIFs animados gratis. Crea GIFs de alta calidad desde MP4, WebM y MOV en tu navegador. Privado y rápido.',
        metaKeywords: [
          'video a gif',
          'convertir video a gif',
          'crear gif',
          'mp4 a gif',
          'hacer gif de video',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Crear GIF',
        processing: 'Creando GIF...',
        downloadBtn: 'Descargar GIF',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al crear el GIF. Inténtalo de nuevo.',
        complete: '¡GIF Creado!',
        startOver: 'Empezar de Nuevo',
      },
      'extract-audio': {
        title: 'Extraer Audio',
        description:
          'Extrae la pista de audio de cualquier video y guárdala como archivo separado.',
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
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Extraer Audio',
        processing: 'Extrayendo...',
        downloadBtn: 'Descargar Audio',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al extraer el audio. Inténtalo de nuevo.',
        complete: '¡Extracción Completada!',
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
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Eliminar Audio',
        processing: 'Eliminando audio...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al eliminar el audio. Inténtalo de nuevo.',
        complete: '¡Audio Eliminado!',
        startOver: 'Empezar de Nuevo',
      },
      'add-music': {
        title: 'Agregar Música al Video',
        description:
          'Agrega música de fondo o pistas de audio a tus videos. Reemplaza o mezcla el audio fácilmente.',
        metaTitle:
          'Agregar Música al Video Online Gratis — Audio de Fondo | VidTweak',
        metaDescription:
          'Agrega música o audio a videos gratis. Superpone pistas de fondo, reemplaza el audio en tu navegador. Privado — ningún archivo se sube.',
        metaKeywords: [
          'agregar música al video',
          'poner audio al video',
          'música de fondo video',
          'superponer audio en video',
          'agregar sonido al video',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Agregar Música',
        processing: 'Agregando música...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al agregar música. Inténtalo de nuevo.',
        complete: '¡Música Agregada!',
        startOver: 'Empezar de Nuevo',
      },
      filters: {
        title: 'Filtros de Video',
        description:
          'Aplica filtros visuales y efectos a tus videos. Ajusta brillo, contraste y más.',
        metaTitle:
          'Filtros de Video Online Gratis — Aplicar Efectos y Ajustes | VidTweak',
        metaDescription:
          'Aplica filtros y efectos visuales a videos gratis. Ajusta brillo, contraste, saturación y más en tu navegador. Completamente privado.',
        metaKeywords: [
          'filtros de video',
          'efectos de video online',
          'ajustar brillo video',
          'corrección de color video',
          'filtro de video gratis',
        ],
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Aplicar Filtros',
        processing: 'Aplicando filtros...',
        downloadBtn: 'Descargar',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al aplicar los filtros. Inténtalo de nuevo.',
        complete: '¡Filtros Aplicados!',
        startOver: 'Empezar de Nuevo',
      },
      'video-to-mp3': {
        title: 'Video a MP3',
        description:
          'Convierte cualquier video a formato de audio MP3. Extrae música y audio de videos fácilmente.',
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
        dropLabel: 'Suelta tu video aquí',
        dropSublabel: 'MP4, WebM, MOV, AVI compatibles',
        privacyNote:
          'Los archivos se procesan localmente y nunca se suben',
        processBtn: 'Convertir a MP3',
        processing: 'Convirtiendo a MP3...',
        downloadBtn: 'Descargar MP3',
        errorInvalid: 'Selecciona un archivo de video válido.',
        errorFailed: 'Error al convertir a MP3. Inténtalo de nuevo.',
        complete: '¡Conversión Completada!',
        startOver: 'Empezar de Nuevo',
      },
    },
    pages: {
      privacy: {
        title: 'Política de Privacidad',
        metaTitle: 'Política de Privacidad | VidTweak',
        metaDescription: 'Política de privacidad de VidTweak. Descubre cómo protegemos tus datos. Todo el procesamiento de vídeo ocurre en tu navegador — ningún archivo se sube.',
        content: `<h2>Política de Privacidad</h2>
<p><strong>Última actualización:</strong> 15 de marzo de 2026</p>
<p>VidTweak ("nosotros") opera el sitio web vidtweak.com. Esta Política de Privacidad explica cómo recopilamos, usamos y protegemos la información cuando utilizas nuestro servicio.</p>

<h3>1. Cómo Funciona VidTweak</h3>
<p>VidTweak ofrece herramientas gratuitas de edición de vídeo en línea que funcionan completamente en tu navegador. Todo el procesamiento se realiza localmente en tu dispositivo usando tecnología WebAssembly. <strong>Tus archivos nunca se suben a ningún servidor.</strong></p>

<h3>2. Información que Recopilamos</h3>
<p><strong>Archivos:</strong> NO recopilamos, subimos, almacenamos ni accedemos a ningún archivo que proceses con VidTweak.</p>
<p><strong>Análisis:</strong> Podemos usar análisis que respeten la privacidad para comprender patrones generales de uso.</p>
<p><strong>Cookies:</strong> Usamos cookies mínimas para funcionalidad esencial. Servicios de publicidad de terceros (Google AdSense) pueden usar cookies para mostrar anuncios relevantes.</p>

<h3>3. Servicios de Terceros</h3>
<p><strong>Google AdSense:</strong> Mostramos anuncios a través de Google AdSense. Google puede usar cookies para mostrar anuncios basados en tu actividad de navegación.</p>
<p><strong>Cloudflare:</strong> Nuestro sitio está alojado en Cloudflare Pages, que puede recopilar registros básicos de acceso para fines de seguridad.</p>

<h3>4. Seguridad de Datos</h3>
<p>Como no recopilamos ni almacenamos tus archivos, no existe riesgo de que tu contenido se vea comprometido a través de nuestro servicio.</p>

<h3>5. Privacidad de Menores</h3>
<p>VidTweak no está dirigido a menores de 13 años.</p>

<h3>6. Cambios en esta Política</h3>
<p>Podemos actualizar esta Política de Privacidad periódicamente.</p>

<h3>7. Contacto</h3>
<p>Para preguntas, contáctanos en <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      terms: {
        title: 'Términos de Uso',
        metaTitle: 'Términos de Uso | VidTweak',
        metaDescription: 'Términos de uso de VidTweak. Lee los términos y condiciones para usar nuestras herramientas gratuitas de edición de vídeo.',
        content: `<h2>Términos de Uso</h2>
<p><strong>Última actualización:</strong> 15 de marzo de 2026</p>
<p>Al usar VidTweak ("el Servicio"), aceptas los siguientes términos y condiciones.</p>

<h3>1. Descripción del Servicio</h3>
<p>VidTweak ofrece herramientas gratuitas de edición de vídeo basadas en el navegador. Todo el procesamiento ocurre localmente en tu dispositivo.</p>

<h3>2. Uso Aceptable</h3>
<p>Aceptas usar VidTweak solo para fines legales. Eres el único responsable del contenido que proceses usando nuestras herramientas.</p>

<h3>3. Propiedad Intelectual</h3>
<p>VidTweak y su contenido original son propiedad de VidTweak. Mantienes la propiedad total de los archivos que proceses.</p>

<h3>4. Exención de Garantías</h3>
<p>VidTweak se proporciona "tal cual" sin garantías de ningún tipo.</p>

<h3>5. Limitación de Responsabilidad</h3>
<p>VidTweak no será responsable por daños indirectos, incidentales o consecuentes derivados del uso del Servicio.</p>

<h3>6. Contenido de Terceros</h3>
<p>VidTweak puede mostrar anuncios de servicios de terceros (Google AdSense).</p>

<h3>7. Modificaciones</h3>
<p>Nos reservamos el derecho de modificar o discontinuar el Servicio en cualquier momento.</p>

<h3>8. Ley Aplicable</h3>
<p>Estos términos se rigen por las leyes de Brasil.</p>

<h3>9. Contacto</h3>
<p>Para preguntas, contáctanos en <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      about: {
        title: 'Acerca de VidTweak',
        metaTitle: 'Acerca de VidTweak — Herramientas de Vídeo Gratuitas y Privadas',
        metaDescription: 'Conoce VidTweak, un conjunto de herramientas gratuitas de edición de vídeo que procesan todo en tu navegador. Sin subidas, sin cuentas, 100% privado.',
        content: `<h2>Acerca de VidTweak</h2>
<p>VidTweak es un conjunto gratuito de herramientas de edición de vídeo en línea construido con un principio central: <strong>tus archivos nunca deben salir de tu dispositivo</strong>.</p>

<h3>Nuestra Misión</h3>
<p>Creemos que la edición de vídeo debe ser accesible para todos — sin software costoso, sin crear cuentas y, lo más importante, sin sacrificar tu privacidad.</p>

<h3>Cómo Funciona</h3>
<p>VidTweak usa tecnología WebAssembly (WASM) para ejecutar FFmpeg directamente en tu navegador. Todo el procesamiento ocurre en tu dispositivo. Tus archivos nunca se suben a ningún servidor.</p>

<h3>Privacidad Primero</h3>
<p>No hay cuentas que crear, datos recopilados ni archivos almacenados en servidores. Tu contenido permanece en tu dispositivo — siempre.</p>

<h3>Contacto</h3>
<p>¿Tienes preguntas o sugerencias? Nos encantaría escucharte.</p>
<p>Correo: <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a></p>`,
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
        'Videos komprimieren, konvertieren, schneiden, zusammenfügen, beschleunigen, drehen und Audio extrahieren — alles kostenlos, alles im Browser. Kein Upload erforderlich.',
      heroTitle1: 'Kostenlose Online-Videowerkzeuge',
      heroTitle2: 'Kein Upload, 100% Privat',
      heroSubtitle:
        'Komprimieren, konvertieren, schneiden, zusammenfügen und bearbeiten Sie Videos direkt in Ihrem Browser. Ihre Dateien verlassen niemals Ihr Gerät — schnell, kostenlos und völlig privat.',
      privacyBadge:
        'Die gesamte Verarbeitung erfolgt in Ihrem Browser — Dateien verlassen niemals Ihr Gerät',
      useTool: 'Werkzeug verwenden',
      privacyFooter: 'Ihre Dateien verlassen niemals Ihren Browser',
      copyright: 'VidTweak. Alle Rechte vorbehalten.',
      editTools: 'Bearbeitungswerkzeuge',
      convertTools: 'Konvertierung & Extraktion',
      audioTools: 'Audio-Werkzeuge',
      footerAbout: 'Über uns',
      footerPrivacy: 'Datenschutz',
      footerTerms: 'Nutzungsbedingungen',
      footerLegal: 'Rechtliches',
      homeWhatTitle: 'Was ist VidTweak?',
      homeWhatContent: 'VidTweak ist eine umfassende Suite kostenloser Online-Videobearbeitungstools, die vollständig in Ihrem Webbrowser laufen. Ob Sie ein großes Video für E-Mail komprimieren, zwischen Formaten konvertieren, Clips für soziale Medien schneiden oder Audio aus einer Aufnahme extrahieren möchten — VidTweak bietet die Lösung. Unsere Tools unterstützen alle gängigen Videoformate einschließlich MP4, WebM, MOV und AVI.',
      homePrivacyTitle: 'Ihre Privatsphäre steht an erster Stelle',
      homePrivacyContent: 'Im Gegensatz zu den meisten Online-Videotools, die das Hochladen Ihrer Dateien auf externe Server erfordern, verarbeitet VidTweak alles lokal in Ihrem Browser mithilfe von WebAssembly-Technologie. Ihre Video- und Audiodateien verlassen Ihr Gerät nie — sie werden weder hochgeladen, noch gespeichert oder von Dritten abgerufen. Keine Konten, kein Cloud-Speicher, keine Datenerfassung.',
      homeFormatsTitle: 'Unterstützte Formate und Funktionen',
      homeFormatsContent: 'VidTweak unterstützt eine breite Palette von Videoformaten: MP4 (H.264), WebM (VP8/VP9), MOV (QuickTime) und AVI. Sie können Videos komprimieren, zwischen Formaten konvertieren, Clips schneiden und trimmen, mehrere Videos zusammenfügen, für verschiedene Plattformen wie Instagram, TikTok und YouTube skalieren, unerwünschte Bereiche zuschneiden, die Wiedergabegeschwindigkeit anpassen, drehen und spiegeln, visuelle Filter anwenden, Audiospuren extrahieren, Audio entfernen, Hintergrundmusik hinzufügen und Videos in GIF oder MP3 konvertieren.',
      homeWhyTitle: 'Warum VidTweak wählen?',
      homeWhyContent: 'VidTweak ist zu 100% kostenlos — ohne versteckte Kosten, Wasserzeichen oder Dateigrößenbeschränkungen. Es muss keine Software installiert werden — alles funktioniert in Ihrem Browser auf jedem Gerät. Die Verarbeitung ist dank FFmpeg WebAssembly schnell, und Ihre Dateien bleiben vollständig privat, da nichts auf einen Server hochgeladen wird.',
    },
    tools: {
      compress: {
        title: 'Video komprimieren',
        description:
          'Reduzieren Sie die Videodateigröße bei gleichbleibender Qualität. Ideal zum Teilen und Hochladen.',
        metaTitle:
          'Video online komprimieren — Videogröße kostenlos reduzieren | VidTweak',
        metaDescription:
          'Komprimieren Sie Videos kostenlos im Browser. Reduzieren Sie MP4-, WebM- und MOV-Dateigrößen ohne Qualitätsverlust. Kein Upload — 100% privat.',
        metaKeywords: [
          'Video komprimieren',
          'Videogröße reduzieren',
          'Video-Kompressor online',
          'Video verkleinern',
          'Video komprimieren kostenlos',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video komprimieren',
        processing: 'Komprimierung läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Video konnte nicht komprimiert werden. Bitte versuchen Sie es erneut.',
        complete: 'Komprimierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      convert: {
        title: 'Video konvertieren',
        description:
          'Konvertieren Sie Videos zwischen gängigen Formaten wie MP4, WebM, MOV und AVI.',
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
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video konvertieren',
        processing: 'Konvertierung läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Video konnte nicht konvertiert werden. Bitte versuchen Sie es erneut.',
        complete: 'Konvertierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      merge: {
        title: 'Videos zusammenfügen',
        description:
          'Kombinieren Sie mehrere Videoclips schnell und einfach zu einer einzigen Datei.',
        metaTitle:
          'Videos online zusammenfügen — Clips kostenlos kombinieren | VidTweak',
        metaDescription:
          'Fügen Sie mehrere Videos kostenlos zu einer Datei zusammen. Funktioniert im Browser — kein Upload, kein Wasserzeichen. Privat und schnell.',
        metaKeywords: [
          'Videos zusammenfügen',
          'Videos kombinieren',
          'Videoclips verbinden',
          'Video-Merger online',
          'Videos zusammenfügen kostenlos',
        ],
        dropLabel: 'Videos hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Videos zusammenfügen',
        processing: 'Zusammenfügen läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie gültige Videodateien aus.',
        errorFailed:
          'Videos konnten nicht zusammengefügt werden. Bitte versuchen Sie es erneut.',
        complete: 'Zusammenfügen abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      trim: {
        title: 'Video schneiden',
        description:
          'Schneiden und kürzen Sie Videos auf die gewünschte Länge. Entfernen Sie unerwünschte Teile einfach.',
        metaTitle:
          'Video online schneiden — Clips kostenlos kürzen | VidTweak',
        metaDescription:
          'Schneiden und kürzen Sie Videos kostenlos im Browser. Setzen Sie Start- und Endpunkte, um genau das zu behalten, was Sie brauchen. Kein Upload, völlig privat.',
        metaKeywords: [
          'Video schneiden',
          'Video kürzen online',
          'Video-Trimmer',
          'Video zuschneiden kostenlos',
          'Video bearbeiten online',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video schneiden',
        processing: 'Schneiden läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Video konnte nicht geschnitten werden. Bitte versuchen Sie es erneut.',
        complete: 'Schnitt abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      resize: {
        title: 'Video skalieren',
        description:
          'Ändern Sie Videoauflösung und -abmessungen. Skalieren Sie für soziale Medien, Web oder jede Plattform.',
        metaTitle:
          'Video online skalieren — Auflösung kostenlos ändern | VidTweak',
        metaDescription:
          'Skalieren Sie Videos kostenlos. Ändern Sie Auflösung und Abmessungen für Instagram, TikTok, YouTube und mehr. Browserbasiert und privat.',
        metaKeywords: [
          'Video skalieren',
          'Videoauflösung ändern',
          'Video-Resizer online',
          'Video vergrößern verkleinern',
          'Video skalieren für Instagram',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video skalieren',
        processing: 'Skalierung läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Video konnte nicht skaliert werden. Bitte versuchen Sie es erneut.',
        complete: 'Skalierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      crop: {
        title: 'Video zuschneiden',
        description:
          'Schneiden Sie Videos zu, um unerwünschte Bereiche zu entfernen. Konzentrieren Sie sich auf den wichtigen Inhalt.',
        metaTitle:
          'Video online zuschneiden — Unerwünschte Bereiche kostenlos entfernen | VidTweak',
        metaDescription:
          'Schneiden Sie Videos kostenlos im Browser zu. Entfernen Sie schwarze Balken, unerwünschte Ränder und fokussieren Sie das Wesentliche. Kein Upload, 100% privat.',
        metaKeywords: [
          'Video zuschneiden',
          'Video-Cropper online',
          'schwarze Balken entfernen',
          'Video zuschneiden kostenlos',
          'Videoränder schneiden',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video zuschneiden',
        processing: 'Zuschneiden läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Video konnte nicht zugeschnitten werden. Bitte versuchen Sie es erneut.',
        complete: 'Zuschnitt abgeschlossen!',
        startOver: 'Neu beginnen',
      },
      speed: {
        title: 'Videogeschwindigkeit ändern',
        description:
          'Beschleunigen oder verlangsamen Sie Videos. Erstellen Sie Zeitlupen- oder Zeitraffereffekte.',
        metaTitle:
          'Videogeschwindigkeit online ändern — Beschleunigen oder Verlangsamen | VidTweak',
        metaDescription:
          'Beschleunigen oder verlangsamen Sie Videos kostenlos. Erstellen Sie Zeitlupen- oder Zeitraffereffekte im Browser. Kein Upload erforderlich.',
        metaKeywords: [
          'Videogeschwindigkeit ändern',
          'Video beschleunigen',
          'Video verlangsamen',
          'Zeitlupe Video',
          'Video-Geschwindigkeit online',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Geschwindigkeit ändern',
        processing: 'Verarbeitung läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Videogeschwindigkeit konnte nicht geändert werden. Bitte versuchen Sie es erneut.',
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
          'Drehen und spiegeln Sie Videos kostenlos. Korrigieren Sie seitliche Videos, drehen Sie 90, 180 oder 270 Grad im Browser. Kein Upload nötig.',
        metaKeywords: [
          'Video drehen',
          'Video rotieren',
          'Video 90 Grad drehen',
          'seitliches Video korrigieren',
          'Video drehen online',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Video drehen',
        processing: 'Drehen läuft...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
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
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'GIF erstellen',
        processing: 'GIF wird erstellt...',
        downloadBtn: 'GIF herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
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
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Audio extrahieren',
        processing: 'Extraktion läuft...',
        downloadBtn: 'Audio herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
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
          'Entfernen Sie Audio aus Videos kostenlos. Erstellen Sie stumme Videoclips im Browser. Kein Upload, kein Wasserzeichen, völlig privat.',
        metaKeywords: [
          'Audio aus Video entfernen',
          'Video stummschalten',
          'Ton aus Video entfernen',
          'Video ohne Ton',
          'Audio entfernen Video',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Audio entfernen',
        processing: 'Audio wird entfernt...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Audio konnte nicht entfernt werden. Bitte versuchen Sie es erneut.',
        complete: 'Audio entfernt!',
        startOver: 'Neu beginnen',
      },
      'add-music': {
        title: 'Musik zum Video hinzufügen',
        description:
          'Fügen Sie Hintergrundmusik oder Audiospuren zu Ihren Videos hinzu. Ersetzen oder mischen Sie Audio einfach.',
        metaTitle:
          'Musik zum Video hinzufügen — Kostenlos Hintergrundmusik | VidTweak',
        metaDescription:
          'Fügen Sie Videos kostenlos Musik oder Audio hinzu. Überlagern Sie Hintergrundmusik, ersetzen Sie Audio im Browser. Privat — keine Dateien hochgeladen.',
        metaKeywords: [
          'Musik zum Video hinzufügen',
          'Audio zum Video hinzufügen',
          'Hintergrundmusik Video',
          'Audio über Video legen',
          'Ton zu Video hinzufügen',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Musik hinzufügen',
        processing: 'Musik wird hinzugefügt...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Musik konnte nicht hinzugefügt werden. Bitte versuchen Sie es erneut.',
        complete: 'Musik hinzugefügt!',
        startOver: 'Neu beginnen',
      },
      filters: {
        title: 'Videofilter',
        description:
          'Wenden Sie visuelle Filter und Effekte auf Ihre Videos an. Passen Sie Helligkeit, Kontrast und mehr an.',
        metaTitle:
          'Videofilter online — Kostenlos Effekte und Anpassungen anwenden | VidTweak',
        metaDescription:
          'Wenden Sie Filter und visuelle Effekte kostenlos auf Videos an. Passen Sie Helligkeit, Kontrast, Sättigung und mehr im Browser an. Völlig privat.',
        metaKeywords: [
          'Videofilter',
          'Videoeffekte online',
          'Video Helligkeit anpassen',
          'Video Farbkorrektur',
          'Videofilter kostenlos',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Filter anwenden',
        processing: 'Filter werden angewendet...',
        downloadBtn: 'Herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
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
          'Konvertieren Sie Videos kostenlos zu MP3. Extrahieren Sie Audio aus MP4-, WebM- und MOV-Videos als MP3-Dateien. Im Browser, kein Upload nötig.',
        metaKeywords: [
          'Video zu MP3',
          'Video in MP3 konvertieren',
          'MP4 zu MP3',
          'MP3 aus Video extrahieren',
          'Video zu MP3 Konverter',
        ],
        dropLabel: 'Video hier ablegen',
        dropSublabel: 'MP4, WebM, MOV, AVI unterstützt',
        privacyNote:
          'Dateien werden lokal verarbeitet und niemals hochgeladen',
        processBtn: 'Zu MP3 konvertieren',
        processing: 'Konvertierung zu MP3...',
        downloadBtn: 'MP3 herunterladen',
        errorInvalid: 'Bitte wählen Sie eine gültige Videodatei aus.',
        errorFailed:
          'Konvertierung zu MP3 fehlgeschlagen. Bitte versuchen Sie es erneut.',
        complete: 'Konvertierung abgeschlossen!',
        startOver: 'Neu beginnen',
      },
    },
    pages: {
      privacy: {
        title: 'Datenschutzerklärung',
        metaTitle: 'Datenschutzerklärung | VidTweak',
        metaDescription: 'VidTweak Datenschutzerklärung. Erfahren Sie, wie wir Ihre Daten und Privatsphäre schützen. Alle Videoverarbeitung erfolgt in Ihrem Browser.',
        content: `<h2>Datenschutzerklärung</h2>
<p><strong>Letzte Aktualisierung:</strong> 15. März 2026</p>
<p>VidTweak ("wir") betreibt die Website vidtweak.com. Diese Datenschutzerklärung erläutert, wie wir Informationen erfassen, verwenden und schützen.</p>

<h3>1. Wie VidTweak funktioniert</h3>
<p>VidTweak bietet kostenlose Online-Videobearbeitungstools, die vollständig in Ihrem Browser ausgeführt werden. Die gesamte Video- und Audioverarbeitung erfolgt lokal auf Ihrem Gerät mithilfe der WebAssembly-Technologie. <strong>Ihre Dateien werden niemals auf einen Server hochgeladen.</strong></p>

<h3>2. Informationen, die wir erfassen</h3>
<p><strong>Dateien:</strong> Wir erfassen, laden, speichern oder greifen NICHT auf Dateien zu, die Sie mit VidTweak verarbeiten.</p>
<p><strong>Analysen:</strong> Wir verwenden möglicherweise datenschutzfreundliche Analysen, um allgemeine Nutzungsmuster zu verstehen.</p>
<p><strong>Cookies:</strong> Wir verwenden minimale Cookies für wesentliche Funktionen. Werbedienste von Drittanbietern (Google AdSense) können Cookies verwenden.</p>

<h3>3. Dienste Dritter</h3>
<p><strong>Google AdSense:</strong> Wir zeigen Werbung über Google AdSense an. Google kann Cookies verwenden, um Anzeigen basierend auf Ihrer Browsing-Aktivität zu schalten.</p>
<p><strong>Cloudflare:</strong> Unsere Website wird auf Cloudflare Pages gehostet.</p>

<h3>4. Datensicherheit</h3>
<p>Da wir Ihre Dateien nicht erfassen oder speichern, besteht kein Risiko, dass Ihre Inhalte über unseren Dienst kompromittiert werden.</p>

<h3>5. Datenschutz für Kinder</h3>
<p>VidTweak richtet sich nicht an Kinder unter 13 Jahren.</p>

<h3>6. Änderungen dieser Erklärung</h3>
<p>Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren.</p>

<h3>7. Kontakt</h3>
<p>Bei Fragen kontaktieren Sie uns unter <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      terms: {
        title: 'Nutzungsbedingungen',
        metaTitle: 'Nutzungsbedingungen | VidTweak',
        metaDescription: 'VidTweak Nutzungsbedingungen. Lesen Sie die Bedingungen für die Nutzung unserer kostenlosen Online-Videobearbeitungstools.',
        content: `<h2>Nutzungsbedingungen</h2>
<p><strong>Letzte Aktualisierung:</strong> 15. März 2026</p>
<p>Durch die Nutzung von VidTweak ("der Dienst") stimmen Sie den folgenden Bedingungen zu.</p>

<h3>1. Beschreibung des Dienstes</h3>
<p>VidTweak bietet kostenlose, browserbasierte Videobearbeitungstools. Die gesamte Verarbeitung erfolgt lokal auf Ihrem Gerät.</p>

<h3>2. Akzeptable Nutzung</h3>
<p>Sie stimmen zu, VidTweak nur für rechtmäßige Zwecke zu verwenden. Sie sind allein verantwortlich für die Inhalte, die Sie verarbeiten.</p>

<h3>3. Geistiges Eigentum</h3>
<p>VidTweak und seine Originalinhalte sind Eigentum von VidTweak. Sie behalten das volle Eigentum an Ihren verarbeiteten Dateien.</p>

<h3>4. Gewährleistungsausschluss</h3>
<p>VidTweak wird "wie besehen" ohne jegliche Gewährleistung bereitgestellt.</p>

<h3>5. Haftungsbeschränkung</h3>
<p>VidTweak haftet nicht für indirekte, zufällige oder Folgeschäden.</p>

<h3>6. Inhalte Dritter</h3>
<p>VidTweak kann Werbung von Drittanbietern (Google AdSense) anzeigen.</p>

<h3>7. Änderungen</h3>
<p>Wir behalten uns das Recht vor, den Dienst jederzeit zu ändern oder einzustellen.</p>

<h3>8. Anwendbares Recht</h3>
<p>Diese Bedingungen unterliegen dem brasilianischen Recht.</p>

<h3>9. Kontakt</h3>
<p>Bei Fragen kontaktieren Sie uns unter <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      about: {
        title: 'Über VidTweak',
        metaTitle: 'Über VidTweak — Kostenlose private Video-Tools',
        metaDescription: 'Erfahren Sie mehr über VidTweak, eine Suite kostenloser Online-Videobearbeitungstools, die alles in Ihrem Browser verarbeiten. Keine Uploads, keine Konten, 100% privat.',
        content: `<h2>Über VidTweak</h2>
<p>VidTweak ist eine kostenlose Suite von Online-Videobearbeitungstools, die auf einem Kernprinzip basiert: <strong>Ihre Dateien sollten Ihr Gerät niemals verlassen</strong>.</p>

<h3>Unsere Mission</h3>
<p>Wir glauben, dass Videobearbeitung für jeden zugänglich sein sollte — ohne teure Software, ohne Kontoerstellung und vor allem ohne Kompromisse bei der Privatsphäre.</p>

<h3>Wie es funktioniert</h3>
<p>VidTweak nutzt modernste WebAssembly-Technologie (WASM), um FFmpeg direkt in Ihrem Browser auszuführen. Die gesamte Verarbeitung erfolgt auf Ihrem Gerät. Ihre Dateien werden niemals auf einen Server hochgeladen.</p>

<h3>Datenschutz zuerst</h3>
<p>Keine Konten, keine Datenerfassung, keine Dateien auf Servern gespeichert. Ihre Inhalte bleiben auf Ihrem Gerät — immer.</p>

<h3>Kontakt</h3>
<p>Haben Sie Fragen oder Vorschläge? Wir freuen uns von Ihnen zu hören.</p>
<p>E-Mail: <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a></p>`,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // FRENCH
  // ---------------------------------------------------------------------------
  fr: {
    site: {
      title: 'VidTweak — Outils Vidéo en Ligne Gratuits',
      description:
        'Compressez, convertissez, découpez, fusionnez, accélérez, pivotez et extrayez l\'audio de vos vidéos — tout est gratuit, tout se fait dans votre navigateur. Aucun téléchargement.',
      heroTitle1: 'Outils Vidéo en Ligne Gratuits',
      heroTitle2: 'Aucun Téléchargement, 100% Privé',
      heroSubtitle:
        'Compressez, convertissez, découpez, fusionnez et éditez vos vidéos directement dans votre navigateur. Vos fichiers ne quittent jamais votre appareil — rapide, gratuit et entièrement privé.',
      privacyBadge:
        'Tout le traitement se fait dans votre navigateur — vos fichiers ne quittent jamais votre appareil',
      useTool: 'Utiliser l\'outil',
      privacyFooter: 'Vos fichiers ne quittent jamais votre navigateur',
      copyright: 'VidTweak. Tous droits réservés.',
      editTools: 'Outils d\'Édition',
      convertTools: 'Conversion et Extraction',
      audioTools: 'Outils Audio',
      footerAbout: 'À propos',
      footerPrivacy: 'Politique de confidentialité',
      footerTerms: 'Conditions d\'utilisation',
      footerLegal: 'Mentions légales',
      homeWhatTitle: 'Qu\'est-ce que VidTweak ?',
      homeWhatContent: 'VidTweak est une suite complète d\'outils gratuits de montage vidéo en ligne qui fonctionnent entièrement dans votre navigateur. Que vous ayez besoin de compresser une vidéo volumineuse pour l\'envoyer par e-mail, de convertir entre formats, de couper des clips pour les réseaux sociaux ou d\'extraire l\'audio d\'un enregistrement, VidTweak a la solution. Nos outils prennent en charge tous les formats vidéo courants, notamment MP4, WebM, MOV et AVI.',
      homePrivacyTitle: 'Votre vie privée en priorité',
      homePrivacyContent: 'Contrairement à la plupart des outils vidéo en ligne qui exigent de téléverser vos fichiers sur des serveurs distants, VidTweak traite tout localement dans votre navigateur grâce à la technologie WebAssembly. Vos fichiers vidéo et audio ne quittent jamais votre appareil — ils ne sont jamais téléversés, stockés ni accessibles par quiconque. Pas de comptes, pas de stockage cloud, pas de collecte de données.',
      homeFormatsTitle: 'Formats et fonctionnalités pris en charge',
      homeFormatsContent: 'VidTweak prend en charge une large gamme de formats vidéo : MP4 (H.264), WebM (VP8/VP9), MOV (QuickTime) et AVI. Vous pouvez compresser des vidéos, convertir entre formats, couper et découper des clips, fusionner plusieurs vidéos, redimensionner pour différentes plateformes comme Instagram, TikTok et YouTube, recadrer les zones indésirables, ajuster la vitesse de lecture, pivoter et retourner, appliquer des filtres visuels, extraire des pistes audio, supprimer l\'audio, ajouter de la musique de fond et convertir des vidéos en GIF ou MP3.',
      homeWhyTitle: 'Pourquoi choisir VidTweak ?',
      homeWhyContent: 'VidTweak est 100% gratuit — sans coûts cachés, filigranes ni limites de taille de fichier. Aucun logiciel à installer — tout fonctionne dans votre navigateur sur n\'importe quel appareil. Le traitement est rapide grâce à FFmpeg WebAssembly, et vos fichiers restent entièrement privés puisque rien n\'est téléversé sur aucun serveur.',
    },
    tools: {
      compress: {
        title: 'Compresser une Vidéo',
        description:
          'Réduisez la taille du fichier vidéo tout en conservant la qualité. Idéal pour le partage et la mise en ligne.',
        metaTitle:
          'Compresser une Vidéo en Ligne — Réduire la Taille Gratuitement | VidTweak',
        metaDescription:
          'Compressez vos vidéos gratuitement dans votre navigateur. Réduisez la taille des fichiers MP4, WebM et MOV sans perte de qualité. Aucun téléchargement — 100% privé.',
        metaKeywords: [
          'compresser vidéo',
          'réduire taille vidéo',
          'compresseur vidéo en ligne',
          'diminuer taille vidéo',
          'compresser vidéo gratuit',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Compresser la Vidéo',
        processing: 'Compression en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la compression. Veuillez réessayer.',
        complete: 'Compression terminée !',
        startOver: 'Recommencer',
      },
      convert: {
        title: 'Convertir une Vidéo',
        description:
          'Convertissez des vidéos entre formats populaires comme MP4, WebM, MOV et AVI.',
        metaTitle:
          'Convertir une Vidéo en Ligne Gratuit — Convertisseur MP4, WebM, MOV | VidTweak',
        metaDescription:
          'Convertissez des fichiers vidéo entre MP4, WebM, MOV et AVI gratuitement. Dans votre navigateur, aucun téléchargement requis. Rapide et privé.',
        metaKeywords: [
          'convertir vidéo',
          'convertisseur vidéo en ligne',
          'mp4 en webm',
          'convertir format vidéo',
          'convertisseur vidéo gratuit',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Convertir la Vidéo',
        processing: 'Conversion en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la conversion. Veuillez réessayer.',
        complete: 'Conversion terminée !',
        startOver: 'Recommencer',
      },
      merge: {
        title: 'Fusionner des Vidéos',
        description:
          'Combinez plusieurs clips vidéo en un seul fichier rapidement et facilement.',
        metaTitle:
          'Fusionner des Vidéos en Ligne Gratuit — Combiner des Clips | VidTweak',
        metaDescription:
          'Fusionnez et combinez plusieurs vidéos en un seul fichier gratuitement. Fonctionne dans votre navigateur — aucun téléchargement, aucun filigrane. Privé et rapide.',
        metaKeywords: [
          'fusionner vidéos',
          'combiner vidéos',
          'assembler vidéos en ligne',
          'joindre vidéos gratuit',
          'fusionner clips vidéo',
        ],
        dropLabel: 'Déposez vos vidéos ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Fusionner les Vidéos',
        processing: 'Fusion en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner des fichiers vidéo valides.',
        errorFailed:
          'Échec de la fusion. Veuillez réessayer.',
        complete: 'Fusion terminée !',
        startOver: 'Recommencer',
      },
      trim: {
        title: 'Couper une Vidéo',
        description:
          'Coupez et découpez des vidéos à la durée exacte souhaitée. Supprimez facilement les parties indésirables.',
        metaTitle:
          'Couper une Vidéo en Ligne Gratuit — Découper des Clips | VidTweak',
        metaDescription:
          'Coupez et découpez vos vidéos gratuitement dans votre navigateur. Définissez les points de début et de fin. Aucun téléchargement, entièrement privé.',
        metaKeywords: [
          'couper vidéo',
          'découper vidéo en ligne',
          'rogner vidéo gratuit',
          'raccourcir vidéo',
          'éditer vidéo en ligne',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Couper la Vidéo',
        processing: 'Découpe en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la découpe. Veuillez réessayer.',
        complete: 'Découpe terminée !',
        startOver: 'Recommencer',
      },
      resize: {
        title: 'Redimensionner une Vidéo',
        description:
          'Modifiez la résolution et les dimensions d\'une vidéo. Redimensionnez pour les réseaux sociaux, le web ou toute plateforme.',
        metaTitle:
          'Redimensionner une Vidéo en Ligne Gratuit — Changer la Résolution | VidTweak',
        metaDescription:
          'Redimensionnez vos vidéos gratuitement. Changez la résolution et les dimensions pour Instagram, TikTok, YouTube et plus. Dans le navigateur, entièrement privé.',
        metaKeywords: [
          'redimensionner vidéo',
          'changer résolution vidéo',
          'redimensionneur vidéo en ligne',
          'modifier taille vidéo',
          'redimensionner vidéo pour instagram',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Redimensionner la Vidéo',
        processing: 'Redimensionnement en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec du redimensionnement. Veuillez réessayer.',
        complete: 'Redimensionnement terminé !',
        startOver: 'Recommencer',
      },
      crop: {
        title: 'Rogner une Vidéo',
        description:
          'Rognez vos vidéos pour supprimer les zones indésirables. Concentrez-vous sur le contenu important.',
        metaTitle:
          'Rogner une Vidéo en Ligne Gratuit — Supprimer les Zones Indésirables | VidTweak',
        metaDescription:
          'Rognez vos vidéos gratuitement dans votre navigateur. Supprimez les bandes noires, les bordures indésirables et concentrez-vous sur l\'essentiel. Aucun téléchargement, 100% privé.',
        metaKeywords: [
          'rogner vidéo',
          'recadrer vidéo en ligne',
          'supprimer bandes noires',
          'rogner vidéo gratuit',
          'couper bordures vidéo',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Rogner la Vidéo',
        processing: 'Rognage en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec du rognage. Veuillez réessayer.',
        complete: 'Rognage terminé !',
        startOver: 'Recommencer',
      },
      speed: {
        title: 'Modifier la Vitesse de la Vidéo',
        description:
          'Accélérez ou ralentissez vos vidéos. Créez des effets de ralenti ou d\'accélération.',
        metaTitle:
          'Modifier la Vitesse de la Vidéo en Ligne Gratuit — Accélérer ou Ralentir | VidTweak',
        metaDescription:
          'Accélérez ou ralentissez vos vidéos gratuitement. Créez des effets de ralenti ou de time-lapse dans votre navigateur. Aucun téléchargement requis.',
        metaKeywords: [
          'modifier vitesse vidéo',
          'accélérer vidéo',
          'ralentir vidéo',
          'ralenti vidéo',
          'changer vitesse vidéo en ligne',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Modifier la Vitesse',
        processing: 'Traitement en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la modification de vitesse. Veuillez réessayer.',
        complete: 'Traitement terminé !',
        startOver: 'Recommencer',
      },
      rotate: {
        title: 'Pivoter une Vidéo',
        description:
          'Pivotez ou retournez des vidéos de 90, 180 ou 270 degrés. Corrigez l\'orientation instantanément.',
        metaTitle:
          'Pivoter une Vidéo en Ligne Gratuit — Rotation 90°/180° | VidTweak',
        metaDescription:
          'Pivotez et retournez vos vidéos gratuitement. Corrigez les vidéos de travers, pivotez de 90, 180 ou 270 degrés dans votre navigateur. Aucun téléchargement nécessaire.',
        metaKeywords: [
          'pivoter vidéo',
          'tourner vidéo',
          'pivoter vidéo 90 degrés',
          'corriger vidéo de travers',
          'pivoter vidéo en ligne',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Pivoter la Vidéo',
        processing: 'Rotation en cours...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la rotation. Veuillez réessayer.',
        complete: 'Rotation terminée !',
        startOver: 'Recommencer',
      },
      'video-to-gif': {
        title: 'Vidéo en GIF',
        description:
          'Convertissez des clips vidéo en GIF animés. Créez des GIF partageables à partir de n\'importe quelle vidéo.',
        metaTitle:
          'Convertir Vidéo en GIF en Ligne Gratuit — Créer des GIF | VidTweak',
        metaDescription:
          'Convertissez des vidéos en GIF animés gratuitement. Créez des GIF de haute qualité à partir de fichiers MP4, WebM et MOV dans votre navigateur. Privé et rapide.',
        metaKeywords: [
          'vidéo en gif',
          'convertir vidéo en gif',
          'créer gif',
          'mp4 en gif',
          'faire gif à partir de vidéo',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Créer le GIF',
        processing: 'Création du GIF...',
        downloadBtn: 'Télécharger le GIF',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la création du GIF. Veuillez réessayer.',
        complete: 'GIF créé !',
        startOver: 'Recommencer',
      },
      'extract-audio': {
        title: 'Extraire l\'Audio',
        description:
          'Extrayez la piste audio de n\'importe quelle vidéo et enregistrez-la comme fichier séparé.',
        metaTitle:
          'Extraire l\'Audio d\'une Vidéo en Ligne Gratuit — Obtenir la Piste Audio | VidTweak',
        metaDescription:
          'Extrayez l\'audio des fichiers vidéo gratuitement. Enregistrez les pistes audio de vidéos MP4, WebM et MOV. Dans votre navigateur, aucun téléchargement requis.',
        metaKeywords: [
          'extraire audio de vidéo',
          'séparer audio de vidéo',
          'vidéo vers audio',
          'récupérer audio vidéo',
          'extraire son de vidéo',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Extraire l\'Audio',
        processing: 'Extraction en cours...',
        downloadBtn: 'Télécharger l\'Audio',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de l\'extraction audio. Veuillez réessayer.',
        complete: 'Extraction terminée !',
        startOver: 'Recommencer',
      },
      'remove-audio': {
        title: 'Supprimer l\'Audio',
        description:
          'Supprimez l\'audio des vidéos pour créer des clips silencieux. Gardez la vidéo, supprimez le son.',
        metaTitle:
          'Supprimer l\'Audio d\'une Vidéo en Ligne Gratuit — Rendre Muet | VidTweak',
        metaDescription:
          'Supprimez l\'audio de vos vidéos gratuitement. Créez des clips vidéo silencieux dans votre navigateur. Aucun téléchargement, aucun filigrane, entièrement privé.',
        metaKeywords: [
          'supprimer audio vidéo',
          'couper son vidéo',
          'enlever audio de vidéo',
          'vidéo sans son',
          'rendre vidéo muette',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Supprimer l\'Audio',
        processing: 'Suppression de l\'audio...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la suppression audio. Veuillez réessayer.',
        complete: 'Audio supprimé !',
        startOver: 'Recommencer',
      },
      'add-music': {
        title: 'Ajouter de la Musique à une Vidéo',
        description:
          'Ajoutez de la musique de fond ou des pistes audio à vos vidéos. Remplacez ou mixez l\'audio facilement.',
        metaTitle:
          'Ajouter de la Musique à une Vidéo en Ligne Gratuit — Audio de Fond | VidTweak',
        metaDescription:
          'Ajoutez de la musique ou de l\'audio à vos vidéos gratuitement. Superposez des pistes de fond, remplacez l\'audio dans votre navigateur. Privé — aucun fichier téléchargé.',
        metaKeywords: [
          'ajouter musique vidéo',
          'mettre audio sur vidéo',
          'musique de fond vidéo',
          'superposer audio vidéo',
          'ajouter son à vidéo',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Ajouter la Musique',
        processing: 'Ajout de la musique...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de l\'ajout de musique. Veuillez réessayer.',
        complete: 'Musique ajoutée !',
        startOver: 'Recommencer',
      },
      filters: {
        title: 'Filtres Vidéo',
        description:
          'Appliquez des filtres visuels et des effets à vos vidéos. Ajustez la luminosité, le contraste et plus encore.',
        metaTitle:
          'Filtres Vidéo en Ligne Gratuit — Appliquer des Effets et Ajustements | VidTweak',
        metaDescription:
          'Appliquez des filtres et effets visuels à vos vidéos gratuitement. Ajustez luminosité, contraste, saturation et plus dans votre navigateur. Entièrement privé.',
        metaKeywords: [
          'filtres vidéo',
          'effets vidéo en ligne',
          'ajuster luminosité vidéo',
          'correction couleur vidéo',
          'filtre vidéo gratuit',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Appliquer les Filtres',
        processing: 'Application des filtres...',
        downloadBtn: 'Télécharger',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de l\'application des filtres. Veuillez réessayer.',
        complete: 'Filtres appliqués !',
        startOver: 'Recommencer',
      },
      'video-to-mp3': {
        title: 'Vidéo en MP3',
        description:
          'Convertissez n\'importe quelle vidéo au format audio MP3. Extrayez facilement la musique et l\'audio des vidéos.',
        metaTitle:
          'Convertir Vidéo en MP3 en Ligne Gratuit — Extraire MP3 | VidTweak',
        metaDescription:
          'Convertissez des vidéos en MP3 gratuitement. Extrayez l\'audio de vidéos MP4, WebM et MOV en fichiers MP3. Dans votre navigateur, aucun téléchargement nécessaire.',
        metaKeywords: [
          'vidéo en mp3',
          'convertir vidéo en mp3',
          'mp4 en mp3',
          'extraire mp3 de vidéo',
          'convertisseur vidéo mp3',
        ],
        dropLabel: 'Déposez votre vidéo ici',
        dropSublabel: 'MP4, WebM, MOV, AVI pris en charge',
        privacyNote:
          'Les fichiers sont traités localement et ne sont jamais téléchargés',
        processBtn: 'Convertir en MP3',
        processing: 'Conversion en MP3...',
        downloadBtn: 'Télécharger le MP3',
        errorInvalid: 'Veuillez sélectionner un fichier vidéo valide.',
        errorFailed:
          'Échec de la conversion en MP3. Veuillez réessayer.',
        complete: 'Conversion terminée !',
        startOver: 'Recommencer',
      },
    },
    pages: {
      privacy: {
        title: 'Politique de confidentialité',
        metaTitle: 'Politique de confidentialité | VidTweak',
        metaDescription: 'Politique de confidentialité de VidTweak. Découvrez comment nous protégeons vos données. Tout le traitement vidéo se fait dans votre navigateur.',
        content: `<h2>Politique de confidentialité</h2>
<p><strong>Dernière mise à jour :</strong> 15 mars 2026</p>
<p>VidTweak ("nous") exploite le site vidtweak.com. Cette politique explique comment nous collectons, utilisons et protégeons les informations.</p>

<h3>1. Fonctionnement de VidTweak</h3>
<p>VidTweak propose des outils gratuits de montage vidéo en ligne qui fonctionnent entièrement dans votre navigateur. Tout le traitement est effectué localement sur votre appareil grâce à la technologie WebAssembly. <strong>Vos fichiers ne sont jamais téléversés sur aucun serveur.</strong></p>

<h3>2. Informations collectées</h3>
<p><strong>Fichiers :</strong> Nous ne collectons, téléversons, stockons ni accédons à AUCUN fichier que vous traitez avec VidTweak.</p>
<p><strong>Analyses :</strong> Nous pouvons utiliser des analyses respectueuses de la vie privée pour comprendre les tendances d'utilisation.</p>
<p><strong>Cookies :</strong> Nous utilisons des cookies minimaux. Les services publicitaires tiers (Google AdSense) peuvent utiliser des cookies.</p>

<h3>3. Services tiers</h3>
<p><strong>Google AdSense :</strong> Nous affichons des publicités via Google AdSense. Google peut utiliser des cookies pour diffuser des annonces basées sur votre activité de navigation.</p>
<p><strong>Cloudflare :</strong> Notre site est hébergé sur Cloudflare Pages.</p>

<h3>4. Sécurité des données</h3>
<p>Puisque nous ne collectons ni ne stockons vos fichiers, il n'y a aucun risque de compromission de votre contenu via notre service.</p>

<h3>5. Vie privée des enfants</h3>
<p>VidTweak ne s'adresse pas aux enfants de moins de 13 ans.</p>

<h3>6. Modifications</h3>
<p>Nous pouvons mettre à jour cette politique périodiquement.</p>

<h3>7. Contact</h3>
<p>Pour toute question, contactez-nous à <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      terms: {
        title: 'Conditions d\'utilisation',
        metaTitle: 'Conditions d\'utilisation | VidTweak',
        metaDescription: 'Conditions d\'utilisation de VidTweak. Lisez les termes et conditions pour l\'utilisation de nos outils gratuits de montage vidéo.',
        content: `<h2>Conditions d'utilisation</h2>
<p><strong>Dernière mise à jour :</strong> 15 mars 2026</p>
<p>En utilisant VidTweak ("le Service"), vous acceptez les conditions suivantes.</p>

<h3>1. Description du Service</h3>
<p>VidTweak propose des outils gratuits de montage vidéo basés sur le navigateur. Tout le traitement se fait localement sur votre appareil.</p>

<h3>2. Utilisation acceptable</h3>
<p>Vous acceptez d'utiliser VidTweak uniquement à des fins légales. Vous êtes seul responsable du contenu que vous traitez.</p>

<h3>3. Propriété intellectuelle</h3>
<p>VidTweak et son contenu original sont la propriété de VidTweak. Vous conservez la pleine propriété de vos fichiers traités.</p>

<h3>4. Exclusion de garanties</h3>
<p>VidTweak est fourni "tel quel" sans aucune garantie.</p>

<h3>5. Limitation de responsabilité</h3>
<p>VidTweak ne sera pas responsable des dommages indirects, accessoires ou consécutifs.</p>

<h3>6. Contenu tiers</h3>
<p>VidTweak peut afficher des publicités de services tiers (Google AdSense).</p>

<h3>7. Modifications</h3>
<p>Nous nous réservons le droit de modifier ou d'interrompre le Service à tout moment.</p>

<h3>8. Droit applicable</h3>
<p>Ces conditions sont régies par le droit brésilien.</p>

<h3>9. Contact</h3>
<p>Pour toute question, contactez-nous à <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a>.</p>`,
      },
      about: {
        title: 'À propos de VidTweak',
        metaTitle: 'À propos de VidTweak — Outils vidéo gratuits et privés',
        metaDescription: 'Découvrez VidTweak, une suite d\'outils gratuits de montage vidéo qui traitent tout dans votre navigateur. Aucun téléversement, aucun compte, 100% privé.',
        content: `<h2>À propos de VidTweak</h2>
<p>VidTweak est une suite gratuite d'outils de montage vidéo en ligne construite sur un principe fondamental : <strong>vos fichiers ne doivent jamais quitter votre appareil</strong>.</p>

<h3>Notre mission</h3>
<p>Nous croyons que le montage vidéo doit être accessible à tous — sans logiciel coûteux, sans création de compte et surtout sans compromettre votre vie privée.</p>

<h3>Comment ça marche</h3>
<p>VidTweak utilise la technologie WebAssembly (WASM) pour exécuter FFmpeg directement dans votre navigateur. Tout le traitement se fait sur votre appareil. Vos fichiers ne sont jamais téléversés sur aucun serveur.</p>

<h3>Confidentialité d'abord</h3>
<p>Pas de comptes à créer, pas de données collectées, pas de fichiers stockés sur des serveurs. Votre contenu reste sur votre appareil — toujours.</p>

<h3>Contact</h3>
<p>Des questions ou des suggestions ? Nous serions ravis de vous entendre.</p>
<p>E-mail : <a href="mailto:contato@vidtweak.com">contato@vidtweak.com</a></p>`,
      },
    },
  },
};

export function getDictionary(locale: Locale): SiteTranslations {
  const dict = dictionaries[locale] || dictionaries.en;
  const extra = editorialByLocale[locale] ?? {};
  const tools: Record<string, ToolTranslations> = {};
  for (const [id, t] of Object.entries(dict.tools)) {
    tools[id] = t.editorial || !extra[id] ? t : { ...t, editorial: extra[id] };
  }
  return { ...dict, tools };
}
