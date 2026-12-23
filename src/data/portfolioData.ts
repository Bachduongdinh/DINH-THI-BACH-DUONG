import { mediaConfig } from './mediaConfig';

export type Language = 'en' | 'vi';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface AchievementItem {
  id: string;
  numericValue: number | null;
  prefix?: string;
  suffix?: string;
  displayValue: string;
  label: LocalizedText;
  description: LocalizedText;
  attribution: LocalizedText;
  attributionType: 'individual' | 'collective';
}

export interface SkillItem {
  name: LocalizedText;
  evidence?: LocalizedText;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  organizationShort: string;
  role: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: { en: string[]; vi: string[] };
  skills: string[];
  metric?: LocalizedText;
  relatedProjectId?: string;
}

export interface EducationItem {
  id: string;
  institution: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  program: LocalizedText;
  detail?: LocalizedText;
  gpa?: string;
  // Optional editable future fields (hidden automatically when empty)
  coursework?: { en: string[]; vi: string[] };
  achievements?: { en: string[]; vi: string[] };
  certifications?: { en: string[]; vi: string[] };
}

export interface DanceGalleryItem {
  id: string;
  mood: 'hiphop' | 'contemporary';
  title: LocalizedText;
  subtitle: LocalizedText;
  caption: LocalizedText;
  image?: string;
  aspect: 'portrait' | 'square' | 'landscape';
  isArtwork?: boolean;
  youtubeId?: string;
  placeholderMotif?: 'rhythm' | 'flow' | 'stage';
}

export const personalInfo = {
  fullName: 'Đinh Thị Bạch Dương',
  firstLine: 'Đinh Thị',
  secondLine: 'Bạch Dương',
  englishDisplayName: 'Bach Duong',
  email: 'bachduong.dinh@aiesec.net',
  location: {
    en: 'Hanoi, Vietnam',
    vi: 'Hà Nội, Việt Nam',
  },
  roleTitle: {
    en: 'International Business Administration Student',
    vi: 'Sinh viên Quản trị Kinh doanh Quốc tế',
  },
  aspiration: {
    en: 'Aspiring Marketing & Business Development Professional',
    vi: 'Định hướng Marketing & Phát triển Kinh doanh',
  },
  availability: {
    en: 'Open to Internship Opportunities',
    vi: 'Sẵn sàng cho cơ hội thực tập',
  },
  targetRoles: {
    en: [
      'Marketing & Communications',
      'Business Development',
      'Brand Management',
      'External Relations & Partnerships',
      'Customer Relations',
      'Event Management',
      'Creative Strategy',
    ],
    vi: [
      'Marketing & Truyền thông',
      'Phát triển Kinh doanh',
      'Quản trị Thương hiệu',
      'Đối ngoại & Quan hệ Đối tác',
      'Quan hệ Khách hàng',
      'Quản lý Sự kiện',
      'Chiến lược Sáng tạo',
    ],
  },
  cvPdfPath: mediaConfig.cvPdfPath,
};

export const pillars = [
  {
    index: '01',
    title: {
      en: 'Strategic Thinking',
      vi: 'Tư duy Chiến lược',
    },
    description: {
      en: 'Understanding the bigger picture and translating objectives into clear, actionable plans across operations, outreach, and communications.',
      vi: 'Nhìn nhận bức tranh tổng thể và chuyển hóa mục tiêu thành kế hoạch hành động rõ ràng trong vận hành, đối ngoại và truyền thông.',
    },
  },
  {
    index: '02',
    title: {
      en: 'Creative Expression',
      vi: 'Biểu đạt Sáng tạo',
    },
    description: {
      en: 'Shaping ideas through visual storytelling, social content, campaign messaging, and the discipline of performing arts.',
      vi: 'Nuôi dưỡng ý tưởng thông qua kể chuyện bằng hình ảnh, nội dung mạng xã hội, thông điệp chiến dịch và nghệ thuật biểu diễn.',
    },
  },
  {
    index: '03',
    title: {
      en: 'People-Centered Leadership',
      vi: 'Lãnh đạo Hướng về Con người',
    },
    description: {
      en: 'Building trust, listening closely, and uniting different teams and personalities toward one shared outcome.',
      vi: 'Xây dựng niềm tin, lắng nghe chân thành và kết nối những cá tính khác biệt cùng hướng tới một mục tiêu chung.',
    },
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'aiesec-leads',
    numericValue: 200,
    suffix: '+',
    displayValue: '200+',
    label: {
      en: 'Potential LEADs Approached',
      vi: 'Ứng viên tiềm năng đã tiếp cận',
    },
    description: {
      en: 'Candidates prospected and contacted for Incoming Global Talent opportunities through AIESEC in Vietnam (FHN Branch).',
      vi: 'Ứng viên được tìm kiếm và kết nối cho các cơ hội Global Talent tại AIESEC Việt Nam (Chi nhánh FHN).',
    },
    attribution: {
      en: 'Individual Contribution',
      vi: 'Đóng góp cá nhân',
    },
    attributionType: 'individual',
  },
  {
    id: 'cdt-members',
    numericValue: 50,
    suffix: '+',
    displayValue: '50+',
    label: {
      en: 'Members Led',
      vi: 'Thành viên dẫn dắt',
    },
    description: {
      en: 'Student dancers and functional teams guided across performance, communications, design, finance, and event operations at CDT.',
      vi: 'Thành viên và các ban chuyên môn biểu diễn, truyền thông, thiết kế, tài chính và tổ chức sự kiện tại CDT.',
    },
    attribution: {
      en: 'Leadership Role · President',
      vi: 'Vai trò Chủ tịch',
    },
    attributionType: 'individual',
  },
  {
    id: 'hbdc-sponsorship',
    numericValue: 400,
    prefix: '~',
    suffix: 'M',
    displayValue: '~400M VND',
    label: {
      en: 'Sponsorship Secured',
      vi: 'Tài trợ huy động được',
    },
    description: {
      en: 'Nearly VND 400 million raised for Highschool Best Dance Crew through sponsor research and partnership proposals.',
      vi: 'Gần 400 triệu đồng tài trợ cho Highschool Best Dance Crew thông qua nghiên cứu nhà tài trợ và đề xuất hợp tác.',
    },
    attribution: {
      en: 'Collective Team Achievement · HBDC ER',
      vi: 'Thành tích tập thể · Ban Đối ngoại HBDC',
    },
    attributionType: 'collective',
  },
  {
    id: 'cdt-productions',
    numericValue: 3,
    displayValue: '2 + 1',
    label: {
      en: 'Events & Creative Project',
      vi: 'Sự kiện lớn & Dự án sáng tạo',
    },
    description: {
      en: 'Two major events and one creative project directed end-to-end from concept and resource allocation to execution.',
      vi: 'Hai sự kiện lớn và một dự án sáng tạo được điều phối trọn vòng đời từ ý tưởng, phân bổ nguồn lực đến thực hiện.',
    },
    attribution: {
      en: 'Leadership Role · CDT',
      vi: 'Vai trò điều phối · CDT',
    },
    attributionType: 'individual',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'business',
    index: '01',
    title: {
      en: 'Business & Partnerships',
      vi: 'Kinh doanh & Đối tác',
    },
    subtitle: {
      en: 'Outreach, relationships & commercial coordination',
      vi: 'Tiếp cận, quan hệ khách hàng & phối hợp thương mại',
    },
    items: [
      {
        name: { en: 'Customer Relations', vi: 'Quan hệ Khách hàng' },
        evidence: { en: 'After-sales support & retention · AIESEC', vi: 'Hỗ trợ sau bán & giữ chân đối tác · AIESEC' },
      },
      {
        name: { en: 'Stakeholder Communication', vi: 'Giao tiếp với các bên liên quan' },
        evidence: { en: 'Coordinating sponsors, candidates & teams · AIESEC / HBDC', vi: 'Phối hợp nhà tài trợ, ứng viên & đội ngũ · AIESEC / HBDC' },
      },
      {
        name: { en: 'Partnership Research', vi: 'Nghiên cứu đối tác' },
        evidence: { en: 'Prospective sponsor mapping · HBDC', vi: 'Tìm kiếm & phân tích nhà tài trợ · HBDC' },
      },
      {
        name: { en: 'Sponsorship Proposal Development', vi: 'Xây dựng đề xuất tài trợ' },
        evidence: { en: 'Corporate partnership decks · HBDC', vi: 'Hỗ trợ hồ sơ hợp tác doanh nghiệp · HBDC' },
      },
      {
        name: { en: 'Candidate Outreach', vi: 'Tìm kiếm & tiếp cận ứng viên' },
        evidence: { en: 'Hitlist building & 200+ LEADs · AIESEC', vi: 'Xây dựng danh sách & tiếp cận 200+ ứng viên · AIESEC' },
      },
      {
        name: { en: 'Contract & Legal Coordination', vi: 'Phối hợp hợp đồng & thủ tục' },
        evidence: { en: 'Visa facilitation & contract tracking · AIESEC', vi: 'Hỗ trợ hồ sơ visa & quản lý hợp đồng · AIESEC' },
      },
    ],
  },
  {
    id: 'marketing',
    index: '02',
    title: {
      en: 'Marketing & Communications',
      vi: 'Marketing & Truyền thông',
    },
    subtitle: {
      en: 'Brand voice, campaigns & visual assets',
      vi: 'Nhận diện thương hiệu, chiến dịch & ấn phẩm',
    },
    items: [
      {
        name: { en: 'Communications Planning', vi: 'Lập kế hoạch truyền thông' },
        evidence: { en: 'Integrated event communication plans · SBCYC', vi: 'Kế hoạch truyền thông tích hợp cho sự kiện · SBCYC' },
      },
      {
        name: { en: 'Content Writing & Copywriting', vi: 'Viết nội dung & Copywriting' },
        evidence: { en: 'Campaign messaging & Facebook posts · SBCYC', vi: 'Thông điệp chiến dịch & bài đăng Facebook · SBCYC' },
      },
      {
        name: { en: 'Social Media Content', vi: 'Nội dung mạng xã hội' },
        evidence: { en: 'Consistent brand voice & cadence · SBCYC', vi: 'Đảm bảo nhất quán giọng văn thương hiệu · SBCYC' },
      },
      {
        name: { en: 'Graphic Design', vi: 'Thiết kế đồ họa' },
        evidence: { en: 'Branded visual & event materials · SBCYC', vi: 'Ấn phẩm thương hiệu & tài liệu sự kiện · SBCYC' },
      },
      {
        name: { en: 'Creative Storytelling', vi: 'Kể chuyện sáng tạo' },
        evidence: { en: 'Translating concepts into visual narratives · CDT / SBCYC', vi: 'Chuyển hóa ý tưởng thành thông điệp hình ảnh · CDT / SBCYC' },
      },
    ],
  },
  {
    id: 'leadership',
    index: '03',
    title: {
      en: 'Leadership & Management',
      vi: 'Lãnh đạo & Quản lý',
    },
    subtitle: {
      en: 'Alignment, execution & people development',
      vi: 'Gắn kết đội ngũ, thực thi & phát triển con người',
    },
    items: [
      {
        name: { en: 'Team Management', vi: 'Quản lý đội ngũ' },
        evidence: { en: '50+ member student organization · CDT', vi: 'Tổ chức sinh viên hơn 50 thành viên · CDT' },
      },
      {
        name: { en: 'Cross-functional Coordination', vi: 'Điều phối liên ban' },
        evidence: { en: 'Performance, media, design, finance & ops · CDT', vi: 'Biểu diễn, truyền thông, thiết kế, tài chính & vận hành · CDT' },
      },
      {
        name: { en: 'Event Management', vi: 'Quản lý sự kiện' },
        evidence: { en: 'Two major events & charity screenings · CDT / MFR', vi: 'Hai sự kiện lớn & buổi chiếu phim thiện nguyện · CDT / MFR' },
      },
      {
        name: { en: 'Resource Allocation & Budgeting', vi: 'Phân bổ nguồn lực & dự toán' },
        evidence: { en: 'Vendor sourcing & cost estimation · Movies For Relief', vi: 'Tìm kiếm nhà cung cấp & dự toán chi phí · Movies For Relief' },
      },
      {
        name: { en: 'Coaching & Mentoring', vi: 'Đào tạo & Cố vấn' },
        evidence: { en: 'Internal training & feedback sessions · CDT', vi: 'Tổ chức đào tạo nội bộ & phản hồi xây dựng · CDT' },
      },
    ],
  },
  {
    id: 'creative',
    index: '04',
    title: {
      en: 'Creative & Performing Arts',
      vi: 'Sáng tạo & Nghệ thuật Biểu diễn',
    },
    subtitle: {
      en: 'Movement, rhythm & stage direction',
      vi: 'Chuyển động, nhịp điệu & đạo diễn sân khấu',
    },
    items: [
      {
        name: { en: 'Hip-hop Dance', vi: 'Hip-hop Dance' },
        evidence: { en: 'Power, rhythm & confident stage presence', vi: 'Nội lực, nhịp điệu và phong thái sân khấu tự tin' },
      },
      {
        name: { en: 'Contemporary Dance', vi: 'Múa đương đại' },
        evidence: { en: 'Fluid storytelling & emotional nuance', vi: 'Kể chuyện mềm mại và chiều sâu cảm xúc' },
      },
      {
        name: { en: 'Creative Project Direction', vi: 'Điều phối dự án sáng tạo' },
        evidence: { en: 'Concept-to-release film project · CDT', vi: 'Dự án video sáng tạo từ ý tưởng đến phát hành · CDT' },
      },
      {
        name: { en: 'Performance Coordination', vi: 'Điều phối biểu diễn' },
        evidence: { en: 'Rehearsal discipline & ensemble sync · CDT', vi: 'Kỷ luật tập luyện và sự đồng điệu tập thể · CDT' },
      },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: {
      en: 'Tools & Languages',
      vi: 'Công cụ & Ngôn ngữ',
    },
    subtitle: {
      en: 'Daily workflow & bilingual fluency',
      vi: 'Công cụ làm việc & khả năng ngôn ngữ',
    },
    items: [
      {
        name: { en: 'Canva', vi: 'Canva' },
        evidence: { en: 'Branded visual & promotional assets', vi: 'Thiết kế ấn phẩm truyền thông và sự kiện' },
      },
      {
        name: { en: 'Microsoft Office', vi: 'Microsoft Office' },
        evidence: { en: 'Documentation, budgeting & coordination', vi: 'Soạn thảo tài liệu, dự toán và báo cáo' },
      },
      {
        name: { en: 'English — C1 Level', vi: 'Tiếng Anh — Trình độ C1' },
        evidence: { en: 'Verified in CV · High Quality Program taught in English', vi: 'Theo CV · Chương trình chất lượng cao giảng dạy bằng tiếng Anh' },
      },
      {
        name: { en: 'Vietnamese — Native', vi: 'Tiếng Việt — Bản ngữ' },
        evidence: { en: 'Professional communication & storytelling', vi: 'Giao tiếp và biên tập nội dung chuyên nghiệp' },
      },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'aiesec',
    organization: 'AIESEC in Vietnam — FHN Branch',
    organizationShort: 'AIESEC FHN',
    role: {
      en: 'Incoming Global Talent · Customer Relations Executive',
      vi: 'Incoming Global Talent · Chuyên viên Quan hệ Khách hàng',
    },
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    period: { en: '2026 – Present', vi: '2026 – Hiện tại' },
    summary: {
      en: 'Connecting international talent with corporate opportunities through structured outreach, CV screening, and end-to-end after-sales coordination.',
      vi: 'Kết nối nhân sự quốc tế với cơ hội việc làm tại doanh nghiệp thông qua tìm kiếm ứng viên, sàng lọc hồ sơ và hỗ trợ trọn gói sau kết nối.',
    },
    highlights: {
      en: [
        'Built candidate hitlists and approached 200+ potential LEADs for Global Talent (GTa) opportunities.',
        'Handled full after-sales support including visa facilitation and contract management to support retention and referrals.',
        'Evaluated CVs and collaborated closely with the BXC team to maintain a smooth matching process.',
      ],
      vi: [
        'Xây dựng danh sách mục tiêu và tiếp cận hơn 200 ứng viên tiềm năng cho chương trình Global Talent (GTa).',
        'Đảm nhận hỗ trợ sau bán bao gồm thủ tục visa và quản lý hợp đồng, góp phần duy trì quan hệ và mở rộng giới thiệu đối tác.',
        'Đánh giá CV và phối hợp chặt chẽ với đội ngũ BXC để đảm bảo quá trình ghép nối hiệu quả.',
      ],
    },
    skills: ['Customer Relations', 'Candidate Outreach', 'Contract Coordination'],
    metric: {
      en: '200+ LEADs approached',
      vi: '200+ ứng viên tiếp cận',
    },
    relatedProjectId: 'aiesec-gta',
  },
  {
    id: 'sbcyc',
    organization: 'Social Business Creation Youth Community (SBCYC) — Vietnam Hub',
    organizationShort: 'SBCYC Vietnam Hub',
    role: {
      en: 'Marketing & Communications Team Member',
      vi: 'Thành viên Ban Marketing & Truyền thông',
    },
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    period: { en: '2025 – Present', vi: '2025 – Hiện tại' },
    summary: {
      en: 'Shaping cohesive brand communications and promotional visuals for youth social business events.',
      vi: 'Xây dựng truyền thông thương hiệu đồng nhất và ấn phẩm quảng bá cho các sự kiện kinh doanh xã hội.',
    },
    highlights: {
      en: [
        'Contributed to integrated communication plans aligning visual assets and key messaging with event objectives.',
        'Wrote engaging social media content and designed branded assets for the SBCYC Facebook page.',
        'Conceptualized and produced promotional materials translating creative concepts into cohesive visuals.',
      ],
      vi: [
        'Tham gia xây dựng và triển khai kế hoạch truyền thông tích hợp, đồng bộ hình ảnh và thông điệp với mục tiêu sự kiện.',
        'Sáng tạo nội dung mạng xã hội và thiết kế ấn phẩm nhận diện trên trang Facebook của SBCYC.',
        'Lên ý tưởng và thiết kế tài liệu quảng bá, chuyển hóa concept sáng tạo thành ngôn ngữ thị giác nhất quán.',
      ],
    },
    skills: ['Communications Planning', 'Social Media Content', 'Canva'],
    relatedProjectId: 'sbcyc-marcom',
  },
  {
    id: 'cdt',
    organization: 'CDT — CSP Dance Team',
    organizationShort: 'CDT',
    role: {
      en: 'President',
      vi: 'Chủ tịch',
    },
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    period: { en: '2023 – 2024', vi: '2023 – 2024' },
    summary: {
      en: 'Led strategic direction, cross-functional teams, and member growth for a 50+ member student dance organization.',
      vi: 'Dẫn dắt định hướng chiến lược, điều phối liên ban và phát triển thành viên cho đội nhảy hơn 50 người.',
    },
    highlights: {
      en: [
        'Oversaw 50+ members across performance, communications, design, finance, and event operations.',
        'Spearheaded two major events and one creative project across the full lifecycle from concept to evaluation.',
        'Facilitated internal training and provided ongoing coaching to mentor executive members.',
      ],
      vi: [
        'Điều phối hơn 50 thành viên thuộc các ban biểu diễn, truyền thông, thiết kế, tài chính và vận hành sự kiện.',
        'Chủ trì hai sự kiện lớn và một dự án sáng tạo từ khâu lên ý tưởng, phân bổ nguồn lực đến đánh giá.',
        'Thiết kế buổi đào tạo nội bộ và đồng hành cố vấn phát triển kỹ năng cho đội ngũ điều hành.',
      ],
    },
    skills: ['Team Management', 'Event Management', 'Coaching & Mentoring'],
    metric: {
      en: '50+ members · 2 events + 1 creative project',
      vi: '50+ thành viên · 2 sự kiện + 1 dự án sáng tạo',
    },
    relatedProjectId: 'cdt-collective',
  },
  {
    id: 'hbdc',
    organization: 'HBDC — Highschool Best Dance Crew',
    organizationShort: 'HBDC',
    role: {
      en: 'External Relations Team Member',
      vi: 'Thành viên Ban Đối ngoại',
    },
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    period: { en: '2023 – 2024', vi: '2023 – 2024' },
    summary: {
      en: 'Supported sponsorship outreach and corporate partnership proposals for one of Northern Vietnam’s major student dance competitions.',
      vi: 'Hỗ trợ tìm kiếm tài trợ và xây dựng đề xuất hợp tác doanh nghiệp cho một trong những giải đấu nhảy học sinh lớn nhất miền Bắc.',
    },
    highlights: {
      en: [
        'Conducted sponsor research and contributed to tailored partnership proposals.',
        'Supported collective team efforts that secured nearly VND 400 million in sponsorship.',
      ],
      vi: [
        'Nghiên cứu nhà tài trợ tiềm năng và tham gia xây dựng hồ sơ đề xuất hợp tác.',
        'Đóng góp vào thành quả chung của đội ngũ khi huy động được gần 400 triệu đồng tài trợ.',
      ],
    },
    skills: ['Partnership Research', 'Sponsorship Proposals', 'External Relations'],
    metric: {
      en: 'Team result: ~400M VND sponsorship',
      vi: 'Kết quả đội ngũ: ~400 triệu VND tài trợ',
    },
    relatedProjectId: 'hbdc-partnerships',
  },
  {
    id: 'mfr',
    organization: 'Movies For Relief — Charity Film Screening Organization',
    organizationShort: 'Movies For Relief',
    role: {
      en: 'Logistics Team Member',
      vi: 'Thành viên Ban Hậu cần',
    },
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    period: { en: '2022 – 2023', vi: '2022 – 2023' },
    summary: {
      en: 'Prepared suppliers, budgets, and on-site logistics to bring student-led charity film screenings to life.',
      vi: 'Phối hợp nhà cung cấp, dự toán ngân sách và vận hành tại chỗ cho các buổi chiếu phim thiện nguyện.',
    },
    highlights: {
      en: [
        'Handled vendor sourcing, budget estimation, and resource allocation for screening events.',
        'Supported on-site operations and distribution of event materials for seamless execution.',
      ],
      vi: [
        'Thực hiện tìm kiếm nhà cung cấp, dự toán chi phí và phân bổ nguồn lực cho sự kiện.',
        'Hỗ trợ vận hành trực tiếp tại sự kiện và chuẩn bị vật phẩm để đảm bảo chương trình diễn ra suôn sẻ.',
      ],
    },
    skills: ['Logistics', 'Budget Estimation', 'Event Operations'],
    relatedProjectId: 'mfr-logistics',
  },
];

export const education: EducationItem[] = [
  {
    id: 'ftu',
    institution: {
      en: 'Foreign Trade University',
      vi: 'Đại học Ngoại Thương',
    },
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    period: { en: '2025 – Present', vi: '2025 – Hiện tại' },
    program: {
      en: 'International Business Administration — High Quality Program taught in English',
      vi: 'Quản trị Kinh doanh Quốc tế — Chương trình Chất lượng cao (giảng dạy bằng tiếng Anh)',
    },
    detail: {
      en: 'Currently a second-year student',
      vi: 'Hiện là sinh viên năm thứ hai',
    },
    // Leave arrays empty until you want to publish them
    coursework: { en: [], vi: [] },
    achievements: { en: [], vi: [] },
    certifications: { en: [], vi: [] },
  },
  {
    id: 'hnue',
    institution: {
      en: 'HNUE High School for Gifted Students',
      vi: 'Trường THPT Chuyên Đại học Sư phạm',
    },
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    period: { en: '2022 – 2025', vi: '2022 – 2025' },
    program: {
      en: 'High School Diploma',
      vi: 'Tốt nghiệp Trung học Phổ thông',
    },
    gpa: '9.5 / 10',
    achievements: { en: [], vi: [] },
  },
];

export const danceGallery: DanceGalleryItem[] = [
  {
    id: 'cdt-stage-film',
    mood: 'hiphop',
    title: {
      en: 'CDT Creative Project — Stage Still',
      vi: 'Dự án Sáng tạo CDT — Khung hình Sân khấu',
    },
    subtitle: {
      en: 'Directed during Presidency · 2023–2024',
      vi: 'Điều phối trong nhiệm kỳ Chủ tịch · 2023–2024',
    },
    caption: {
      en: 'Behind the frame of the creative project led with CDT — balancing strong stage presence, visual concept, and ensemble direction.',
      vi: 'Một khung hình trong dự án sáng tạo cùng CDT — nơi kết hợp giữa năng lượng sân khấu mạnh mẽ, ý tưởng thị giác và tinh thần đồng đội.',
    },
    image: mediaConfig.cdtStagePhoto,
    aspect: 'square',
    youtubeId: mediaConfig.cdtYouTubeEmbedId,
  },
  {
    id: 'cdt-visual-keyart',
    mood: 'hiphop',
    title: {
      en: 'CDT Visual Identity Artwork',
      vi: 'Ấn phẩm Nhận diện CDT',
    },
    subtitle: {
      en: 'Concept & Direction · 2023–2024',
      vi: 'Ý tưởng & Định hướng · 2023–2024',
    },
    caption: {
      en: 'Visual artwork from the CDT creative project, exploring duality, identity, and signal through contrasting sculptural forms.',
      vi: 'Ấn phẩm đồ họa của dự án CDT, khai thác sự đối lập giữa bản sắc, hình khối và tín hiệu thị giác.',
    },
    image: mediaConfig.cdtArtwork,
    aspect: 'square',
    isArtwork: true,
  },
];

export const transferableQualities = [
  {
    en: 'Teamwork',
    vi: 'Làm việc nhóm',
    detail: {
      en: 'Moving in sync across 50+ voices and distinct departments.',
      vi: 'Đồng điệu trong một tập thể hơn 50 con người và nhiều ban chuyên môn.',
    },
  },
  {
    en: 'Discipline',
    vi: 'Kỷ luật',
    detail: {
      en: 'Consistent rehearsal and preparation long before stage lights turn on.',
      vi: 'Sự chuẩn bị bền bỉ trong từng buổi tập trước khi ánh đèn sân khấu bật sáng.',
    },
  },
  {
    en: 'Adaptability',
    vi: 'Thích nghi',
    detail: {
      en: 'Shifting seamlessly between creative direction, logistics, and corporate outreach.',
      vi: 'Linh hoạt chuyển đổi giữa định hướng sáng tạo, vận hành hậu cần và đối ngoại.',
    },
  },
  {
    en: 'Resilience',
    vi: 'Bền bỉ',
    detail: {
      en: 'Iterating through feedback and staying grounded under tight event timelines.',
      vi: 'Đón nhận góp ý tích cực và giữ vững tinh thần trước áp lực tiến độ.',
    },
  },
];
