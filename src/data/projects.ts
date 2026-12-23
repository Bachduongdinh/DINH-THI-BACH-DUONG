import { mediaConfig } from './mediaConfig';
import { LocalizedText } from './portfolioData';

export type ProjectCategory =
  | 'All'
  | 'Marketing'
  | 'Business & Partnerships'
  | 'Leadership'
  | 'Events'
  | 'Performing Arts';

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  type: 'video' | 'event' | 'campaign' | 'proposal' | 'design' | 'external';
}

export interface ProjectGalleryItem {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: LocalizedText;
  organization: string;
  role: LocalizedText;
  period?: LocalizedText;
  categories: Exclude<ProjectCategory, 'All'>[];
  summary: LocalizedText;
  skills: string[];
  coverImage?: string;
  coverAlt?: LocalizedText;
  editorialTheme: {
    monogram: string;
    eyebrow: string;
    gradientClass: string;
  };
  layout: 'feature' | 'vertical' | 'wide';
  links: ProjectLink[];
  gallery: ProjectGalleryItem[];
  youtubeEmbedId?: string;
  caseStudy: {
    overview: LocalizedText;
    contextObjectives: LocalizedText;
    responsibilities: { en: string[]; vi: string[] };
    approachExecution: LocalizedText;
    resultsImpact: { en: string[]; vi: string[] };
    keyTakeaways: LocalizedText;
  };
}

export const projectCategories: { id: ProjectCategory; label: LocalizedText }[] = [
  { id: 'All', label: { en: 'All', vi: 'Tất cả' } },
  { id: 'Marketing', label: { en: 'Marketing', vi: 'Marketing' } },
  {
    id: 'Business & Partnerships',
    label: { en: 'Business & Partnerships', vi: 'Kinh doanh & Đối tác' },
  },
  { id: 'Leadership', label: { en: 'Leadership', vi: 'Lãnh đạo' } },
  { id: 'Events', label: { en: 'Events', vi: 'Sự kiện' } },
  {
    id: 'Performing Arts',
    label: { en: 'Performing Arts', vi: 'Nghệ thuật Biểu diễn' },
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    id: 'cdt-collective',
    number: '01',
    title: {
      en: 'Leading a Creative Collective',
      vi: 'Dẫn dắt Một Tập thể Sáng tạo',
    },
    organization: 'CDT — CSP Dance Team',
    role: { en: 'President', vi: 'Chủ tịch' },
    period: { en: '2023 – 2024', vi: '2023 – 2024' },
    categories: ['Leadership', 'Events', 'Performing Arts'],
    summary: {
      en: 'Directed a 50+ member student dance organization across five core functions, spearheading two major events and one original creative film project.',
      vi: 'Điều hành đội nhảy học sinh hơn 50 thành viên với năm mảng chức năng, chủ trì hai sự kiện lớn và một dự án sáng tạo.',
    },
    skills: [
      'Strategic Leadership',
      'Cross-functional Coordination',
      'Event Management',
      'Coaching & Mentoring',
      'Creative Direction',
    ],
    editorialTheme: {
      monogram: 'CDT',
      eyebrow: 'CSP Dance Team · 2023–2024',
      gradientClass: 'from-[#800000] via-[#650000] to-[#4D0808]',
    },
    layout: 'feature',
    youtubeEmbedId: mediaConfig.cdtYouTubeEmbedId,
    links: [
      {
        label: { en: 'Watch Performance', vi: 'Xem dự án sáng tạo' },
        url: mediaConfig.cdtYouTubeUrl,
        type: 'video',
      },
    ],
    gallery: [
      {
        src: mediaConfig.cdtStagePhoto,
        alt: mediaConfig.cdtStagePhotoAlt,
        caption: {
          en: 'Stage still from the creative project directed during the 2023–2024 term.',
          vi: 'Khung hình sân khấu từ dự án sáng tạo thực hiện trong nhiệm kỳ 2023–2024.',
        },
      },
      {
        src: mediaConfig.cdtArtwork,
        alt: mediaConfig.cdtArtworkAlt,
        caption: {
          en: 'Official CDT visual identity artwork for the production.',
          vi: 'Ấn phẩm đồ họa chính thức của dự án sáng tạo CDT.',
        },
      },
    ],
    caseStudy: {
      overview: {
        en: 'Serving as President of CDT — CSP Dance Team (2023–2024) meant balancing artistic ambition with organizational structure. The role spanned strategic direction, member mentorship, resource allocation, and cross-functional delivery across more than 50 members.',
        vi: 'Trong vai trò Chủ tịch CDT — CSP Dance Team (2023–2024), mình đảm nhận việc cân bằng giữa khát vọng nghệ thuật và cấu trúc vận hành tổ chức, từ định hướng chiến lược, cố vấn thành viên đến phân bổ nguồn lực cho hơn 50 người.',
      },
      contextObjectives: {
        en: 'To sustain a collaborative, high-standard student dance collective while delivering two major events and an ambitious creative project from concept through execution and post-event evaluation.',
        vi: 'Xây dựng một tập thể gắn kết, duy trì chất lượng chuyên môn cao đồng thời triển khai trọn vẹn hai sự kiện lớn và một dự án sáng tạo từ ý tưởng đến đánh giá sau chương trình.',
      },
      responsibilities: {
        en: [
          'Led a student organization of 50+ members, overseeing strategic direction and team coordination.',
          'Managed the full project lifecycle for two major events and one creative project: concept, planning, resource allocation, execution, and evaluation.',
          'Coordinated cross-functional teams across performance, communications, design, finance, and event operations.',
          'Designed and facilitated internal training sessions to strengthen teamwork, leadership, and creative capabilities.',
          'Provided ongoing coaching and constructive feedback supporting personal growth.',
        ],
        vi: [
          'Dẫn dắt tổ chức hơn 50 thành viên, phụ trách định hướng chiến lược và điều phối hoạt động.',
          'Quản lý trọn vòng đời hai sự kiện lớn và một dự án sáng tạo: lên ý tưởng, lập kế hoạch, phân bổ nguồn lực, thực thi và đánh giá.',
          'Kết nối năm mảng chuyên môn gồm biểu diễn, truyền thông, thiết kế, tài chính và vận hành sự kiện.',
          'Thiết kế và điều phối các buổi đào tạo nội bộ nhằm nâng cao kỹ năng làm việc nhóm, lãnh đạo và sáng tạo.',
          'Đồng hành cố vấn và phản hồi xây dựng hỗ trợ sự phát triển của từng thành viên.',
        ],
      },
      approachExecution: {
        en: 'Instead of treating creative work and operations separately, every production connected rehearsal timelines directly with communications, design, budgeting, and stage logistics—turning individual strengths into one unified performance.',
        vi: 'Thay vì tách rời sáng tạo và vận hành, mỗi dự án đều gắn kết chặt chẽ lịch tập luyện với truyền thông, thiết kế, tài chính và hậu cần sân khấu — phát huy thế mạnh riêng của từng ban trong một màn trình diễn thống nhất.',
      },
      resultsImpact: {
        en: [
          'Successfully led 50+ members across five coordinated functional teams.',
          'Delivered two major events and one released creative film project during the 2023–2024 term.',
          'Strengthened leadership continuity through structured internal training and mentoring.',
        ],
        vi: [
          'Điều phối thành công hơn 50 thành viên thuộc năm ban chức năng.',
          'Hoàn thành hai sự kiện lớn và phát hành một dự án video sáng tạo trong nhiệm kỳ 2023–2024.',
          'Củng cố đội ngũ kế cận thông qua hoạt động đào tạo và cố vấn nội bộ bài bản.',
        ],
      },
      keyTakeaways: {
        en: 'Leadership is choreography: knowing when to set the tempo, when to step back and listen, and how to create space for everyone in the room to do their best work.',
        vi: 'Lãnh đạo cũng giống như biên đạo: biết lúc nào cần giữ nhịp, lúc nào cần lắng nghe và làm sao để tạo không gian cho mỗi cá nhân tỏa sáng đúng vai trò của mình.',
      },
    },
  },
  {
    id: 'hbdc-partnerships',
    number: '02',
    title: {
      en: 'Building Sponsorship Partnerships',
      vi: 'Xây dựng Quan hệ Tài trợ & Đối tác',
    },
    organization: 'HBDC — Highschool Best Dance Crew',
    role: {
      en: 'External Relations Team Member',
      vi: 'Thành viên Ban Đối ngoại',
    },
    period: { en: '2023 – 2024', vi: '2023 – 2024' },
    categories: ['Business & Partnerships', 'Events'],
    summary: {
      en: 'Researched prospective corporate sponsors and supported partnership proposals for one of Northern Vietnam’s major student dance competitions, contributing to a team that raised nearly VND 400 million.',
      vi: 'Nghiên cứu nhà tài trợ tiềm năng và hỗ trợ xây dựng hồ sơ hợp tác cho một giải đấu nhảy học sinh lớn tại miền Bắc, góp phần vào kết quả gần 400 triệu đồng tài trợ của cả đội.',
    },
    skills: [
      'Sponsor Research',
      'Proposal Development',
      'External Relations',
      'Partnership Coordination',
    ],
    editorialTheme: {
      monogram: '400M',
      eyebrow: 'HBDC · External Relations',
      gradientClass: 'from-[#650000] via-[#800000] to-[#4D0808]',
    },
    layout: 'vertical',
    links: [],
    gallery: [],
    caseStudy: {
      overview: {
        en: 'Highschool Best Dance Crew (HBDC) is one of Northern Vietnam’s major dance competitions. As an External Relations team member, I supported sponsor prospecting and proposal crafting aimed at building mutually beneficial partnerships.',
        vi: 'Highschool Best Dance Crew (HBDC) là một trong những giải đấu nhảy học sinh lớn tại miền Bắc. Với vai trò thành viên Ban Đối ngoại, mình hỗ trợ nghiên cứu doanh nghiệp và xây dựng đề xuất hợp tác cùng có lợi.',
      },
      contextObjectives: {
        en: 'To identify corporate partners aligned with youth culture and performing arts, present clear value propositions, and secure funding required to deliver a high-scale competition.',
        vi: 'Tìm kiếm các thương hiệu phù hợp với cộng đồng người trẻ và nghệ thuật biểu diễn, xây dựng quyền lợi hợp tác rõ ràng để đảm bảo nguồn lực tổ chức giải đấu quy mô lớn.',
      },
      responsibilities: {
        en: [
          'Conducted structured sponsor research across prospective corporate partners.',
          'Supported the development of partnership proposals tailored to mutual goals.',
          'Assisted sponsorship coordination within the External Relations team.',
        ],
        vi: [
          'Thực hiện nghiên cứu danh sách các nhà tài trợ doanh nghiệp tiềm năng.',
          'Hỗ trợ xây dựng nội dung hồ sơ đề xuất tài trợ phù hợp với mục tiêu đôi bên.',
          'Tham gia điều phối công tác đối ngoại cùng các thành viên trong ban.',
        ],
      },
      approachExecution: {
        en: 'Focused on understanding each prospective sponsor’s audience fit before outreach, framing partnership benefits around authentic youth engagement rather than transactional logo placement.',
        vi: 'Ưu tiên tìm hiểu sự tương thích về đối tượng mục tiêu của từng nhãn hàng trước khi đề xuất, nhấn mạnh giá trị gắn kết thực chất với cộng đồng trẻ.',
      },
      resultsImpact: {
        en: [
          'Collective team achievement: secured nearly VND 400 million in sponsorship for the 2023–2024 season.',
          'Built foundational experience in commercial research, proposal structuring, and stakeholder alignment.',
        ],
        vi: [
          'Thành tích tập thể: Ban Đối ngoại huy động được gần 400 triệu đồng tài trợ cho mùa giải 2023–2024.',
          'Tích lũy kinh nghiệm nền tảng về nghiên cứu thị trường, xây dựng hồ sơ đối tác và làm việc với doanh nghiệp.',
        ],
      },
      keyTakeaways: {
        en: 'Strong partnerships start with empathy for the partner’s objectives—listening for what value actually matters to them before drafting a proposal.',
        vi: 'Một mối quan hệ hợp tác bền vững bắt đầu từ sự thấu hiểu mục tiêu của đối tác — lắng nghe điều họ thực sự cần trước khi gửi bản đề xuất.',
      },
    },
  },
  {
    id: 'aiesec-gta',
    number: '03',
    title: {
      en: 'Connecting Global Talent with Opportunities',
      vi: 'Kết nối Nhân sự Quốc tế với Cơ hội Doanh nghiệp',
    },
    organization: 'AIESEC in Vietnam — FHN Branch',
    role: {
      en: 'Incoming Global Talent · Customer Relations Executive',
      vi: 'Incoming Global Talent · Chuyên viên Quan hệ Khách hàng',
    },
    period: { en: '2026 – Present', vi: '2026 – Hiện tại' },
    categories: ['Business & Partnerships'],
    summary: {
      en: 'Prospected 200+ candidate LEADs for Global Talent exchanges, screened CVs with the matching team, and supported visa and contract coordination.',
      vi: 'Tiếp cận hơn 200 ứng viên tiềm năng cho chương trình Global Talent, sàng lọc CV cùng đội ngũ ghép nối và hỗ trợ thủ tục visa, hợp đồng.',
    },
    skills: [
      'Customer Relations',
      'Candidate Outreach',
      'CV Screening',
      'Visa & Contract Coordination',
      'Cross-team Collaboration',
    ],
    editorialTheme: {
      monogram: '200+',
      eyebrow: 'AIESEC FHN · Global Talent',
      gradientClass: 'from-[#800000] via-[#4D0808] to-[#211919]',
    },
    layout: 'wide',
    links: [],
    gallery: [],
    caseStudy: {
      overview: {
        en: 'Within AIESEC in Vietnam’s FHN Branch, the Incoming Global Talent (GTa) function bridges international candidates and local partner companies. My role combines proactive headhunting with attentive after-sales care.',
        vi: 'Tại chi nhánh FHN của AIESEC Việt Nam, bộ phận Incoming Global Talent (GTa) đóng vai trò cầu nối giữa ứng viên quốc tế và doanh nghiệp tại Việt Nam. Công việc của mình kết hợp giữa tìm kiếm ứng viên chủ động và chăm sóc sau bán chu đáo.',
      },
      contextObjectives: {
        en: 'To grow a qualified candidate pipeline for partner openings while ensuring legal procedures and communication remain smooth for both candidates and host employers.',
        vi: 'Mở rộng nguồn ứng viên phù hợp cho các vị trí doanh nghiệp đối tác, đồng thời đảm bảo quy trình pháp lý và giao tiếp diễn ra trôi chảy cho cả hai phía.',
      },
      responsibilities: {
        en: [
          'Executed headhunting tactics by building hitlists and approaching 200+ potential LEADs to apply for GTa opportunities.',
          'Evaluated CVs and collaborated closely with the BXC team to support a smooth and efficient matching process.',
          'Handled full after-sales support including legal procedures (visa facilitation and contract management) to reinforce client retention and referral expansion.',
        ],
        vi: [
          'Triển khai hoạt động tìm kiếm ứng viên thông qua xây dựng danh sách mục tiêu và tiếp cận hơn 200 ứng viên tiềm năng.',
          'Đánh giá CV và phối hợp sát sao với đội ngũ BXC nhằm đảm bảo tiến trình ghép nối hiệu quả.',
          'Hỗ trợ trọn gói sau bán bao gồm thủ tục visa và quản lý hợp đồng, góp phần duy trì khách hàng và phát triển nguồn giới thiệu.',
        ],
      },
      approachExecution: {
        en: 'Paired structured prospect tracking with clear, empathetic English communication—reducing friction between candidate expectations, employer requirements, and administrative milestones.',
        vi: 'Kết hợp theo dõi danh sách khoa học với giao tiếp tiếng Anh rõ ràng, tinh tế — giúp rút ngắn khoảng cách giữa kỳ vọng ứng viên, yêu cầu tuyển dụng và các mốc thủ tục.',
      },
      resultsImpact: {
        en: [
          'Approached 200+ potential LEADs for Incoming Global Talent roles.',
          'Contributed to smoother matching workflows and stronger client retention through responsive after-sales support.',
        ],
        vi: [
          'Đã tiếp cận hơn 200 ứng viên tiềm năng cho chương trình Global Talent.',
          'Góp phần tối ưu hóa quy trình ghép nối và giữ vững sự hài lòng của đối tác thông qua hỗ trợ sau bán.',
        ],
      },
      keyTakeaways: {
        en: 'Customer relations does not end when a match is confirmed—reliability through paperwork, follow-ups, and clear expectations is what builds long-term trust.',
        vi: 'Quan hệ khách hàng không kết thúc khi hai bên đồng ý hợp tác — sự chỉn chu trong từng thủ tục và phản hồi kịp thời mới là yếu tố tạo dựng niềm tin dài hạn.',
      },
    },
  },
  {
    id: 'sbcyc-marcom',
    number: '04',
    title: {
      en: 'Communicating Social Impact',
      vi: 'Truyền thông cho Tác động Xã hội',
    },
    organization: 'SBCYC — Social Business Creation Youth Community (Vietnam Hub)',
    role: {
      en: 'Marketing & Communications Team Member',
      vi: 'Thành viên Ban Marketing & Truyền thông',
    },
    period: { en: '2025 – Present', vi: '2025 – Hiện tại' },
    categories: ['Marketing', 'Events'],
    summary: {
      en: 'Contributed to integrated event communications, wrote engaging social copy, and designed branded Facebook visuals keeping brand identity and tone consistent.',
      vi: 'Đóng góp vào kế hoạch truyền thông tích hợp, biên tập nội dung mạng xã hội và thiết kế ấn phẩm Facebook giữ vững nhận diện thương hiệu.',
    },
    skills: [
      'Communications Planning',
      'Copywriting',
      'Social Media Content',
      'Graphic Design',
      'Canva',
    ],
    editorialTheme: {
      monogram: 'SBCYC',
      eyebrow: 'Marketing & Communications',
      gradientClass: 'from-[#650000] via-[#4D0808] to-[#121010]',
    },
    layout: 'vertical',
    links: [],
    gallery: [],
    caseStudy: {
      overview: {
        en: 'As a Marketing & Communications team member at SBCYC — Vietnam Hub, I help translate youth social business initiatives into clear, cohesive stories and branded visual assets.',
        vi: 'Trong vai trò thành viên Ban Marketing & Truyền thông của SBCYC — Vietnam Hub, mình chuyển hóa các sáng kiến kinh doanh xã hội của người trẻ thành câu chuyện rõ ràng và hình ảnh nhất quán.',
      },
      contextObjectives: {
        en: 'To maintain a consistent visual identity and tone of voice across SBCYC’s Facebook presence while supporting promotional momentum around community events.',
        vi: 'Duy trì nhận diện thương hiệu và giọng văn nhất quán trên trang Facebook của SBCYC, đồng thời lan tỏa sức hút cho các sự kiện cộng đồng.',
      },
      responsibilities: {
        en: [
          'Contributed to the development and execution of integrated communication plans aligning visual assets and key messaging with campaign objectives.',
          'Developed social media content and designed branded visual assets for SBCYC’s Facebook page.',
          'Conceptualized and designed promotional materials translating creative concepts into cohesive visual communications.',
        ],
        vi: [
          'Tham gia xây dựng và thực thi kế hoạch truyền thông tích hợp, đồng bộ hình ảnh và thông điệp chủ đạo với mục tiêu chiến dịch.',
          'Phát triển nội dung mạng xã hội và thiết kế ấn phẩm nhận diện trên trang Facebook SBCYC.',
          'Lên ý tưởng và thiết kế tài liệu quảng bá, chuyển hóa concept sáng tạo thành hệ thống hình ảnh đồng bộ.',
        ],
      },
      approachExecution: {
        en: 'Built every post and graphic from the campaign objective outward—pairing concise copy with structured visual layouts so readers could absorb key event information at a glance.',
        vi: 'Bắt đầu mỗi bài viết và thiết kế từ mục tiêu của chiến dịch — kết hợp câu chữ cô đọng với bố cục thị giác mạch lạc để người đọc nắm bắt thông tin nhanh chóng.',
      },
      resultsImpact: {
        en: [
          'Maintained consistency in brand identity and tone of voice across Facebook communications.',
          'Delivered cohesive promotional materials supporting SBCYC Vietnam Hub events.',
        ],
        vi: [
          'Đảm bảo sự nhất quán về nhận diện thương hiệu và giọng văn trên các kênh truyền thông Facebook.',
          'Sản xuất hệ thống ấn phẩm quảng bá đồng bộ phục vụ các sự kiện của SBCYC Vietnam Hub.',
        ],
      },
      keyTakeaways: {
        en: 'Consistency builds recognition; thoughtful messaging turns attention into genuine community participation.',
        vi: 'Sự nhất quán tạo nên độ nhận diện; thông điệp chỉn chu biến sự chú ý thành sự đồng hành thực chất của cộng đồng.',
      },
    },
  },
  {
    id: 'mfr-logistics',
    number: '05',
    title: {
      en: 'Bringing Charity Events to Life',
      vi: 'Hiện thực hóa Sự kiện Chiếu phim Thiện nguyện',
    },
    organization: 'Movies For Relief',
    role: {
      en: 'Logistics Team Member',
      vi: 'Thành viên Ban Hậu cần',
    },
    period: { en: '2022 – 2023', vi: '2022 – 2023' },
    categories: ['Events'],
    summary: {
      en: 'Managed vendor sourcing, budget estimation, resource allocation, and on-site logistics to support seamless student-led charity film screenings.',
      vi: 'Phụ trách tìm kiếm nhà cung cấp, dự toán ngân sách, phân bổ nguồn lực và vận hành trực tiếp cho các buổi chiếu phim thiện nguyện.',
    },
    skills: [
      'Vendor Sourcing',
      'Budget Estimation',
      'Resource Allocation',
      'On-site Operations',
    ],
    editorialTheme: {
      monogram: 'MFR',
      eyebrow: 'Movies For Relief · 2022–2023',
      gradientClass: 'from-[#800000] via-[#650000] to-[#211919]',
    },
    layout: 'wide',
    links: [],
    gallery: [],
    caseStudy: {
      overview: {
        en: 'Movies For Relief is a charity film screening organization. As a Logistics team member, I focused on the operational backbone that allows community events to run calmly and reliably.',
        vi: 'Movies For Relief là tổ chức chiếu phim thiện nguyện do học sinh điều hành. Ở vị trí thành viên Ban Hậu cần, mình phụ trách phần nền tảng vận hành giúp sự kiện diễn ra suôn sẻ và chỉn chu.',
      },
      contextObjectives: {
        en: 'To prepare cost-conscious resources and dependable vendor coordination ahead of screenings, ensuring smooth guest and material flow on event day.',
        vi: 'Chuẩn bị nguồn lực tối ưu chi phí và phối hợp chặt chẽ với nhà cung cấp trước ngày chiếu, đảm bảo quy trình đón tiếp và vật phẩm diễn ra trơn tru.',
      },
      responsibilities: {
        en: [
          'Coordinated logistics including vendor sourcing, budget estimation, and resource allocation.',
          'Supported on-site event operations and coordinated preparation and distribution of event materials.',
        ],
        vi: [
          'Điều phối hậu cần bao gồm tìm kiếm nhà cung cấp, dự toán chi phí và phân bổ nguồn lực.',
          'Hỗ trợ vận hành trực tiếp tại sự kiện và phân phối tài liệu, vật phẩm chương trình.',
        ],
      },
      approachExecution: {
        en: 'Prioritized thorough checklists and clear pre-event cost breakdowns so surprises on screening day could be handled quickly without disrupting the audience experience.',
        vi: 'Ưu tiên danh mục chuẩn bị chi tiết và bảng dự toán rõ ràng trước giờ G, giúp đội ngũ xử lý nhanh các tình huống phát sinh mà không làm gián đoạn trải nghiệm khán giả.',
      },
      resultsImpact: {
        en: [
          'Supported seamless execution of student-led charity film screenings during 2022–2023.',
          'Strengthened practical foundations in operational discipline, budgeting, and teamwork.',
        ],
        vi: [
          'Góp phần tổ chức thành công các buổi chiếu phim thiện nguyện trong giai đoạn 2022–2023.',
          'Rèn luyện nền tảng vững chắc về kỷ luật vận hành, dự toán ngân sách và phối hợp hiện trường.',
        ],
      },
      keyTakeaways: {
        en: 'Great guest experiences are built quietly behind the scenes—in realistic budgets, punctual suppliers, and calm teamwork.',
        vi: 'Một trải nghiệm đáng nhớ của khán giả luôn bắt nguồn từ sự chuẩn bị thầm lặng phía sau hậu trường: ngân sách thực tế, nhà cung cấp đúng hẹn và sự bình tĩnh của tập thể.',
      },
    },
  },
];
