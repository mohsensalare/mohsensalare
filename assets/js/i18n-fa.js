(function () {
  "use strict";

  var FA_TITLE = "محسن سالاری | مهندس ارشد نرم‌افزار، بک‌اند و هوش مصنوعی کاربردی";

  var MIRAS_HTML =
    '<article class="product" id="miras-card">' +
      '<a href="https://hchto.ir/" target="_blank" rel="noopener">' +
        '<div class="preview hchto"><img loading="lazy" src="assets/img/products/hchto.webp" alt="پورتال میراث فرهنگی، گردشگری و صنایع دستی هرمزگان"></div>' +
        '<h3>میراث فرهنگی و گردشگری هرمزگان <span aria-hidden="true">↖</span></h3>' +
        '<span class="domain">hchto.ir</span>' +
      '</a>' +
      '<p>پورتال رسمی اداره‌کل میراث فرهنگی، گردشگری و صنایع دستی استان هرمزگان برای انتشار اخبار، معرفی جاذبه‌های گردشگری، خدمات و اطلاعیه‌های عمومی.</p>' +
    '</article>';

  var UI_STRINGS = {
    en: {
      langBtnLabel: "فا",
      langBtnAria: "تغییر زبان به فارسی",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
      copied: "Copied!",
      aiReady: "READY FOR REVIEW",
      aiApplied: "EDIT APPLIED",
      aiBlocked: "NO SOURCE MATCH",
      aiPending: "Pending staff sign-off",
      aiSaved: "Q2 2027 saved · change logged",
      aiRestored: "Q4 2026 restored · pending review",
      aiUpdated: "Updated",
      aiAwaiting: "Awaiting staff",
      cmdPlaceholder: "Jump to section, run a demo, or copy email…",
      cmdEmpty: "No matching commands",
      commands: [
        { label: "Kotook API performance", hint: "Case study" },
        { label: "Review an unsupported price", hint: "AI example" },
        { label: "Jump to Experience", hint: "Section" },
        { label: "Jump to Products", hint: "Section" },
        { label: "Engineering & AI approach", hint: "Section" },
        { label: "Jump to Open source", hint: "Section" },
        { label: "Jump to AI Star 2024 Award", hint: "Section" },
        { label: "Read: Why your database is choking", hint: "11 min" },
        { label: "Read: Why Kafka is fast", hint: "8 min" },
        { label: "Copy email (mohsensalare@gmail.com)", hint: "Clipboard" },
        { label: "Open Résumé PDF", hint: "PDF ↗" },
        { label: "Open GitHub profile", hint: "External ↗" },
        { label: "Open LinkedIn profile", hint: "External ↗" },
        { label: "Toggle light / dark theme", hint: "Theme" }
      ]
    },
    fa: {
      langBtnLabel: "EN",
      langBtnAria: "Switch language to English",
      themeToDark: "تغییر به حالت تیره",
      themeToLight: "تغییر به حالت روشن",
      copied: "کپی شد!",
      aiReady: "آماده بررسی",
      aiApplied: "تغییر ثبت شد",
      aiBlocked: "منبع تایید نشد",
      aiPending: "در انتظار تایید کارشناس",
      aiSaved: "Q2 2027 ذخیره شد · در تاریخچه تغییرات ثبت شد",
      aiRestored: "Q4 2026 بازگردانده شد · در انتظار تایید",
      aiUpdated: "ثبت شد",
      aiAwaiting: "در انتظار تایید",
      cmdPlaceholder: "رفتن به بخش‌ها، اجرای دمو یا کپی ایمیل…",
      cmdEmpty: "موردی پیدا نشد",
      commands: [
        { label: "گزارش بهینه‌سازی کتوک", hint: "مطالعه موردی" },
        { label: "دموی کنترل خروجی هوش مصنوعی", hint: "دموی AI" },
        { label: "رفتن به سوابق کاری", hint: "بخش" },
        { label: "رفتن به محصولات", hint: "بخش" },
        { label: "اصول سیستم دیزاین و هوش مصنوعی", hint: "بخش" },
        { label: "رفتن به پروژه‌های اپن‌سورس", hint: "بخش" },
        { label: "رفتن به جایزه AI Star 2024", hint: "بخش" },
        { label: "یادداشت: چه چیزی دیتابیس را کند می‌کند؟", hint: "۱۱ دقیقه" },
        { label: "یادداشت: چرا Kafka سریع است؟", hint: "۸ دقیقه" },
        { label: "کپی ایمیل (mohsensalare@gmail.com)", hint: "کلیپ‌بورد" },
        { label: "مشاهده رزومه PDF (انگلیسی)", hint: "PDF ↖" },
        { label: "باز کردن پروفایل GitHub", hint: "لینک ↖" },
        { label: "باز کردن پروفایل LinkedIn", hint: "لینک ↖" },
        { label: "تغییر حالت روشن / تیره", hint: "تم" }
      ]
    }
  };

  // Ordered DOM map: [selector, mode ("text" | "html"), faValue]
  var FA_MAP = [
    // Profile sidebar
    [".profile h1", "text", "محسن سالاری"],
    [".profile .role", "html", "مهندس ارشد نرم‌افزار <span>بک‌اند و هوش مصنوعی کاربردی</span>"],
    [".profile .intro", "text", "بیش از ۶ سال تجربه در طراحی، توسعه و نگهداری سیستم‌های پروداکشن بک‌اند و هوش مصنوعی کاربردی برای پلتفرم‌های املاک، فروشگاه‌های چندشعبه‌ای و سامانه‌های شهری. تمرکز من روی طراحی سیستم (System Design)، بهینه‌سازی پایگاه داده، کنترل هم‌روندی و تضمین کیفیت خروجی سیستم‌های هوش مصنوعی است."],
    [".profile .actions a:nth-of-type(1)", "text", "ایمیل به من ↖"],
    [".profile .actions a:nth-of-type(2)", "text", "رزومه (EN) ↖"],
    [".profile nav a:nth-of-type(1)", "text", "مطالعه موردی"],
    [".profile nav a:nth-of-type(2)", "text", "سوابق کاری"],
    [".profile nav a:nth-of-type(3)", "text", "محصولات"],
    [".profile nav a:nth-of-type(4)", "text", "سیستم دیزاین و AI"],
    [".profile nav a:nth-of-type(5)", "text", "اپن‌سورس"],
    [".profile nav a:nth-of-type(6)", "text", "یادداشت‌ها"],
    [".profile .social a:nth-of-type(1)", "text", "گیت‌هاب ↖"],
    [".profile .social a:nth-of-type(2)", "text", "لینکدین ↖"],

    // Engineering focus (#help)
    ["#help", "text", "رویکرد مهندسی من"],
    [".services a:nth-of-type(1) h3", "text", "طراحی سیستم (System Design) و مقیاس‌پذیری"],
    [".services a:nth-of-type(1) p", "text", "معماری بک‌اند را طوری طراحی می‌کنم که با رشد ترافیک همچنان سریع و قابل پیش‌بینی بماند؛ از مدل‌سازی درست داده و بهینه‌سازی کوئری گرفته تا کش چندلایه، کنترل هم‌روندی و شناسایی زودهنگام گلوگاه‌ها."],
    [".services a:nth-of-type(1) > span", "text", "↙"],
    [".services a:nth-of-type(2) h3", "text", "کیفیت محصول، امنیت و پایداری در پروداکشن"],
    [".services a:nth-of-type(2) p", "text", "تست خودکار، لاگ‌نویسی ساختاریافته، مانیتورینگ و هشداردهی، امنیت سرویس‌ها و بکاپ‌گیری منظم جزئی از خود توسعه هستند تا کیفیت محصول پایدار بماند و کسب‌وکار با اطمینان جلو برود."],
    [".services a:nth-of-type(2) > span", "text", "↙"],
    [".services a:nth-of-type(3) h3", "text", "مهندسی حرفه‌ای LLM، ایجنت‌ها و سرورهای MCP"],
    [".services a:nth-of-type(3) p", "html", "استفاده حرفه‌ای از مدل‌های زبانی را با ورژنینگ پرامپت، پیاده‌سازی ابزارهای امن (MCP و <strong>ChatGPT Apps SDK</strong>)، مدیریت کانتکست، حافظه و دانش، جلوگیری از نشت داده و Prompt Injection، کنترل مصرف توکن و ارزیابی خودکار خروجی با تست کدی و <strong>LLM-as-Judge</strong> در <strong>MLflow</strong> پیاده می‌کنم."],
    [".services a:nth-of-type(3) > span", "text", "↙"],

    // Case study (#lab)
    ["#lab .chapter-tag", "text", "مطالعه موردی مهندسی"],
    ["#lab-heading", "text", "مطالعه موردی: کتوک"],
    ["#lab-tab-api", "text", "بهینه‌سازی عملکرد"],
    ["#lab-tab-ai", "text", "کنترل خروجی AI"],
    ["#lab-api > h3", "text", "چطور ۲.۶ برابر ترافیک را روی همان سرورهای AWS مدیریت کردیم؟"],
    ["#lab-api > p", "text", "به‌جای اضافه کردن سرور، رفتار سیستم را در Sentry تحلیل کردیم و گلوگاه‌های دیتابیس، اتصال به پایگاه داده و خواندن مستقیم فایل از S3 را از مسیر درخواست‌های پرتردد برداشتیم."],
    ["#lab-api .cmp-head span:nth-of-type(1)", "text", "آمار واقعی پروداکشن در Sentry · روی همان سرورهای AWS"],
    ["#lab-api .cmp-chip", "text", "بدون اضافه کردن سرور"],
    ["#lab-api .cmp-card:nth-of-type(1) .cmp-label", "text", "رشد ترافیک مدیریت‌شده"],
    ["#lab-api .cmp-card:nth-of-type(1) .cmp-sub", "text", "پایدار روی همان زیرساخت EC2 و RDS"],
    ["#lab-api .cmp-card:nth-of-type(2) .cmp-label", "text", "زمان پاسخ صفحه اصلی (p95)"],
    ["#lab-api .cmp-card:nth-of-type(2) .cmp-sub", "html", "از <span class=\"ltr\">690</span> به <span class=\"ltr\">35 ms</span> · کش Redis (نرخ کش از ۴۴٪ به ۹۰٪)"],
    ["#lab-api .cmp-card:nth-of-type(3) .cmp-label", "text", "زمان پاسخ کل بک‌اند (p95)"],
    ["#lab-api .cmp-card:nth-of-type(3) .cmp-sub", "html", "از <span class=\"ltr\">758</span> به <span class=\"ltr\">299 ms</span> · سرچ پروژه از <span class=\"ltr\">1,232</span> به <span class=\"ltr\">447 ms (-64%)</span>"],
    ["#lab-api .cmp-card:nth-of-type(4) .cmp-label", "text", "زمان پاسخ کل بک‌اند (p99)"],
    ["#lab-api .cmp-card:nth-of-type(4) .cmp-sub", "html", "از <span class=\"ltr\">3,865</span> به <span class=\"ltr\">1,295 ms</span> · زمان اتصال DB از <span class=\"ltr\">~19</span> به <span class=\"ltr\">0.5 ms</span>"],
    ["#lab-api .cmp-legend span:nth-of-type(1)", "html", "<i class=\"lg-before\"></i>قبل از بهینه‌سازی (آمار پایه Sentry)"],
    ["#lab-api .cmp-legend span:nth-of-type(2)", "html", "<i class=\"lg-after\"></i>پس از اصلاح کوئری‌ها، pooling، کش Redis و S3"],
    ["#lab-api .decisions details:nth-of-type(1) summary", "html", "۰۱ · اندازه‌گیری <span>زمان پاسخ کجا صرف می‌شد؟</span>"],
    ["#lab-api .decisions details:nth-of-type(1) p", "html", "آمار ۳۰ روزه Sentry را به‌عنوان خط پایه ثبت کردیم و مسیر اجرای درخواست‌های پرتردد را بررسی کردیم. سه گلوگاه اصلی مشخص شد: کوئری سنگین لیست پروژه‌ها با <code>SELECT DISTINCT</code> روی ۳۵ ستون (p95 برابر <span class=\"ltr\">1,232 ms</span>)، زمان ایجاد اتصال تازه به PostgreSQL در هر درخواست (حدود <span class=\"ltr\">19 ms</span>) و استعلام مستقیم حجم فایل از S3 هنگام نمایش صفحه پروژه (در بدترین حالت ۴۷ ثانیه)."],
    ["#lab-api .decisions details:nth-of-type(2) summary", "html", "۰۲ · بهینه‌سازی <span>چه تغییراتی اعمال شد؟</span>"],
    ["#lab-api .decisions details:nth-of-type(2) p", "html", "کوئری لیست را بازنویسی کردیم تا حذف تکراری‌ها فقط روی شناسه (<code>id</code>) انجام شود و شمارش‌ها با زیرکوئری (<code>Subquery</code>) محاسبه شوند (زمان کوئری اصلی از <span class=\"ltr\">101</span> به <span class=\"ltr\">28 ms</span> رسید و پس از بررسی پلن اجرا با <code>EXPLAIN</code> از افزودن ایندکس بی‌اثر <code>pg_trgm</code> صرف‌نظر کردیم). اتصال‌های دیتابیس با <code>psycopg3</code> pooling بهینه شد (از حدود <span class=\"ltr\">19</span> به <span class=\"ltr\">0.5 ms</span>)، حجم فایل‌ها در دیتابیس ذخیره شد (p95 صفحه جزئیات از <span class=\"ltr\">359</span> به <span class=\"ltr\">183 ms</span> و بدترین حالت به <span class=\"ltr\">0.7</span> ثانیه رسید)، کش Redis با کلید نسخه‌دار برای صفحه اصلی اضافه شد (از <span class=\"ltr\">690</span> به <span class=\"ltr\">35 ms</span>) و کش ۴ ساعته مرورگر برای حدود ۲۳٬۳۰۰ تصویر روی S3 تنظیم شد."],
    ["#lab-api .decisions details:nth-of-type(3) summary", "html", "۰۳ · ارزیابی نتیجه <span>نتیجه در پروداکشن چطور بود؟</span>"],
    ["#lab-api .decisions details:nth-of-type(3) p", "html", "در مقایسه بازه‌های هم‌ارز پس از انتشار زیر بار بالاتر روی همان سرورها، p95 کل بک‌اند از <span class=\"ltr\">758</span> به <span class=\"ltr\">299 ms</span>، p99 از <span class=\"ltr\">3,865</span> به <span class=\"ltr\">1,295 ms</span> و نرخ پاسخ‌های خطادار ثبت‌شده در Sentry (شامل 4xx/429) از <span class=\"ltr\">3.7%</span> به <span class=\"ltr\">1.8%</span> کاهش یافت. در پایان هم تست خودکار SQL اضافه شد تا این گلوگاه دوباره وارد کد نشود."],

    // Lab AI tab
    ["#lab-ai > h3", "text", "چطور خروجی ایجنت‌ها قبل از ثبت روی سایت کنترل می‌شود؟"],
    ["#lab-ai > p:nth-of-type(1)", "html", "در سامانه اعتبارسنجی اطلاعات پروژه‌های کتوک، کارشناسان <strong>بیش از ۲٬۴۰۰ مورد از ۳٬۶۰۰+ پیشنهاد ایجنت‌ها (نرخ پذیرش حدود ۶۶٪)</strong> را با پشتوانه بیش از ۳۷٬۰۰۰ نقل‌قول مستند تایید و اعمال کردند. هر پیشنهاد منبع دقیقش را نمایش می‌دهد و با قفل رکورد و قابلیت بازگشت یک‌کلیکه ثبت می‌شود."],
    ["#lab-ai > p:nth-of-type(2)", "text", "در دموی زیر می‌توانید تایید یک تاریخ مستند یا مسدود شدن یک قیمت بدون سند را آزمایش کنید (داده‌ها نمونه هستند)."],
    ["#lab-ai .lab-micro", "text", "سناریو"],
    ['#lab-ai [data-ai-case="grounded"]', "text", "تاریخ مستند"],
    ['#lab-ai [data-ai-case="hallucinated"]', "text", "قیمت بدون سند"],
    ["#aiCaseGrounded .ps:nth-of-type(1)", "html", "<span>۰۱ منبع</span><b>سند رسمی</b>"],
    ["#aiCaseGrounded .ps:nth-of-type(2)", "html", "<span>۰۲ پیشنهاد</span><b>تاریخ جدید</b>"],
    ["#aiCaseGrounded .ps:nth-of-type(3)", "html", "<span>۰۳ راستی‌آزمایی</span><b>نقل‌قول تایید شد</b>"],
    ["#aiCaseGrounded .ps:nth-of-type(4) span", "text", "۰۴ صفحه پروژه"],
    ["#aiCaseGrounded .diff-head code", "text", "تاریخ تحویل"],
    ["#aiCaseGrounded .diff-quote", "text", "سند نمونه · «برنامه جدید تحویل پروژه: Q2 2027.»"],
    ["#approveBtn", "text", "تایید تغییر"],
    ["#revertBtn", "text", "برگرداندن تغییر"],
    ["#aiCaseHallucinated .ps:nth-of-type(1)", "html", "<span>۰۱ منبع</span><b>لیست قیمت</b>"],
    ["#aiCaseHallucinated .ps:nth-of-type(2)", "html", "<span>۰۲ پیشنهاد</span><b>قیمت پایین‌تر</b>"],
    ["#aiCaseHallucinated .ps:nth-of-type(3)", "html", "<span>۰۳ راستی‌آزمایی</span><b>در منبع پیدا نشد</b>"],
    ["#aiCaseHallucinated .ps:nth-of-type(4)", "html", "<span>۰۴ صفحه پروژه</span><b>بدون تغییر</b>"],
    ["#aiCaseHallucinated .diff-head code", "text", "قیمت پایه"],
    ["#aiCaseHallucinated .diff-bad", "text", "AED 1,190,000 (بدون سند)"],
    ["#aiCaseHallucinated .diff-quote", "text", "لیست قیمت نمونه · «قیمت شروع: AED 1,450,000.» ایجنت مبلغ AED 1,190,000 را پیشنهاد داد، اما چنین عددی در منبع وجود ندارد."],
    ["#aiCaseHallucinated .approval-state", "text", "متوقف شد. قیمت اصلی روی صفحه پروژه دست‌نخورده می‌ماند."],

    // Work experience (#work)
    ["#work .chapter-tag", "text", "بیش از ۶ سال تجربه · املاک، فروشگاه‌های چندشعبه‌ای و سامانه‌های شهری"],
    ["#work-heading", "text", "سوابق کاری"],
    ["#work .quiet-link", "text", "مشاهده رزومه (EN) ↖"],

    // Kotook entry
    ["#about .exp-entry:nth-of-type(1) h3", "text", "مهندس ارشد بک‌اند و هوش مصنوعی کاربردی"],
    ["#about .exp-entry:nth-of-type(1) header p", "html", '<a href="https://kotook.ae" target="_blank" rel="noopener">کتوک (Kotook) ↖</a> · دبی · ریموت'],
    ["#about .exp-entry:nth-of-type(1) header > span", "text", "آوریل ۲۰۲۴ – اکنون"],
    ["#platform", "html", "بک‌اند بازار املاک کتوک را با تیم طراحی و پیاده‌سازی کردم. صفحات ملک را برای موتورهای جست‌وجو بهینه کردم و از طریق MCP امکان مقایسهٔ قیمت‌های روز را در ChatGPT فراهم کردم."],
    ["#ai", "html", "برای مدیریت پیام‌های واتساپ و اینستاگرام یک CRM با <strong>۵۴ ابزار MCP</strong> ساختم. با بررسی رد اجرای درخواست‌ها در MLflow و آزمون‌های خصمانه، امکان دور زدن محدودیت‌های دسترسی توسط دستیار هوش مصنوعی را سنجیدم."],
    ["#about .exp-entry:nth-of-type(1) > ul li:nth-of-type(3)", "html", "فرایندی برای اعتبارسنجی و تحلیل <strong>بیش از ۲٫۸ میلیون رکورد</strong> فروش و اجاره از ادارهٔ اراضی دبی طراحی کردم تا <strong>بیش از ۸۵٬۴۰۰ آمار بازار</strong> در کتوک منتشر شود."],
    ["#about .exp-entry:nth-of-type(1) > ul li:nth-of-type(4)", "html", "به‌روزرسانی زیرساخت AWS، فرایند CI/CD و پشتیبان‌گیری از پایگاه داده را مدیریت کردم. با استفاده از داده‌های Sentry، کوئری‌های PostgreSQL و کش Redis را بهینه کردم و زمان پاسخ را در صدک ۹۵ <strong>۶۱٪</strong> و در صدک ۹۹ <strong>۶۶٪</strong> کاهش دادم."],
    ["#about .exp-entry:nth-of-type(1) > ul li:nth-of-type(5)", "html", "با Claude Code، Codex و Google Antigravity کدنویسی و تست را سریع‌تر پیش بردم و روش‌های مؤثر را با هم‌تیمی‌هایم به اشتراک گذاشتم."],
    ["#about .exp-entry:nth-of-type(1) details summary", "text", "مانیتورینگ، بازنویسی DayToDay و اپلیکیشن‌های موبایل"],
    ["#about .exp-entry:nth-of-type(1) details li:nth-of-type(1)", "text", "تعریف شاخص‌های کیفیت سرویس (SLI/SLO)، هشدارهای Prometheus/Grafana/Loki، ثبت آمار پایه Sentry و تبدیل خطاهای پروداکشن به تست‌های دائمی در CI."],
    ["#about .exp-entry:nth-of-type(1) details li:nth-of-type(2)", "text", "بازنویسی کامل DayToDay Properties با Next.js (ارتقایافته به نسخه 16.5 با روتر Go)، Prisma 7 و ISR با امتیاز Lighthouse دسکتاپ ۹۸ و ۱۰۰ در دسترس‌پذیری و SEO."],
    ["#about .exp-entry:nth-of-type(1) details li:nth-of-type(3)", "text", "توسعه مستقل اپلیکیشن‌های iOS و Android کتوک روی Kotlin Multiplatform با رابط بومی SwiftUI و Android و دستیار هوشمند داخل صفحه."],

    // Zooma entry
    ["#about .exp-entry:nth-of-type(2) h3", "text", "مهندس ارشد بک‌اند"],
    ["#about .exp-entry:nth-of-type(2) header p", "html", '<a href="https://zoomaoutlet.com" target="_blank" rel="noopener">زوما اوت‌لت (Zooma Outlet) ↖</a> · ریموت · همکاری مجدد در سال ۲۰۲۶'],
    ["#about .exp-entry:nth-of-type(2) header > span", "text", "آوریل ۲۰۲۲ – مارس ۲۰۲۴"],
    ["#about .exp-entry:nth-of-type(2) > ul li:nth-of-type(1)", "html", "با تیم زوما فروشگاه را با Django و Next.js بازسازی کردیم و داده‌ها را بدون توقف فروش از وردپرس منتقل کردیم. آزمایش‌هایی که با تیم تجاری در مرحلهٔ پرداخت انجام دادیم، سبدهای خرید رهاشده را <strong>۱۳٪</strong> کاهش داد."],
    ["#about .exp-entry:nth-of-type(2) > ul li:nth-of-type(2)", "html", "سبد خرید، تسویه‌حساب، مرجوعی، تخفیف‌ها و باشگاه مشتریان را پیاده‌سازی کردم. مدیران از یک داشبورد فروش و موجودی <strong>۴ شعبه و ۴ انبار</strong> را می‌بینند."],
    ["#payments", "html", "تأیید پرداخت و تقسیم تخفیف بین اقلام سفارش را برای «خرید با دیجی‌کالا» پیاده‌سازی کردم. این سرویس یکی از <strong>۶ سرویس خارجی</strong> پرداخت، ارسال، حسابداری و پیامک بود که به فروشگاه متصل کردم."],
    ["#about .exp-entry:nth-of-type(2) > ul li:nth-of-type(4)", "html", "عملکرد APIها را با شبیه‌سازی <strong>۱٬۰۰۰ کاربر</strong> در Locust سنجیدم. <strong>بیش از ۱٬۵۰۰ تست خودکار</strong> خطاهای پرداخت، سطح دسترسی و تداخل درخواست‌های هم‌زمان را پوشش می‌دهند."],
    ["#about .exp-entry:nth-of-type(2) > ul li:nth-of-type(5)", "html", "سرورهای داخلی را مدیریت کردم و پشتیبان‌گیری خودکار خارج از محل را <strong>هر چهار ساعت</strong> راه انداختم. برای پایش شاخص‌های Prometheus و لاگ‌های Loki از Grafana و برای پیگیری خطاها از Sentry استفاده کردم."],
    ["#about .exp-entry:nth-of-type(2) details summary", "text", "یکپارچه‌سازی POS، مغایرت‌گیری و یادآور خرید"],
    ["#about .exp-entry:nth-of-type(2) details li:nth-of-type(1)", "text", "اتصال فروش حضوری (POS) چهار شعبه به فروشگاه آنلاین روی یک موجودی واحد در PostgreSQL."],
    ["#about .exp-entry:nth-of-type(2) details li:nth-of-type(2)", "text", "پیاده‌سازی سرویس مغایرت‌گیری خودکار پرداخت برای تعیین تکلیف سفارش‌های معلق هنگام خطای موقت درگاه."],
    ["#about .exp-entry:nth-of-type(2) details li:nth-of-type(3)", "html", "طراحی زیرسیستم یادآور خرید و اطلاع‌رسانی موجود شدن کالا با <code>django-dbtasks</code> شامل بازه زمانی ارسال، محدودیت تکرار و فیلتر مخاطب."],

    // Faza Zaman entry
    ["#about .exp-entry:nth-of-type(3) h3", "text", "مهندس بک‌اند"],
    ["#about .exp-entry:nth-of-type(3) header p", "text", "فضازمان هرمزگان"],
    ["#about .exp-entry:nth-of-type(3) header > span", "text", "ژوئن ۲۰۲۰ – مارس ۲۰۲۲"],
    ["#about .exp-entry:nth-of-type(3) > ul li:nth-of-type(1)", "html", "سرویس‌های شارژ کیف پول و انتقال وجه را با FastAPI ساختم و برای محاسبه و پرداخت عوارض شهرداری، APIهای جداگانه‌ای پیاده‌سازی کردم."],
    ["#about .exp-entry:nth-of-type(3) > ul li:nth-of-type(2)", "html", "پیشنهاد دادم ردیابی GPS و پرداخت کرایه با کارت بانکی و کارت شهروندی در یک دستگاه جمع شوند. با تیم سخت‌افزار این پایانهٔ اندرویدی را برای اتوبوس‌ها ساختیم."],
    ["#about .exp-entry:nth-of-type(3) > ul li:nth-of-type(3)", "html", "برای پایش تجهیزات ساختمان از MQTT استفاده کردم و بک‌اند رهگیری دارایی‌ها با RFID را برای RedTail طراحی کردم. این سامانه در نمایشگاه <strong>GITEX Global</strong> دبی به نمایش درآمد."],
    ["#about .exp-entry:nth-of-type(3) details summary", "text", "پردازش رویدادها و پایداری سرویس‌ها"],
    ["#about .exp-entry:nth-of-type(3) details li:nth-of-type(1)", "text", "راه‌اندازی ورکرهای RabbitMQ با تایید دستی پیام (manual-ack) در سامانه پسماند برای حفظ کامل درخواست‌های شهروندان هنگام ری‌استارت سرویس."],
    ["#about .exp-entry:nth-of-type(3) details li:nth-of-type(2)", "text", "پیاده‌سازی لاگ متمرکز، پایش در دسترس بودن سرویس‌ها و دستورالعمل‌های بازیابی برای خدمات شهری."],

    // Stack compact labels
    [".stack-compact > div:nth-of-type(1) span", "text", "بک‌اند"],
    [".stack-compact > div:nth-of-type(2) span", "text", "هوش مصنوعی"],
    [".stack-compact > div:nth-of-type(3) span", "text", "کلود و عملیات"],
    [".stack-compact > div:nth-of-type(4) span", "text", "فرانت‌اند"],

    // Products (#projects)
    ["#gallery-title", "text", "محصولات و پلتفرم‌ها"],
    ["#projects .gallery > article:nth-of-type(1) h3", "html", 'کتوک (Kotook) <span aria-hidden="true">↖</span>'],
    ["#projects .gallery > article:nth-of-type(1) > p", "text", "پلتفرم املاک امارات و داده هوش مصنوعی روی AWS؛ ترکیب آمار زنده اداره اراضی دبی، سرور تعاملی ChatGPT Apps SDK MCP و ایجنت‌های تحقیق و اعتبارسنجی."],
    ["#projects .gallery > article:nth-of-type(1) .product-stats div:nth-of-type(1) dt", "text", "رکورد معاملات و اجاره اداره اراضی دبی"],
    ["#projects .gallery > article:nth-of-type(1) .product-stats div:nth-of-type(2) dt", "text", "پروژه اماراتی ارزیابی‌شده در Greenness Index v3"],
    ["#projects .gallery > article:nth-of-type(1) .product-stats div:nth-of-type(3) dt", "text", "اصلاح اطلاعات پروژه‌ها با تایید کارشناس از پیشنهاد AI"],

    ["#projects .gallery > article:nth-of-type(2) h3", "html", 'زوما اوت‌لت (Zooma Outlet) <span aria-hidden="true">↖</span>'],
    ["#projects .gallery > article:nth-of-type(2) > p", "text", "پلتفرم فروشگاه‌های چندشعبه‌ای که فروش آنلاین و POS حضوری چهار شعبه و چهار انبار را روی Django REST، PostgreSQL و Next.js یکپارچه می‌کند."],
    ["#projects .gallery > article:nth-of-type(2) .product-stats div:nth-of-type(1) dt", "text", "رکورد سفارش پرداخت‌شده در یک روز اوج"],
    ["#projects .gallery > article:nth-of-type(2) .product-stats div:nth-of-type(2) dt", "text", "درخواست ثبت‌شده روی CDN در حدود ۹ ماه"],
    ["#projects .gallery > article:nth-of-type(2) .product-stats div:nth-of-type(3) dt", "text", "کاربر یکتا در بازه یک‌ساله"],

    ["#projects .private h3", "text", "سی‌آرام کتوک (Kotook CRM)"],
    ["#projects .private .domain", "text", "پلتفرم داخلی"],
    ["#projects .private p", "text", "سی‌آرام فروش داخلی ساخته‌شده از صفر تا صد با Django/DRF، Celery، Redis و Next.js 16 (PWA). مجهز به سرور MCP با ۵۴ ابزار مبتنی بر سطح دسترسی، صف تایید ۱۰ دقیقه‌ای روی تغییرات و پاسخ‌گوی هوشمند اینستاگرام و واتساپ با حافظه مخاطب."],

    [".secondary-label", "text", "سایر محصولات منتشرشده"],
    ["#daytoday h3", "html", 'دی‌تودی پراپرتیز (DayToDay) <span aria-hidden="true">↖</span>'],
    ["#daytoday p", "text", "بازنویسی سایت شرکت هلدینگ از وردپرس به Next.js 16.5، Prisma 7 و PostgreSQL با نقشه املاک دبی، کش ISR و امتیاز Lighthouse دسکتاپ ۹۸ (۱۰۰ در دسترس‌پذیری و SEO)."],
    [".gallery-secondary > article:nth-of-type(2) h3", "html", 'آزمایشگاه افعال بی‌قاعده <span aria-hidden="true">↖</span>'],
    [".gallery-secondary > article:nth-of-type(2) p", "text", "محصول آموزش ۲۴۴ فعل بی‌قاعده انگلیسی برای فارسی‌زبانان با تلفظ صوتی، فلش‌کارت و آزمون آفلاین در وب (PWA)، iOS و Android."],
    [".gallery-secondary > article:nth-of-type(3) h3", "html", 'جینجر (Ginger) <span aria-hidden="true">↖</span>'],
    [".gallery-secondary > article:nth-of-type(3) p", "text", "پلتفرم اشتراکی برنامه‌ریزی وعده‌های غذایی در دوحه با امکان انتخاب غذا از رستوران‌های مختلف برای هر روز هفته زیر یک اشتراک."],

    // System design & Applied AI (#ai-systems)
    ["#ai-systems .chapter-tag", "text", "سیستم دیزاین و هوش مصنوعی"],
    ["#engineering-heading", "text", "اصول مهندسی در پروداکشن"],
    ["#ai-systems .perspective p", "text", "ساخت یک نمونه اولیه امروز سریع‌تر از همیشه است، اما کیفیت پایدار محصول در پروداکشن همچنان نتیجه سیستم دیزاین درست، دید شفاف نسبت به رفتار سرویس و انضباط مهندسی است. در پروژه‌های بک‌اند و هوش مصنوعی، تست، مانیتورینگ، امنیت و ارزیابی را از روز اول در دل معماری می‌گذارم."],
    ["#ai-systems .practice-heading", "text", "چطور سیستم‌های بک‌اند و هوش مصنوعی را طراحی می‌کنم"],
    ["#fundamentals summary", "html", "اصول پروداکشن و کیفیت محصول <span>تست، لاگ‌نویسی، مانیتورینگ، امنیت و بکاپ‌گیری</span>"],
    ["#fundamentals p", "text", "عملیات و کیفیت کنار خود فیچر پیاده می‌شوند: بیش از ۱٬۵۰۰ تست شبیه‌سازی درگاه پرداخت، ۲۰۴ تست واحد برای هوش مصنوعی CRM، لاگ‌نویسی ساختاریافته، مانیتورینگ و هشداردهی با Prometheus/Grafana/Loki/Sentry، تریسینگ OpenTelemetry، قوانین WAF و محدودیت نرخ درخواست، تایید امضای HMAC-SHA256 وب‌هوک‌ها و بکاپ‌گیری منظم از دیتابیس."],
    ["#runtime summary", "html", "سیستم دیزاین و کنترل هم‌روندی <span>مدل داده، قفل دیتابیس، pooling و کش چندلایه</span>"],
    ["#runtime p", "html", "طراحی معماری برای رفتار قابل پیش‌بینی زیر بار اوج: قفل سطری PostgreSQL (<code>select_for_update</code>) برای موجودی چندانباره، پایپ‌لاین‌های دریافت داده امن در برابر تکرار (idempotent) با کنترل کیفیت، connection pooling با <code>psycopg3</code> و کش چندلایه در Redis و CDN."],
    ["#tools summary", "html", "سرورهای MCP و ChatGPT Apps SDK <span>ابزارهای با سطح دسترسی، ویجت تعاملی و صف تایید</span>"],
    ["#tools p:nth-of-type(1)", "html", "دو سرور MCP بدون وضعیت (stateless) در کتوک پیاده‌سازی کردم. سرور عمومی با <strong>ChatGPT Apps SDK</strong> (<code>@modelcontextprotocol/ext-apps</code>) ویجت‌های تعاملی نقشه Mapbox، مقایسه پروژه و نمودار DLD را زیر سیاست امنیتی CSP ارائه می‌دهد و قیمت‌ها را سمت سرور دوباره می‌خواند تا عدد نادرست نمایش داده نشود."],
    ["#tools p:nth-of-type(2)", "html", "در سی‌آرام کتوک نیز یک <strong>سرور MCP با ۵۴ ابزار مبتنی بر RBAC</strong> مستقیم به ویوهای DRF وصل است؛ با توکن‌های هش‌شده، ایزوله‌سازی workspace، لاگ ممیزی و صف تایید انسانی ۱۰ دقیقه‌ای با بازگشت تراکنش (rollback) روی هر تغییر."],
    ["#llm-evaluation summary", "html", "ورژنینگ پرامپت و ارزیابی خروجی <span>تست کدی، LLM-as-Judge، امتیازدهی و Rollback</span>"],
    ["#llm-evaluation p:nth-of-type(1)", "html", "پرامپت‌ها و وزن معیارها مانند کد نسخه‌بندی می‌شوند؛ پیش از انتشار روی پروژه‌های نمونه آزمایش می‌شوند، با یک کلیک به نسخه قبل برمی‌گردند و با تغییر وزن‌ها بدون مصرف توکن جدید دوباره امتیازدهی می‌شوند. تست‌های کدی صحت ساختار خروجی، استناد دقیق به منبع، قیمت واقعی و تغییرات ثبت‌شده در دیتابیس (از جمله <strong>۵۴ سناریوی چالشی CRM</strong>) را در کنار <strong>LLM-as-Judge</strong> کالیبره‌شده در MLflow می‌سنجند."],
    ["#llm-evaluation p:nth-of-type(2)", "text", "در هر اجرا نسخه پرامپت، ابزارهای فراخوانی‌شده، زمان پاسخ و هزینه توکن ثبت می‌شود تا هر افت کیفیتی پیش از انتشار شناسایی شود."],
    ["#evidence summary", "html", "کانتکست، حافظه و امنیت LLM <span>جلوگیری از نشت داده، Prompt Injection و استناد به منبع</span>"],
    ["#evidence p:nth-of-type(1)", "text", "مدیریت دقیق کانتکست و بازیابی هدفمند دانش، حافظه بلندمدت اختصاصی برای هر مخاطب در پاسخ‌گوهای اینستاگرام و واتساپ، و ایزوله‌سازی داده‌ها و ورودی‌های بیرونی برای جلوگیری از نشت اطلاعات و Prompt Injection را ترکیب می‌کنم."],
    ["#evidence p:nth-of-type(2)", "text", "در هر دو سیستم اعتبارسنجی کاتالوگ و Greenness Index v3، هیچ تغییر یا امتیازی بدون نقل‌قول تاییدشده و قابل ردیابی به صفحه یا سند منبع پذیرفته نمی‌شود."],
    ["#evidence .demo-link", "text", "آزمایش دموی کنترل خروجی هوش مصنوعی ↑"],
    ["#cost summary", "html", "مدیریت مصرف توکن و پایداری چندمدله <span>زنجیره Fallback، کش ورودی و سبک‌سازی داده</span>"],
    ["#cost p:nth-of-type(1)", "text", "معماری چندایجنتی روی PydanticAI زنجیره جایگزینی میان OpenAI و Gemini را مدیریت می‌کند، خروجی خوانش تصویری PDFها را با SHA-256 کش می‌کند، صفحات وب تکراری را پیش از ارسال به مدل حذف می‌کند و کلیدهای خالی JSON را در خروجی MCP پاک می‌کند تا مصرف توکن بهینه بماند."],
    ["#cost p:nth-of-type(2)", "text", "درخواست‌های زنده کاربران همیشه اولویت بالاتری نسبت به صف‌های پس‌زمینه دارند تا پاسخ‌گویی به کاربر همیشه سریع بماند."],

    // Open source (#opensource)
    ["#projects-heading", "text", "پروژه‌های اپن‌سورس"],
    ["#opensource .gallery > article:nth-of-type(1) h3", "html", 'VectorLens <span aria-hidden="true">↖</span>'],
    ["#opensource .gallery > article:nth-of-type(1) p", "html", "بک‌اند توزیع‌شده FastAPI برای جستجوی معنایی متن و تصویر روی PostgreSQL و <code>pgvector</code>. سرویس‌های مدل SigLIP 2 و LLMDet به‌صورت مستقل پشت Kafka و Celery اجرا می‌شوند و پیشرفت کار از طریق SSE استریم می‌شود؛ با پشتیبانی از S3، JWT و RBAC."],
    ["#opensource .gallery > article:nth-of-type(2) h3", "html", 'DjangoProMetric <span aria-hidden="true">↖</span>'],
    ["#opensource .gallery > article:nth-of-type(2) p", "text", "داشبورد مانیتورینگ self-hosted که اندپوینت‌های Django و DRF را خودکار شناسایی می‌کند و ترافیک، زمان پاسخ، خطاها و متریک‌های PostgreSQL هر مسیر را از طریق Cloudflare، Sentry و دیتابیس یک‌جا نمایش می‌دهد."],

    // Recognition (#recognition)
    ["#recognition .chapter-tag", "text", "افتخارها"],
    ["#recognition-heading", "text", "مسابقه کشوری AI Star 2024 · رتبه دوم کل"],
    ["#recognition .award-chip", "text", "بالاترین دقت مدل در مسابقه"],
    [".award-meta > div:nth-of-type(1) span", "text", "مسئله"],
    [".award-meta > div:nth-of-type(1) p", "text", "تشخیص و دسته‌بندی پیش‌بینانه خطا در تجهیزات خنک‌کننده صنعتی."],
    [".award-meta > div:nth-of-type(2) span", "text", "پایپ‌لاین"],
    [".award-meta > div:nth-of-type(2) p", "text", "مهندسی ویژگی، آموزش و بهینه‌سازی مدل روی داده‌های سنسورهای لرزش، صوت و دما."],
    [".award-meta > div:nth-of-type(3) span", "text", "نتیجه"],
    [".award-meta > div:nth-of-type(3) p", "text", "کسب بالاترین امتیاز دقت مدل در میان تیم‌های دانشگاهی و صنعتی؛ رتبه دوم کل (تیم دونفره)."],

    // Writing (#writing)
    ["#writing .chapter-tag", "text", "یادداشت‌های فنی"],
    ["#writing-heading", "text", "یادداشت‌های سیستم دیزاین"],
    ["#writing .quiet-link", "text", "همه یادداشت‌ها ←"],
    [".essay-list .essay-row:nth-of-type(1) h3", "text", "چه چیزی واقعاً دیتابیس را کند می‌کند؟"],
    [".essay-list .essay-row:nth-of-type(1) p", "text", "هزینه ACID، مقایسه B-Tree و LSM-Tree، فرایند compaction، Bloom filterها و مصالحه‌های پشت هر معماری."],
    [".essay-list .essay-row:nth-of-type(1) .essay-meta", "text", "متن انگلیسی · ۱۱ دقیقه ↖"],
    [".essay-list .essay-row:nth-of-type(2) h3", "text", "چرا Kafka به دلایل کاملاً معمولی این‌قدر سریع است؟"],
    [".essay-list .essay-row:nth-of-type(2) p", "text", "نوشتن ترتیبی روی دیسک، Page Cache سیستم‌عامل و انتقال Zero-Copy بخش اصلی سرعت Kafka را توضیح می‌دهند."],
    [".essay-list .essay-row:nth-of-type(2) .essay-meta", "text", "متن انگلیسی · ۸ دقیقه ↖"],

    // Contact & footer
    ["#contact .chapter-tag", "text", "ارتباط"],
    ["#contact-heading", "text", "در تماس باشیم"],
    ["#contact .prose", "text", "به‌دنبال همکاری در نقش مهندس ارشد بک‌اند یا هوش مصنوعی کاربردی برای طراحی سیستم‌های مقیاس‌پذیر و ایجنت‌های پروداکشن هستم. آماده همکاری ریموت بین‌المللی و مهاجرت کاری به اروپا."],
    ["#copyEmailBtn", "text", "کپی ایمیل"],
    ["#contact .contact-row a:nth-of-type(2)", "text", "لینکدین ↖"],
    ["#contact .contact-row a:nth-of-type(3)", "text", "رزومه PDF (EN) ↖"],
    [".colophon > span", "text", "© ۲۰۲۶ محسن سالاری · کارشناسی مهندسی نرم‌افزار، دانشگاه فسا (رتبه چهارم)"],
    ["#cmdOpenBtn", "text", "دسترسی سریع"],
    [".colophon > a", "text", "بازگشت به بالا ↑"]
  ];

  // Snapshot original English content once so switching FA <-> EN is 100% lossless
  var enTitle = document.title;
  var enSnapshot = [];
  var enCaptured = false;

  function captureEnglish() {
    if (enCaptured) return;
    enCaptured = true;
    FA_MAP.forEach(function (entry) {
      var el = document.querySelector(entry[0]);
      if (!el) return;
      enSnapshot.push([el, entry[1], entry[1] === "html" ? el.innerHTML : el.textContent, entry[2]]);
    });
  }

  function translateBeforeAfter(isFa) {
    var rows = document.querySelectorAll("#lab-api .cmp-row em");
    rows.forEach(function (em, idx) {
      var isBefore = idx % 2 === 0;
      em.textContent = isFa ? (isBefore ? "قبل" : "بعد") : (isBefore ? "Before" : "After");
    });
  }

  function syncMirasCard(isFa) {
    var grid = document.querySelector(".gallery-secondary");
    if (!grid) return;
    var existing = document.getElementById("miras-card");
    if (isFa) {
      if (!existing) {
        grid.insertAdjacentHTML("beforeend", MIRAS_HTML);
      }
      grid.classList.add("has-four");
    } else {
      if (existing) existing.remove();
      grid.classList.remove("has-four");
    }
  }

  function applyLanguage(lang) {
    captureEnglish();
    var isFa = lang === "fa";
    var d = document.documentElement;
    d.lang = isFa ? "fa" : "en";
    d.dir = isFa ? "rtl" : "ltr";
    document.title = isFa ? FA_TITLE : enTitle;

    enSnapshot.forEach(function (item) {
      var el = item[0], mode = item[1], enVal = item[2], faVal = item[3];
      var val = isFa ? faVal : enVal;
      if (mode === "html") el.innerHTML = val;
      else el.textContent = val;
    });

    translateBeforeAfter(isFa);
    syncMirasCard(isFa);

    var dayLink = document.querySelector("#daytoday > a");
    if (dayLink) {
      var preview = dayLink.querySelector(".preview img");
      dayLink.href = isFa ? "https://daytodayproperties.com/" : "https://daytodayproperties.com/en/";
      preview.src = "assets/img/products/daytoday-" + (isFa ? "fa" : "en") + ".webp";
      preview.alt = isFa ? "صفحهٔ اصلی فارسی دی‌تودی پراپرتیز" : "DayToDay Properties homepage in English";
    }

    var strings = UI_STRINGS[isFa ? "fa" : "en"];
    var langBtn = document.getElementById("langBtn");
    if (langBtn) {
      langBtn.textContent = strings.langBtnLabel;
      langBtn.setAttribute("aria-label", strings.langBtnAria);
    }
    var cmdInput = document.getElementById("cmdInput");
    if (cmdInput) cmdInput.placeholder = strings.cmdPlaceholder;
  }

  window.__msI18n = {
    strings: UI_STRINGS,
    apply: applyLanguage
  };
})();
