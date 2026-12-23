/**
 * Centralized media & document configuration.
 * Replace paths below whenever you upload new photography, videos, audio, or an updated CV.
 * Currently wired directly to the verified files attached in this workspace.
 */

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const mediaConfig = {
  // Primary studio portrait displayed in the Hero section
  heroPortrait: withBase('assets/aistudio/IMG_0102_2_ae30d5a2.JPG'),
  heroPortraitAlt: {
    en: 'Portrait of Đinh Thị Bạch Dương in studio lighting',
    vi: 'Chân dung Đinh Thị Bạch Dương trong ánh sáng studio',
  },

  // Real performance / creative concept photography from CDT
  cdtStagePhoto: withBase('assets/aistudio/image_2b0f0cde.png'),
  cdtStagePhotoAlt: {
    en: 'Bạch Dương performing in a dramatic purple-lit stage scene surrounded by vintage CRT televisions for CDT creative project',
    vi: 'Bạch Dương trong bối cảnh sân khấu ánh sáng tím cùng dàn TV CRT cổ điển cho dự án sáng tạo của CDT',
  },

  // Real CDT visual identity artwork
  cdtArtwork: withBase('assets/aistudio/image_23032cdf.png'),
  cdtArtworkAlt: {
    en: 'CDT visual artwork featuring split sculpted masks framing a CRT screen displaying CDT',
    vi: 'Ấn phẩm đồ họa CDT với hai mặt nạ cách điệu đối xứng quanh màn hình CRT hiển thị chữ CDT',
  },

  // Verified YouTube performance / creative project from presidency at CDT
  cdtYouTubeUrl: 'https://www.youtube.com/watch?v=u3vBI-6tKy0',
  cdtYouTubeEmbedId: 'u3vBI-6tKy0',

  // Verified CV PDF attached by the user
  cvPdfPath: withBase('assets/aistudio/CV_21117dfd.pdf'),
  cvDownloadFilename: 'Dinh-Thi-Bach-Duong-CV.pdf',

  // Optional external profile links (leave empty string "" to hide cleanly in UI)
  socialLinks: {
    linkedin: '',
    facebook: '',
    instagram: '',
  },

  // Optional local audio file. When empty, the music player uses an original,
  // royalty-free atmospheric ambient loop synthesized gently via Web Audio API.
  audioTrack: {
    src: '',
    title: {
      en: 'Nocturne in Motion',
      vi: 'Dạ Khúc Chuyển Động',
    },
    artist: {
      en: 'Original Ambient Loop',
      vi: 'Giai điệu nền tối giản',
    },
  },
} as const;
