/**
 * TALONSEC — UI dictionary
 * English at `/`, Vietnamese at `/vi/`. Long-form page copy (About, etc.) lives
 * inline in its page; this dictionary covers navigation, labels, and chrome.
 */
export const locales = ['en', 'vi'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function localePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  return `/${locale}${path === '/' ? '' : path}`;
}

const en = {
  'tagline': 'Strike Beyond the Surface.',

  'nav.home': 'Home',
  'nav.writeups': 'Writeups',
  'nav.research': 'Research',
  'nav.team': 'Team',
  'nav.about': 'About',

  'a11y.skip': 'Skip to content',
  'a11y.openMenu': 'Open menu',
  'a11y.closeMenu': 'Close menu',
  'a11y.search': 'Search writeups',

  'hero.kicker': 'Independent CTF & Security Research Team',
  'hero.titleA': 'STRIKE BEYOND',
  'hero.titleB': 'THE SURFACE.',
  'hero.desc': 'TalonSec is a research-driven cybersecurity and CTF team. We compete, we dissect systems, and we publish what we learn — methodology, root causes, and lessons.',
  'hero.ctaWriteups': 'Explore Writeups',
  'hero.ctaResearch': 'Our Research',
  'hero.asideLabel': 'Operating Focus',

  'home.introKicker': 'Who We Are',
  'home.introTitle': 'A team that documents what it breaks.',
  'home.introBody':
    'TalonSec is a cybersecurity team built around capture-the-flag competition and original security research. Every challenge we solve and every system we study becomes a documented investigation — written to be read, reused, and challenged by others.',
  'home.introLink': 'More about the team',

  'section.viewAll': 'View All',
  'section.research': 'Research',
  'section.writeups': 'Writeups',
  'section.competitions': 'Competitions',
  'section.team': 'Team',

  'achievements.title': 'Competition record',
  'achievements.placeholderNote': 'Placeholder data — replace with verified results before launch.',

  'teamHighlights.title': 'Featured members',

  'cta.title': 'Collaborate with us',
  'cta.body': 'We are open to joint CTF participation, research exchange, and responsible collaboration with other teams and researchers.',
  'cta.primary': 'Get in touch',
  'cta.secondary': 'About TalonSec',

  'writeups.title': 'CTF Writeups',
  'writeups.description':
    'Solutions and technical explanations from capture-the-flag competitions — searchable and filterable by category, difficulty, and competition.',
  'writeups.searchPlaceholder': 'Search writeups…',
  'writeups.filterCategory': 'Category',
  'writeups.filterDifficulty': 'Difficulty',
  'writeups.filterCompetition': 'Competition',
  'writeups.sortNote': 'Sorted by publish date, newest first.',
  'writeups.wiringNote': 'Search & filters are wired in Phase 3.',

  'search.hint': 'Type at least 2 characters to search.',
  'search.noResults': 'No results for',
  'search.devHint': 'Full-text search requires the production build (npm run build).',
  'archive.empty': 'Nothing matches the selected filters.',
  'archive.showAll': 'Reset filters',

  'research.title': 'Research',
  'research.description':
    'Original security research, technical investigations, and source code analysis published by the team.',
  'research.related': 'Related research',

  'card.by': 'by',
  'card.read': 'Read',

  'meta.published': 'Published',
  'meta.updated': 'Last updated',
  'meta.author': 'Author',
  'meta.category': 'Category',
  'meta.difficulty': 'Difficulty',
  'meta.competition': 'Competition',
  'meta.tags': 'Tags',
  'meta.software': 'Affected software',
  'meta.disclosure': 'Disclosure status',
  'disclosure.none': 'Not applicable',
  'disclosure.coordinated': 'Coordinated disclosure',
  'disclosure.patched': 'Patched',
  'disclosure.unpatched': 'Unpublished / withheld',

  'article.toc': 'On this page',
  'article.relatedWriteups': 'Related writeups',
  'article.readInVi': 'Đọc bằng tiếng Việt',
  'article.readInEn': 'Read in English',

  'team.title': 'Team',
  'team.description': 'The people behind TalonSec — operators, researchers, and writers.',
  'team.interests': 'Interests',
  'team.profiles': 'Public profiles',
  'team.placeholderNote': 'Member profiles are demonstration placeholders until the real roster is added.',

  'about.title': 'About',

  'footer.description': 'Research-driven cybersecurity and CTF team.',
  'footer.nav': 'Navigate',
  'footer.content': 'Content',
  'footer.connect': 'Connect',
  'footer.rights': 'All rights reserved.',
  'footer.devNote': 'Development build — content shown is demonstration data.',

  'demo.badge': 'Demo content',
  'badge.en': 'EN',
  'badge.vi': 'VI',
  'home.enArchiveNote': 'From the English archive',

  'notfound.title': 'Page not found',
  'notfound.code': '404',
  'notfound.body': 'The page you are looking for does not exist or has moved.',
  'notfound.home': 'Return home',
  'notfound.writeups': 'Browse writeups',
};

type Dictionary = Record<keyof typeof en, string>;

const vi: Dictionary = {
  'tagline': 'Strike Beyond the Surface.',

  'nav.home': 'Trang chủ',
  'nav.writeups': 'Bài giải',
  'nav.research': 'Nghiên cứu',
  'nav.team': 'Đội ngũ',
  'nav.about': 'Giới thiệu',

  'a11y.skip': 'Chuyển thẳng đến nội dung',
  'a11y.openMenu': 'Mở menu',
  'a11y.closeMenu': 'Đóng menu',
  'a11y.search': 'Tìm kiếm bài giải',

  'hero.kicker': 'Đội ngũ nghiên cứu bảo mật & thi đấu CTF độc lập',
  'hero.titleA': 'VƯỢT QUA',
  'hero.titleB': 'LỚP VỎ BỀ MẶT.',
  'hero.desc': 'TalonSec là đội ngũ nghiên cứu bảo mật và thi đấu CTF chuyên sâu. Chúng tôi trực tiếp cọ xát, mổ xẻ hệ thống và chia sẻ lại những gì đúc kết được — từ phương pháp tiếp cận, nguyên nhân gốc rễ cho đến bài học thực tiễn.',
  'hero.ctaWriteups': 'Xem các bài giải',
  'hero.ctaResearch': 'Xem nghiên cứu',
  'hero.asideLabel': 'Trọng tâm hoạt động',

  'home.introKicker': 'Về chúng tôi',
  'home.introTitle': 'Đội ngũ ghi chép lại mọi thứ mình phá vỡ.',
  'home.introBody':
    'TalonSec là đội ngũ bảo mật phát triển từ các giải đấu CTF và hoạt động nghiên cứu chuyên sâu. Mỗi thử thách được giải quyết và mỗi hệ thống được bóc tách đều trở thành một tài liệu phân tích hoàn chỉnh — được viết ra để cộng đồng cùng đọc, kế thừa và phản biện.',
  'home.introLink': 'Tìm hiểu thêm về đội ngũ',

  'section.viewAll': 'Xem tất cả',
  'section.research': 'Nghiên cứu',
  'section.writeups': 'Bài giải',
  'section.competitions': 'Giải đấu',
  'section.team': 'Đội ngũ',

  'achievements.title': 'Thành tích thi đấu',
  'achievements.placeholderNote': 'Dữ liệu mẫu — sẽ được cập nhật bằng kết quả thực tế trước khi ra mắt.',

  'teamHighlights.title': 'Thành viên tiêu biểu',

  'cta.title': 'Hợp tác cùng chúng tôi',
  'cta.body': 'Chúng tôi luôn sẵn sàng kết nối để cùng tham gia các giải CTF, trao đổi chuyên môn và hợp tác nghiên cứu có trách nhiệm với các đội ngũ cũng như nhà nghiên cứu khác.',
  'cta.primary': 'Liên hệ',
  'cta.secondary': 'Về TalonSec',

  'writeups.title': 'Bài giải CTF',
  'writeups.description':
    'Lời giải và phân tích kỹ thuật từ các giải đấu CTF — hỗ trợ tìm kiếm và lọc theo chuyên mục, độ khó và giải đấu.',
  'writeups.searchPlaceholder': 'Tìm kiếm bài giải…',
  'writeups.filterCategory': 'Chuyên mục',
  'writeups.filterDifficulty': 'Độ khó',
  'writeups.filterCompetition': 'Giải đấu',
  'writeups.sortNote': 'Sắp xếp theo ngày đăng, mới nhất xếp trước.',
  'writeups.wiringNote': 'Tính năng tìm kiếm & bộ lọc sẽ được tích hợp ở Giai đoạn 3.',

  'search.hint': 'Nhập tối thiểu 2 ký tự để tìm kiếm.',
  'search.noResults': 'Không tìm thấy kết quả cho',
  'search.devHint': 'Tìm kiếm toàn văn yêu cầu bản build production (npm run build).',
  'archive.empty': 'Không tìm thấy nội dung phù hợp với bộ lọc đã chọn.',
  'archive.showAll': 'Đặt lại bộ lọc',

  'research.title': 'Nghiên cứu',
  'research.description':
    'Các công trình nghiên cứu bảo mật chuyên sâu, phân tích kỹ thuật và đánh giá mã nguồn do đội ngũ thực hiện.',
  'research.related': 'Nghiên cứu liên quan',

  'card.by': 'bởi',
  'card.read': 'Đọc tiếp',

  'meta.published': 'Ngày đăng',
  'meta.updated': 'Cập nhật lần cuối',
  'meta.author': 'Tác giả',
  'meta.category': 'Chuyên mục',
  'meta.difficulty': 'Độ khó',
  'meta.competition': 'Giải đấu',
  'meta.tags': 'Thẻ',
  'meta.software': 'Phần mềm bị ảnh hưởng',
  'meta.disclosure': 'Trạng thái công bố',
  'disclosure.none': 'Không áp dụng',
  'disclosure.coordinated': 'Công bố có phối hợp',
  'disclosure.patched': 'Đã vá lỗi',
  'disclosure.unpatched': 'Chưa công bố / Đang giữ kín',

  'article.toc': 'Mục lục',
  'article.relatedWriteups': 'Bài giải liên quan',
  'article.readInVi': 'Đọc bằng tiếng Việt',
  'article.readInEn': 'Read in English',

  'team.title': 'Đội ngũ',
  'team.description': 'Những gương mặt đứng sau TalonSec — từ thực chiến, nghiên cứu đến biên soạn tài liệu.',
  'team.interests': 'Lĩnh vực quan tâm',
  'team.profiles': 'Hồ sơ công khai',
  'team.placeholderNote': 'Thông tin thành viên hiện là dữ liệu minh họa và sẽ được cập nhật khi có danh sách chính thức.',

  'about.title': 'Giới thiệu',

  'footer.description': 'Đội ngũ nghiên cứu bảo mật và thi đấu CTF chuyên sâu.',
  'footer.nav': 'Điều hướng',
  'footer.content': 'Nội dung',
  'footer.connect': 'Kết nối',
  'footer.rights': 'Bảo lưu mọi quyền.',
  'footer.devNote': 'Bản dựng thử nghiệm — nội dung hiển thị hiện chỉ là dữ liệu minh họa.',

  'demo.badge': 'Nội dung mẫu',
  'badge.en': 'EN',
  'badge.vi': 'VI',
  'home.enArchiveNote': 'Từ kho lưu trữ tiếng Anh',

  'notfound.title': 'Không tìm thấy trang',
  'notfound.code': '404',
  'notfound.body': 'Trang bạn đang tìm kiếm không tồn tại hoặc đã được chuyển sang địa chỉ khác.',
  'notfound.home': 'Về trang chủ',
  'notfound.writeups': 'Xem các bài giải',
};

export const ui: Record<Locale, Dictionary> = { en, vi };

export function getUI(locale: Locale): Dictionary {
  return ui[locale] ?? en;
}

/** Format dates for the given locale context. */
export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
