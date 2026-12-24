'use strict';

// =========================================================
// 1. BILINGUAL (EN / FA) TRANSLATIONS & RTL MANAGEMENT
// =========================================================
const LANG_STORAGE_KEY = 'atiamo-lang';
const THEME_STORAGE_KEY = 'atiamo-theme';

const TRANSLATIONS = {
    en: {
        pageTitle: 'Atiamo Studio — UI/UX Designer & WordPress Web Developer (Netherlands)',
        metaDescription: 'Portfolio of Atiamo Studio — UI/UX Designer, WordPress & Front-End Web Developer (HTML, CSS, JS), and Brand Identity Designer working with teams and clients in the Netherlands and Iran.',
        ogTitle: 'Atiamo Studio — UI/UX Designer & Web Developer (Netherlands)',
        ogDescription: 'UI/UX Design, WordPress & Custom Web Development, and Brand Identity for teams and businesses in the Netherlands and Iran.',

        topBadgeAria: 'Open to Work and Projects in Netherlands and Iran',
        badgeFull: 'Open to Work & Projects • Netherlands & Iran',
        badgeShort: 'Open to Work • NL & IR',
        brandLogo: 'Atiamo Studio',

        langBtnAria: 'تغییر به فارسی',
        langBtnTitle: 'تغییر به فارسی',

        themeToDarkAria: 'Switch to dark mode',
        themeToDarkTitle: 'Switch to Dark Mode',
        themeToLightAria: 'Switch to light mode',
        themeToLightTitle: 'Switch to Light Mode',

        navAria: 'Primary Navigation',
        navHomeTitle: 'Home',
        navHomeDesc: 'Overview & introduction.',
        navServicesTitle: 'What I Do',
        navServicesDesc: 'UI/UX, WordPress & web development.',
        navWorksTitle: 'Selected Work',
        navWorksDesc: 'Brand, UX & web projects.',
        navAboutTitle: 'About Me',
        navAboutDesc: 'Background, skills & contact.',

        heroTitle: 'Atiamo Studio',
        heroSubtitle: 'UI/UX Designer & Web Developer in the Netherlands — WordPress, Custom Code & Brand Identity',
        heroCta: 'View My Work',

        servicesTitle: 'What I Do',
        servicesTag: '01 / Capabilities',
        servicesIntro: 'I bridge the gap between design and development. By combining strong UX thinking, clean visual design, and smart AI workflows, I turn ideas into fast, user-friendly websites and digital products—without unnecessary complexity.',
        deliverablesLabel: 'What I Deliver:',

        s1Title: 'UI/UX & Product Design',
        s1Desc: 'I design websites and digital products that feel natural and easy to use. With a deep focus on user behavior, clear structure, and clean layouts, I turn complex ideas into intuitive interfaces that users actually enjoy.',
        s1Tag1: 'User Experience (UX)',
        s1Tag2: 'Wireframes & User Flows',
        s1Tag3: 'Interactive Prototypes',
        s1Tag4: 'Clean UI Design',
        s1Tag5: 'Figma Design Systems',

        s2Title: 'WordPress & Custom Web Development',
        s2Desc: 'I build fast, reliable websites using both WordPress and custom code (HTML, CSS, JavaScript). Using modern AI workflows, I turn designs into responsive, well-structured websites with smooth motion and clean performance.',
        s2Tag1: 'WordPress Development',
        s2Tag2: 'HTML5, CSS3 & JavaScript',
        s2Tag3: 'Responsive Layouts',
        s2Tag4: 'Speed & Performance',
        s2Tag5: 'Web Motion & Animations',

        s3Title: 'Brand Identity, Motion & UX Audits',
        s3Desc: 'I create clear visual brand identities and smooth motion graphics that help companies stand out with confidence. I also review existing websites to fix usability issues and build organized Figma UI kits so teams can ship faster.',
        s3Tag1: 'Brand Identity',
        s3Tag2: 'Motion Graphics',
        s3Tag3: 'Website UX Audits',
        s3Tag4: 'Figma UI Kits',
        s3Tag5: 'AI-Assisted Workflows',

        worksTitle: 'Selected Work',
        worksTag: '02 / Case Studies',
        imgPlaceholder: 'Project Image (16:10)',
        viewCase: 'View Case Study',
        hideCase: 'Hide Case Study',
        closeCase: 'Close',
        challengeHeading: 'The Challenge',
        solutionHeading: 'Solution & Impact',

        w1ImgAlt: 'Dalona — Brand Identity & UI/UX Design',
        w1Subject: 'Brand Identity & UI/UX Design',
        w1Title: 'Dalona',
        w1Desc: 'Complete visual identity, logo system, and user-centered UI/UX design created to give the brand a clear, modern, and trustworthy presence.',
        w1Meta1: '<strong>Role:</strong> Brand &amp; UI/UX Designer',
        w1Meta2: '<strong>Deliverables:</strong> Logo, Visual System, Web UI',
        w1Challenge: 'Dalona needed a cohesive visual language that balanced warmth and modern professionalism to stand out in a competitive market and earn immediate customer trust.',
        w1Solution: 'Developed a timeless geometric logo mark, a clean typography hierarchy, and a modular UI design system in Figma—resulting in consistent brand recognition across digital touchpoints.',

        w2ImgAlt: 'BySaman — Brand Identity, UI/UX & Web Development',
        w2Subject: 'Brand Identity, UI/UX & Web Development',
        w2Title: 'BySaman',
        w2Desc: 'End-to-end brand identity, UI/UX design, and website development built specifically for the Dutch market—combining clear local communication with a clean visual experience.',
        w2Meta1: '<strong>Market:</strong> Netherlands',
        w2Meta2: '<strong>Stack:</strong> Figma, WordPress, Custom CSS/JS',
        w2Challenge: 'Establishing a credible, approachable digital presence tailored to Dutch users with clear service presentation and frictionless contact pathways.',
        w2Solution: 'Designed the full brand identity from scratch and built a fast, responsive website with clear Dutch/English messaging, structured service flows, and optimized Core Web Vitals.',

        w3ImgAlt: 'ZernIQ — UI/UX Design & Web Development',
        w3Subject: 'UI/UX Design & Web Development',
        w3Title: 'ZernIQ',
        w3Desc: 'Website design and front-end development for ZernIQ, a Dutch startup—structured to explain their product clearly and build instant trust with visitors.',
        w3Meta1: '<strong>Client:</strong> Dutch Tech Startup',
        w3Meta2: '<strong>Stack:</strong> UI/UX, HTML5, CSS3, JS',
        w3Challenge: 'Translating a technical startup value proposition into an intuitive, scannable web experience that investors and early adopters could grasp in seconds.',
        w3Solution: 'Crafted a sharp information architecture with clear visual storytelling, subtle micro-interactions, and clean semantic front-end code for instant page loads.',

        w4ImgAlt: 'Takhfifan Bazaar — Brand Identity & E-Commerce UI/UX',
        w4Subject: 'Brand Identity & E-Commerce UI/UX',
        w4Title: 'Takhfifan Bazaar',
        w4Desc: "Full brand identity and e-commerce UI/UX design for one of Iran's largest home appliance retailers, focused on easy product discovery and a smooth buying flow.",
        w4Meta1: '<strong>Scale:</strong> Large E-Commerce Retail',
        w4Meta2: '<strong>Focus:</strong> UX Research, Design System',
        w4Challenge: 'Handling a massive catalog of home appliances with complex technical specs without overwhelming shoppers or causing checkout drop-offs.',
        w4Solution: 'Redesigned category filtering, product comparison cards, and a streamlined mobile-first checkout flow paired with a bold, trustworthy retail brand identity.',

        w5ImgAlt: 'Garichi — Brand Identity & Platform UI/UX',
        w5Subject: 'Brand Identity & Platform UI/UX',
        w5Title: 'Garichi',
        w5Desc: 'Brand identity and UI/UX design for a pioneering freight and logistics platform in Iran, turning complex shipping workflows into a simple, reliable user experience.',
        w5Meta1: '<strong>Domain:</strong> Freight &amp; Logistics',
        w5Meta2: '<strong>Deliverables:</strong> Identity, Driver &amp; Client UX',
        w5Challenge: 'Connecting cargo owners and fleet drivers on a single digital platform where users had varying levels of technical familiarity and needed fast, error-free booking.',
        w5Solution: 'Created a distinct, high-visibility brand identity and simplified multi-step shipment booking and real-time tracking into clear, guided screens.',

        aboutTitle: 'About Me',
        aboutTag: '03 / Profile & Contact',
        aboutP1: 'I am a multidisciplinary UI/UX Designer, Web Developer, and Brand Designer with years of hands-on experience across computers, design systems, and web technologies. Because I understand both visual design and how websites are actually built—from WordPress to custom HTML, CSS, and JavaScript—I bridge the gap between ideas and working products.',
        aboutP2: 'By combining deep UX thinking, artistic attention to detail, and modern AI tools (including Claude for motion and code), I work fast, solve problems practically, and communicate clearly. Having already worked on projects for clients in the Netherlands, I am open to joining forward-thinking teams or taking on selected projects.',

        skill1: 'UI/UX Design',
        skill2: 'Brand Identity',
        skill3: 'WordPress',
        skill4: 'HTML5 & CSS3',
        skill5: 'JavaScript',
        skill6: 'Figma',
        skill7: 'Adobe Photoshop',
        skill8: 'Motion Graphics (Claude)',
        skill9: 'AI-Powered Workflows',
        skill10: 'VS Code',
        skill11: 'Linux & Terminal',

        emailLabel: 'Email:',
        copyDefault: 'Copy Email',
        copyDone: 'Copied!',
        whatsappText: 'WhatsApp',
        footerCopyright: '&copy; 2026 Atiamo Studio. All rights reserved.'
    },

    fa: {
        pageTitle: 'استودیو آتیامو — طراح UI/UX و توسعه‌دهنده وب و وردپرس (هلند)',
        metaDescription: 'نمونه‌کارهای استودیو آتیامو — طراح رابط و تجربه کاربری (UI/UX)، توسعه‌دهنده وردپرس و فرانت‌اند (HTML، CSS، JS) و طراح هویت بصری برند با تجربه همکاری با تیم‌ها و کارفرمایان در هلند و ایران.',
        ogTitle: 'استودیو آتیامو — طراح UI/UX و توسعه‌دهنده وب (هلند)',
        ogDescription: 'طراحی UI/UX، توسعه وب با وردپرس و کدنویسی اختصاصی و طراحی هویت بصری برند برای کسب‌وکارها و تیم‌ها در هلند و ایران.',

        topBadgeAria: 'آماده همکاری و پذیرش پروژه در هلند و ایران',
        badgeFull: 'آماده همکاری و پروژه • هلند و ایران',
        badgeShort: 'آماده همکاری • هلند و ایران',
        brandLogo: 'استودیو آتیامو',

        langBtnAria: 'Change to English',
        langBtnTitle: 'Change to English',

        themeToDarkAria: 'تغییر به حالت تیره',
        themeToDarkTitle: 'تغییر به حالت تیره',
        themeToLightAria: 'تغییر به حالت روشن',
        themeToLightTitle: 'تغییر به حالت روشن',

        navAria: 'منوی اصلی',
        navHomeTitle: 'خانه',
        navHomeDesc: 'نمای کلی و معرفی.',
        navServicesTitle: 'خدمات من',
        navServicesDesc: 'طراحی UI/UX، وردپرس و توسعه وب.',
        navWorksTitle: 'نمونه‌کارها',
        navWorksDesc: 'پروژه‌های برند، تجربه کاربری و وب.',
        navAboutTitle: 'درباره من',
        navAboutDesc: 'سوابق، مهارت‌ها و تماس.',

        heroTitle: 'استودیو آتیامو',
        heroSubtitle: 'طراح UI/UX و توسعه‌دهنده وب در هلند — وردپرس، کدنویسی اختصاصی و هویت بصری برند',
        heroCta: 'مشاهده نمونه‌کارها',

        servicesTitle: 'خدمات من',
        servicesTag: '۰۱ / توانمندی‌ها',
        servicesIntro: 'من فاصله میان طراحی و توسعه را پر می‌کنم. با ترکیب تفکر عمیق تجربه کاربری (UX)، طراحی بصری تمیز و جریان‌های کاری هوشمند مبتنی بر هوش مصنوعی، ایده‌ها را به وب‌سایت‌ها و محصولات دیجیتال سریع و کاربرپسند تبدیل می‌کنم — بدون پیچیدگی‌های اضافی.',
        deliverablesLabel: 'خروجی‌های این خدمت:',

        s1Title: 'طراحی UI/UX و محصول دیجیتال',
        s1Desc: 'وب‌سایت‌ها و محصولات دیجیتالی طراحی می‌کنم که کار با آن‌ها طبیعی، روان و ساده است. با تمرکز دقیق بر رفتار کاربر، ساختار شفاف و چیدمان منظم، ایده‌های پیچیده را به رابط‌های کاربری شهودی و لذت‌بخش تبدیل می‌کنم.',
        s1Tag1: 'تجربه کاربری (UX)',
        s1Tag2: 'وایرفریم و جریان کاربری',
        s1Tag3: 'پروتوتایپ تعاملی',
        s1Tag4: 'طراحی رابط کاربری مدرن (UI)',
        s1Tag5: 'دیزاین سیستم در فیگما',

        s2Title: 'توسعه وب با وردپرس و کدنویسی اختصاصی',
        s2Desc: 'وب‌سایت‌های سریع و پایدار را هم با وردپرس و هم با کدنویسی اختصاصی (HTML، CSS و JavaScript) پیاده‌سازی می‌کنم. با بهره‌گیری از ابزارهای مدرن هوش مصنوعی، طرح‌ها را به سایت‌های واکنش‌گرا با انیمیشن‌های نرم و عملکرد بهینه تبدیل می‌کنم.',
        s2Tag1: 'توسعه و طراحی وردپرس',
        s2Tag2: 'کدنویسی HTML5، CSS3 و JS',
        s2Tag3: 'طراحی کاملاً واکنش‌گرا',
        s2Tag4: 'بهینه‌سازی سرعت و عملکرد',
        s2Tag5: 'موشن و انیمیشن‌های وب',

        s3Title: 'هویت بصری برند، موشن و ممیزی UX',
        s3Desc: 'هویت‌های بصری متمایز و موشن‌گرافیک‌های روان خلق می‌کنم تا کسب‌وکارها با اعتمادبه‌نفس دیده شوند. همچنین وب‌سایت‌های فعلی را برای رفع مشکلات کاربردپذیری بررسی کرده و کیت‌های رابط کاربری منظم در فیگما می‌سازم تا تیم‌ها سریع‌تر محصول را عرضه کنند.',
        s3Tag1: 'هویت بصری برند',
        s3Tag2: 'موشن گرافیک',
        s3Tag3: 'بررسی و ممیزی UX سایت',
        s3Tag4: 'کیت رابط کاربری فیگما',
        s3Tag5: 'جریان کار مبتنی بر هوش مصنوعی',

        worksTitle: 'نمونه‌کارهای منتخب',
        worksTag: '۰۲ / مطالعات موردی',
        imgPlaceholder: 'تصویر پروژه (۱۶:۱۰)',
        viewCase: 'مشاهده مطالعه موردی',
        hideCase: 'بستن مطالعه موردی',
        closeCase: 'بستن',
        challengeHeading: 'چالش پروژه',
        solutionHeading: 'راه‌حل و دستاورد',

        w1ImgAlt: 'دالونا — هویت بصری برند و طراحی UI/UX',
        w1Subject: 'هویت بصری برند و طراحی UI/UX',
        w1Title: 'دالونا (Dalona)',
        w1Desc: 'طراحی کامل هویت بصری، سیستم لوگو و رابط و تجربه کاربری (UI/UX) کاربرمحور برای ایجاد حضوری شفاف، مدرن و قابل اعتماد برای برند.',
        w1Meta1: '<strong>نقش:</strong> طراح برند و UI/UX',
        w1Meta2: '<strong>خروجی‌ها:</strong> لوگو، سیستم بصری، رابط وب',
        w1Challenge: 'دالونا به یک زبان بصری یکپارچه نیاز داشت که میان صمیمیت و حرفه‌ای‌گری مدرن تعادل ایجاد کند تا در بازار رقابتی متمایز شود و در نگاه اول اعتماد مشتریان را جلب کند.',
        w1Solution: 'طراحی لوگوی هندسی ماندگار، سلسله‌مراتب تایپوگرافی تمیز و دیزاین سیستم ماژولار در فیگما که منجر به یکپارچگی و شناخته‌شدن برند در تمام نقاط تماس دیجیتال شد.',

        w2ImgAlt: 'بای‌سامان — هویت بصری، UI/UX و توسعه وب',
        w2Subject: 'هویت بصری، UI/UX و توسعه وب',
        w2Title: 'بای‌سامان (BySaman)',
        w2Desc: 'طراحی صفر تا صد هویت بصری، رابط و تجربه کاربری و توسعه وب‌سایت اختصاصی برای بازار هلند — ترکیبی از ارتباط شفاف بومی و تجربه بصری مینیمال.',
        w2Meta1: '<strong>بازار هدف:</strong> هلند',
        w2Meta2: '<strong>تکنولوژی‌ها:</strong> فیگما، وردپرس، CSS/JS اختصاصی',
        w2Challenge: 'ایجاد یک حضور دیجیتال معتبر و صمیمی متناسب با کاربران هلندی همراه با معرفی شفاف خدمات و مسیرهای ارتباطی سریع و بدون پیچیدگی.',
        w2Solution: 'طراحی کامل هویت برند از پایه و ساخت وب‌سایتی سریع و واکنش‌گرا با پیام‌رسانی شفاف هلندی/انگلیسی، ساختار منظم خدمات و بهینه‌سازی شاخص‌های سرعت وب.',

        w3ImgAlt: 'زرنیک — طراحی UI/UX و توسعه وب',
        w3Subject: 'طراحی UI/UX و توسعه وب',
        w3Title: 'زرنیک (ZernIQ)',
        w3Desc: 'طراحی وب‌سایت و توسعه فرانت‌اند برای استارتاپ هلندی ZernIQ — با ساختاری هدفمند برای معرفی شفاف محصول و جلب اعتماد فوری بازدیدکنندگان.',
        w3Meta1: '<strong>کارفرما:</strong> استارتاپ فناوری هلندی',
        w3Meta2: '<strong>تکنولوژی‌ها:</strong> UI/UX، HTML5، CSS3، JS',
        w3Challenge: 'تبدیل ارزش پیشنهادی فنی یک استارتاپ به یک تجربه وب شهودی و قابل درک که سرمایه‌گذاران و کاربران اولیه بتوانند در چند ثانیه آن را درک کنند.',
        w3Solution: 'طراحی معماری اطلاعات دقیق با روایت بصری روشن، ریزتعامل‌های ظریف و کدنویسی فرانت‌اند استاندارد و تمیز برای بارگذاری آنی صفحات.',

        w4ImgAlt: 'تخفیفان بازار — هویت بصری برند و طراحی فروشگاهی',
        w4Subject: 'هویت بصری برند و طراحی UI/UX فروشگاهی',
        w4Title: 'تخفیفان بازار',
        w4Desc: 'طراحی جامع هویت بصری برند و رابط و تجربه کاربری فروشگاهی برای یکی از بزرگ‌ترین مجموعه‌های لوازم خانگی ایران با تمرکز بر جست‌وجوی آسان محصول و فرآیند خرید روان.',
        w4Meta1: '<strong>مقیاس:</strong> فروشگاه اینترنتی بزرگ',
        w4Meta2: '<strong>تمرکز:</strong> پژوهش تجربه کاربری، دیزاین سیستم',
        w4Challenge: 'مدیریت کاتالوگ گسترده لوازم خانگی با مشخصات فنی متنوع، بدون سردرگم کردن خریداران یا ایجاد ریزش در مرحله نهایی‌سازی خرید.',
        w4Solution: 'بازطراحی سیستم فیلتر دسته‌بندی‌ها، کارت‌های مقایسه محصول و فرآیند پرداخت موبایل‌محور در کنار هویت بصری قدرتمند و قابل اعتماد.',

        w5ImgAlt: 'گاریچی — هویت بصری برند و طراحی پلتفرم',
        w5Subject: 'هویت بصری برند و طراحی UI/UX پلتفرم',
        w5Title: 'گاریچی',
        w5Desc: 'طراحی هویت بصری برند و رابط و تجربه کاربری برای یکی از پلتفرم‌های پیشگام حمل‌ونقل و لجستیک در ایران؛ تبدیل فرآیندهای پیچیده باربری به تجربه‌ای ساده و مطمئن.',
        w5Meta1: '<strong>حوزه فعالیت:</strong> حمل‌ونقل و لجستیک',
        w5Meta2: '<strong>خروجی‌ها:</strong> هویت برند، UX راننده و صاحب بار',
        w5Challenge: 'اتصال صاحبان بار و رانندگان ناوگان در یک پلتفرم دیجیتال واحد که کاربران آن سطوح متفاوتی از آشنایی با فناوری داشتند و نیازمند ثبت سریع و بی‌خطای سفارش بودند.',
        w5Solution: 'خلق هویت بصری متمایز و خوانا و ساده‌سازی فرآیند چندمرحله‌ای اعلام بار و رهگیری لحظه‌ای به صفحاتی روشن و مرحله‌به‌مرحله.',

        aboutTitle: 'درباره من',
        aboutTag: '۰۳ / پروفایل و تماس',
        aboutP1: 'من طراح چندتخصصی UI/UX، توسعه‌دهنده وب و طراح هویت برند با سال‌ها تجربه عملی در حوزه کامپیوتر، دیزاین سیستم‌ها و فناوری‌های وب هستم. از آنجا که هم به طراحی بصری مسلط هستم و هم نحوه پیاده‌سازی واقعی وب‌سایت‌ها — از وردپرس تا کدنویسی اختصاصی HTML، CSS و JavaScript — را می‌دانم، پلی مطمئن میان ایده و محصول نهایی می‌سازم.',
        aboutP2: 'با ترکیب تفکر عمیق تجربه کاربری، دقت هنری به جزئیات و ابزارهای مدرن هوش مصنوعی (از جمله Claude برای موشن و کدنویسی)، با سرعت بالا کار می‌کنم، مسائل را به‌صورت عملی حل می‌کنم و ارتباطی شفاف دارم. با سابقه همکاری در پروژه‌هایی برای کارفرمایان هلندی، آماده پیوستن به تیم‌های پیشرو یا پذیرش پروژه‌های منتخب هستم.',

        skill1: 'طراحی UI/UX',
        skill2: 'هویت بصری برند',
        skill3: 'وردپرس',
        skill4: 'HTML5 و CSS3',
        skill5: 'جاوااسکریپت',
        skill6: 'فیگما',
        skill7: 'فتوشاپ',
        skill8: 'موشن گرافیک (Claude)',
        skill9: 'جریان کار با هوش مصنوعی',
        skill10: 'VS Code',
        skill11: 'لینوکس و ترمینال',

        emailLabel: 'ایمیل:',
        copyDefault: 'کپی ایمیل',
        copyDone: 'کپی شد!',
        whatsappText: 'واتساپ',
        footerCopyright: '&copy; ۲۰۲۶ استودیو آتیامو. تمامی حقوق محفوظ است.'
    }
};

// Cached DOM References
const langToggleBtn = document.getElementById('lang-toggle');
const langTooltipEl = document.getElementById('lang-tooltip');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeTooltipEl = document.getElementById('theme-tooltip');
const themeColorMeta = document.getElementById('theme-color-meta');
const metaDescEl = document.getElementById('meta-description');
const ogTitleEl = document.getElementById('og-title');
const ogDescEl = document.getElementById('og-description');
const topBar = document.querySelector('.top-bar');
const bottomNav = document.querySelector('.bottom-nav');
const navItems = Array.from(document.querySelectorAll('.bottom-nav .nav-item'));
const heroSection = document.getElementById('hero');
const cursorGlow = document.getElementById('cursor-glow');
const progressBar = document.getElementById('scroll-progress');
const sections = Array.from(document.querySelectorAll('main section[id]'));
const workCards = Array.from(document.querySelectorAll('.work-card'));
const cards = Array.from(document.querySelectorAll('article'));
const magneticEls = Array.from(document.querySelectorAll('.btn-outline, .top-badge, .lang-toggle, .theme-toggle'));

const i18nNodes = document.querySelectorAll('[data-i18n]');
const i18nHtmlNodes = document.querySelectorAll('[data-i18n-html]');
const i18nAltNodes = document.querySelectorAll('[data-i18n-alt]');
const i18nPlaceholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
const i18nAriaNodes = document.querySelectorAll('[data-i18n-aria]');

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

let themeTransitionTimer;

function getCurrentLang() {
    return document.documentElement.getAttribute('lang') === 'fa' ? 'fa' : 'en';
}

function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function t(key) {
    const lang = getCurrentLang();
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || '';
}

function syncThemeToggleAria() {
    if (!themeToggleBtn) return;

    const isDark = getCurrentTheme() === 'dark';
    const isRtl = getCurrentLang() === 'fa';

    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute('aria-label', isDark ? t('themeToLightAria') : t('themeToDarkAria'));

    if (themeTooltipEl) {
        themeTooltipEl.textContent = isDark ? t('themeToLightTitle') : t('themeToDarkTitle');
        themeTooltipEl.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    }
}

function applyTheme(theme, animate = false) {
    const isDark = theme === 'dark';

    if (animate) {
        document.documentElement.classList.add('theme-transitioning');
        clearTimeout(themeTransitionTimer);
        themeTransitionTimer = setTimeout(() => {
            document.documentElement.classList.remove('theme-transitioning');
        }, 380);
    }

    document.documentElement.setAttribute('data-theme', theme);
    if (themeColorMeta) {
        themeColorMeta.setAttribute('content', isDark ? '#09090b' : '#f4f4f5');
    }

    syncThemeToggleAria();

    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {}
}

function applyLanguage(lang) {
    const normalized = lang === 'fa' ? 'fa' : 'en';
    const isRtl = normalized === 'fa';
    const dict = TRANSLATIONS[normalized];

    document.documentElement.setAttribute('lang', normalized);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');

    document.title = dict.pageTitle;
    if (metaDescEl) metaDescEl.setAttribute('content', dict.metaDescription);
    if (ogTitleEl) ogTitleEl.setAttribute('content', dict.ogTitle);
    if (ogDescEl) ogDescEl.setAttribute('content', dict.ogDescription);

    i18nNodes.forEach((el) => {
        const val = dict[el.dataset.i18n];
        if (val !== undefined) el.textContent = val;
    });
    i18nHtmlNodes.forEach((el) => {
        const val = dict[el.dataset.i18nHtml];
        if (val !== undefined) el.innerHTML = val;
    });
    i18nAltNodes.forEach((el) => {
        const val = dict[el.dataset.i18nAlt];
        if (val !== undefined) el.setAttribute('alt', val);
    });
    i18nPlaceholderNodes.forEach((el) => {
        const val = dict[el.dataset.i18nPlaceholder];
        if (val !== undefined) el.setAttribute('data-placeholder', val);
    });
    i18nAriaNodes.forEach((el) => {
        const val = dict[el.dataset.i18nAria];
        if (val !== undefined) el.setAttribute('aria-label', val);
    });

    workCards.forEach((card) => {
        const toggleLabel = card.querySelector('.case-toggle-btn .toggle-text');
        if (toggleLabel) {
            toggleLabel.textContent = card.classList.contains('is-open') ? dict.hideCase : dict.viewCase;
        }
    });

    if (langToggleBtn) {
        langToggleBtn.setAttribute('aria-checked', String(isRtl));
        langToggleBtn.classList.toggle('is-fa', isRtl);
        langToggleBtn.setAttribute('aria-label', dict.langBtnAria);
    }
    if (langTooltipEl) {
        langTooltipEl.textContent = dict.langBtnTitle;
        langTooltipEl.setAttribute('dir', isRtl ? 'ltr' : 'rtl');
    }

    syncThemeToggleAria();

    try {
        localStorage.setItem(LANG_STORAGE_KEY, normalized);
    } catch (e) {}

    syncLayoutMetrics();
    requestAnimationFrame(() => {
        syncLayoutMetrics();
        scheduleScrollUpdate();
    });
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark', true);
    });
}

if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        applyLanguage(getCurrentLang() === 'fa' ? 'en' : 'fa');
    });
}

// =========================================================
// 2. CACHED LAYOUT METRICS & SLIDING NAV PILL
// =========================================================
const layout = {
    winHeight: window.innerHeight,
    docHeight: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
    headerHeight: topBar ? topBar.offsetHeight : 72,
    heroWidth: heroSection ? heroSection.offsetWidth : window.innerWidth,
    heroHeight: heroSection ? heroSection.offsetHeight : window.innerHeight,
    sectionOffsets: []
};

let navPill = null;
if (bottomNav) {
    navPill = document.createElement('span');
    navPill.className = 'nav-sliding-pill';
    navPill.setAttribute('aria-hidden', 'true');
    bottomNav.prepend(navPill);
}

function refreshLayoutCache() {
    layout.winHeight = window.innerHeight;
    layout.docHeight = Math.max(0, document.documentElement.scrollHeight - layout.winHeight);
    layout.headerHeight = topBar ? topBar.offsetHeight : 72;

    if (heroSection) {
        layout.heroWidth = heroSection.offsetWidth;
        layout.heroHeight = heroSection.offsetHeight;
    }

    layout.sectionOffsets = sections.map((section) => ({
        id: section.id,
        top: section.offsetTop
    }));
}

function positionNavPill(activeItem) {
    if (!navPill || !activeItem) return;
    navPill.style.width = `${activeItem.offsetWidth}px`;
    navPill.style.height = `${activeItem.offsetHeight}px`;
    navPill.style.transform = `translate3d(${activeItem.offsetLeft}px, ${activeItem.offsetTop}px, 0)`;
    navPill.style.opacity = '1';
}

function syncLayoutMetrics() {
    refreshLayoutCache();
    if (topBar) {
        document.documentElement.style.setProperty('--header-h', `${layout.headerHeight}px`);
    }
    if (bottomNav) {
        document.documentElement.style.setProperty('--bottom-nav-h', `${bottomNav.offsetHeight}px`);
        const activeNav = bottomNav.querySelector('.nav-item.active');
        if (activeNav) positionNavPill(activeNav);
    }
}

if ('ResizeObserver' in window) {
    const layoutObserver = new ResizeObserver(syncLayoutMetrics);
    if (topBar) layoutObserver.observe(topBar);
    if (bottomNav) layoutObserver.observe(bottomNav);
    if (document.body) layoutObserver.observe(document.body);
}

window.addEventListener('resize', syncLayoutMetrics, { passive: true });
window.addEventListener('orientationchange', () => setTimeout(syncLayoutMetrics, 120), { passive: true });
window.addEventListener('load', syncLayoutMetrics, { passive: true });

// =========================================================
// 3. COPY EMAIL FUNCTIONALITY (With In-App Browser Fallback)
// =========================================================
const copyBtn = document.getElementById('copy-email-btn');
const emailText = document.getElementById('email-text');
let copyTimeout;

function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            resolve();
        } catch (err) {
            reject(err);
        } finally {
            document.body.removeChild(textArea);
        }
    });
}

if (copyBtn && emailText) {
    copyBtn.addEventListener('click', () => {
        copyToClipboard(emailText.textContent.trim()).then(() => {
            copyBtn.classList.add('copied');
            clearTimeout(copyTimeout);
            copyTimeout = setTimeout(() => {
                copyBtn.classList.remove('copied');
            }, 2000);
        });
    });
}

// =========================================================
// 4. CASE STUDY DROPDOWN / DROPUP ACCORDION
// =========================================================
workCards.forEach((card) => {
    const toggleBtn = card.querySelector('.case-toggle-btn');
    const closeBtn = card.querySelector('.case-close-btn');
    const dropdown = card.querySelector('.case-dropdown');
    const toggleLabel = toggleBtn?.querySelector('.toggle-text');

    if (!toggleBtn || !dropdown) return;

    function setCaseState(isOpen) {
        card.classList.toggle('is-open', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        dropdown.setAttribute('aria-hidden', String(!isOpen));

        if (toggleLabel) {
            toggleLabel.textContent = isOpen ? t('hideCase') : t('viewCase');
        }

        clearTimeout(card._layoutSyncTimer);
        card._layoutSyncTimer = setTimeout(() => {
            refreshLayoutCache();
            scheduleScrollUpdate();
        }, 520);
    }

    toggleBtn.addEventListener('click', () => {
        setCaseState(!card.classList.contains('is-open'));
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            setCaseState(false);

            const cardTop = card.getBoundingClientRect().top;
            const headerOffset = layout.headerHeight + 20;
            if (cardTop < headerOffset) {
                window.scrollTo(0, window.scrollY + cardTop - headerOffset);
            }
        });
    }
});

// =========================================================
// 5. HERO-ONLY DELAYED CURSOR SPOTLIGHT (Zero-Reflow RAF)
// =========================================================
let updateHeroGlowOnScroll = null;

if (heroSection && cursorGlow) {
    let targetX = layout.heroWidth * 0.5;
    let targetY = layout.heroHeight * 0.45;
    let currentX = targetX;
    let currentY = targetY;
    let lastClientX = null;
    let lastClientY = null;
    let glowRafId = null;
    const ease = 0.095;

    function stepHeroGlow() {
        if (!finePointerQuery.matches) {
            glowRafId = null;
            return;
        }

        const dx = targetX - currentX;
        const dy = targetY - currentY;

        if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
            currentX += dx * ease;
            currentY += dy * ease;
            cursorGlow.style.setProperty('--x', `${currentX.toFixed(1)}px`);
            cursorGlow.style.setProperty('--y', `${currentY.toFixed(1)}px`);
            glowRafId = requestAnimationFrame(stepHeroGlow);
        } else {
            currentX = targetX;
            currentY = targetY;
            cursorGlow.style.setProperty('--x', `${currentX.toFixed(1)}px`);
            cursorGlow.style.setProperty('--y', `${currentY.toFixed(1)}px`);
            glowRafId = null;
        }
    }

    function updateHeroGlowPosition(clientX, clientY, scrollY = window.scrollY) {
        if (!finePointerQuery.matches) {
            cursorGlow.classList.remove('is-active');
            return;
        }

        const docY = clientY + scrollY;
        const isInsideHero = docY >= 0 && docY <= layout.heroHeight && clientX >= 0 && clientX <= layout.heroWidth;

        if (isInsideHero) {
            targetX = clientX;
            targetY = docY;
            cursorGlow.classList.add('is-active');
            if (glowRafId === null) {
                glowRafId = requestAnimationFrame(stepHeroGlow);
            }
        } else {
            cursorGlow.classList.remove('is-active');
        }
    }

    window.addEventListener('mousemove', (e) => {
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        updateHeroGlowPosition(lastClientX, lastClientY);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        cursorGlow.classList.remove('is-active');
    });

    updateHeroGlowOnScroll = (scrollY) => {
        if (lastClientX !== null && lastClientY !== null) {
            updateHeroGlowPosition(lastClientX, lastClientY, scrollY);
        }
    };
}

// =========================================================
// 6. CARD SPOTLIGHT, SUBTLE 3D TILT & MAGNETIC BUTTONS (RAF)
// =========================================================
let interactiveRects = new WeakMap();

function getCachedRect(el) {
    let rect = interactiveRects.get(el);
    if (!rect) {
        rect = el.getBoundingClientRect();
        interactiveRects.set(el, rect);
    }
    return rect;
}

cards.forEach((card) => {
    const maxTilt = card.classList.contains('service-card') ? 1.1 : 1.7;
    let rafPending = false;
    let pointerX = 0;
    let pointerY = 0;

    card.addEventListener('mouseenter', () => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        interactiveRects.set(card, card.getBoundingClientRect());
    }, { passive: true });

    card.addEventListener('mousemove', (e) => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        pointerX = e.clientX;
        pointerY = e.clientY;

        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(() => {
                rafPending = false;
                const rect = getCachedRect(card);
                if (!rect.width || !rect.height) return;

                const x = pointerX - rect.left;
                const y = pointerY - rect.top;
                const normX = (x / rect.width) - 0.5;
                const normY = (y / rect.height) - 0.5;

                card.style.setProperty('--card-x', `${x.toFixed(1)}px`);
                card.style.setProperty('--card-y', `${y.toFixed(1)}px`);
                card.style.setProperty('--tilt-x', `${(-normY * maxTilt).toFixed(2)}deg`);
                card.style.setProperty('--tilt-y', `${(normX * maxTilt).toFixed(2)}deg`);
            });
        }
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
        rafPending = false;
        interactiveRects.delete(card);
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
    }, { passive: true });
});

magneticEls.forEach((el) => {
    let rafPending = false;
    let pointerX = 0;
    let pointerY = 0;

    el.addEventListener('mouseenter', () => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        interactiveRects.set(el, el.getBoundingClientRect());
    }, { passive: true });

    el.addEventListener('mousemove', (e) => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        pointerX = e.clientX;
        pointerY = e.clientY;

        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(() => {
                rafPending = false;
                const rect = getCachedRect(el);
                if (!rect.width || !rect.height) return;

                const relX = pointerX - (rect.left + rect.width * 0.5);
                const relY = pointerY - (rect.top + rect.height * 0.5);
                el.style.setProperty('--mag-x', `${(relX * 0.16).toFixed(1)}px`);
                el.style.setProperty('--mag-y', `${(relY * 0.22).toFixed(1)}px`);
            });
        }
    }, { passive: true });

    el.addEventListener('mouseleave', () => {
        rafPending = false;
        interactiveRects.delete(el);
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
    }, { passive: true });
});

// =========================================================
// 7. SCROLL PROGRESS & NAVIGATION SCROLL SPY
// =========================================================
let isScrolling = false;
let lastActiveSectionId = null;
let lastTopBarScrolled = null;

function handleScroll() {
    isScrolling = false;
    const scrollY = window.scrollY;

    // Reset cached hover rects in O(1) so next mousemove measures fresh bounds
    interactiveRects = new WeakMap();

    if (updateHeroGlowOnScroll) {
        updateHeroGlowOnScroll(scrollY);
    }

    const isTopScrolled = scrollY > 24;
    if (topBar && isTopScrolled !== lastTopBarScrolled) {
        lastTopBarScrolled = isTopScrolled;
        topBar.classList.toggle('is-scrolled', isTopScrolled);
    }

    if (progressBar && layout.docHeight > 0) {
        const progress = Math.min(scrollY / layout.docHeight, 1);
        progressBar.style.transform = `scale3d(${progress.toFixed(4)}, 1, 1)`;
    }

    let currentSectionId = 'hero';
    const triggerPoint = scrollY + layout.winHeight * 0.42;

    for (let i = 0; i < layout.sectionOffsets.length; i++) {
        if (triggerPoint >= layout.sectionOffsets[i].top) {
            currentSectionId = layout.sectionOffsets[i].id;
        }
    }

    if (layout.sectionOffsets.length > 0 && scrollY >= layout.docHeight - 20) {
        currentSectionId = layout.sectionOffsets[layout.sectionOffsets.length - 1].id;
    }

    if (currentSectionId !== lastActiveSectionId) {
        lastActiveSectionId = currentSectionId;
        navItems.forEach((item) => {
            const isActive = item.dataset.section === currentSectionId;
            item.classList.toggle('active', isActive);
            if (isActive) {
                item.setAttribute('aria-current', 'true');
                positionNavPill(item);
            } else {
                item.removeAttribute('aria-current');
            }
        });
    }
}

function scheduleScrollUpdate() {
    if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(handleScroll);
    }
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', scheduleScrollUpdate, { passive: true });

// Initial sync
applyTheme(getCurrentTheme(), false);
applyLanguage(getCurrentLang());
handleScroll();


/* Atiamo motion layer. Uses the Web Animations API with translate/scale,
   so it never collides with the existing tilt and magnetic transforms. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const EASE = 'cubic-bezier(.16, 1, .3, 1)';
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const play = (el, from, delay = 0, duration = 900) =>
    el.animate([from, { opacity: 1, translate: '0 0', scale: '1', filter: 'blur(0px)' }],
      { duration, delay, easing: EASE, fill: 'backwards' });
  const rise = { opacity: 0, translate: '0 28px', filter: 'blur(6px)' };

  // Headings: reveal word by word (words stay whole, so Persian letters stay joined)
  function words(el, delay = 0) {
    const original = el.innerHTML;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const spans = [];
    nodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part.trim()) return frag.append(part);
        const span = document.createElement('span');
        span.className = 'ax-word';
        span.textContent = part;
        spans.push(span);
        frag.append(span);
      });
      node.replaceWith(frag);
    });
    const runs = spans.map((s, i) =>
      play(s, { opacity: 0, translate: '0 .55em', filter: 'blur(8px)' }, delay + i * 70, 1000));
    // Put the original markup back, unless a language switch already replaced it
    Promise.all(runs.map((a) => a.finished)).then(() => {
      if (spans[0] && el.contains(spans[0])) el.innerHTML = original;
    }).catch(() => {});
  }

  // Page load: header, hero and bottom navigation
  const h1 = document.querySelector('#hero h1');
  if (h1) words(h1, 150);
  $$('.hero-content > :not(h1)').forEach((el, i) => play(el, rise, 450 + i * 130));
  $$('.top-bar > *').forEach((el, i) => play(el, { opacity: 0, translate: '0 -16px' }, 100 + i * 90));
  $$('.bottom-nav .nav-item').forEach((el, i) => play(el, { opacity: 0, translate: '0 14px' }, 500 + i * 70, 700));

  // Scroll reveals
  const targets = $$('section:not(#hero) .section-header-box, .service-card, .work-card, section:not(#hero) article:not(.service-card):not(.work-card), .skills-list, .email-box');
  // Skip anything nested inside another target, so it does not animate twice
  const list = targets.filter((el) => !targets.some((other) => other !== el && other.contains(el)));

  const observer = new IntersectionObserver((entries) => {
    let order = 0;
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      const delay = order++ * 120;
      target.classList.remove('ax-wait');
      play(target, { ...rise, scale: '.97' }, delay, 1000);
      $$('h2', target).forEach((h) => words(h, delay + 150));
      $$('.deliverables-tags li, .skills-list li', target).forEach((li, i) =>
        play(li, { opacity: 0, translate: '0 12px', scale: '.9' }, delay + 250 + i * 60, 700));
      $$('.work-image', target).forEach((img) =>
        img.animate([{ clipPath: 'inset(0 0 100% 0 round 10px)' }, { clipPath: 'inset(0 0 0 0 round 10px)' }],
          { duration: 1200, delay: delay + 150, easing: EASE, fill: 'backwards' }));
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  list.forEach((el) => { el.classList.add('ax-wait'); observer.observe(el); });

  // Case study opens: content blocks arrive one after another
  $$('.case-toggle-btn').forEach((btn) => btn.addEventListener('click', () => {
    requestAnimationFrame(() => {
      if (btn.getAttribute('aria-expanded') !== 'true') return;
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) $$('.case-content > *', panel).forEach((el, i) =>
        play(el, { opacity: 0, translate: '0 16px' }, 100 + i * 90, 700));
    });
  }));

  // Language switch: soft cross-fade of the translated text
  new MutationObserver(() => {
    $$('[data-i18n], [data-i18n-html]').forEach((el) =>
      el.animate([{ opacity: 0, filter: 'blur(4px)' }, { opacity: 1, filter: 'blur(0px)' }],
        { duration: 500, easing: 'ease-out' }));
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
