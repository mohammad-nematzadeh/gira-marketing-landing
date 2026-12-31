/* ==========================================================================
   Gira New Marketing (بازاریابی نوین گیرا) — Vanilla JS Interactive Architecture
   Zero external dependencies. Full RTL keyboard a11y, Persian digit normalization,
   URL state deep-linking, bidirectional inquiry basket, and 3-phase diagnostic.
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Utilities: Persian/Arabic Digit Normalization & Formatting ---------- */
  const persianDigitFmt = new Intl.NumberFormat('fa-IR');

  function toEnglishDigits(str) {
    return String(str)
      .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
      .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
  }

  function formatFaNumber(num) {
    return persianDigitFmt.format(num);
  }

  /* ---------- Data: Dual-Lens (B2B / B2C) Hero Growth Funnel ---------- */
  const funnelLensData = {
    b2b: {
      label: 'مدل B2B',
      subs: {
        persona: 'آنالیز رقبا · نقشه تصمیم‌گیرندگان سازمانی',
        acquire: 'سئو تخصصی · محتوای مرجع · تبلیغات سایت',
        convert: 'لندینگ‌پیج استعلام · عارضه‌یابی قیف فروش',
        retain: 'ایمیل و پیامک هدفمند · پرورش سرنخ (Lead Nurturing)'
      },
      stages: {
        persona: {
          tag: 'لایه ۰۱ · مدل B2B',
          kpi: 'شاخص سنجش: دقت هدف‌گیری سرنخ',
          title: 'شناخت دقیق تصمیم‌گیرندگان پیش از خرج بودجه رسانه',
          desc: 'در کسب‌وکارهای B2B، قبل از طراحی سایت یا کمپین، ساختار پیشنهاد رقبا، دغدغه‌های مدیران خرید و معیارهای انتخاب تأمین‌کننده مستند می‌شود.'
        },
        acquire: {
          tag: 'لایه ۰۲ · مدل B2B',
          kpi: 'شاخص سنجش: سهم ترافیک جستجوی تجاری',
          title: 'جذب مدیران و خریداران دقیقاً در لحظه جستجوی راه‌حل',
          desc: 'با سئو تکنیکال، تولید محتوای تخصصی سایت و حضور اعتبارساز در اینستاگرام، برند شما به انتخاب اول استعلام‌های سازمانی تبدیل می‌شود.'
        },
        convert: {
          tag: 'لایه ۰۳ · مدل B2B',
          kpi: 'شاخص سنجش: نرخ تبدیل بازدید به جلسه فروش',
          title: 'تبدیل ترافیک تخصصی به درخواست جلسه و پیش‌فاکتور',
          desc: 'طراحی لندینگ‌پیج‌های تصمیم‌ساز و عارضه‌یابی فرآیند پیگیری فروش برای جلوگیری از سوخت‌شدن سرنخ‌های ارزشمند سازمانی.'
        },
        retain: {
          tag: 'لایه ۰۴ · مدل B2B',
          kpi: 'شاخص سنجش: تکرار قرارداد و ارزش طول عمر مشتری',
          title: 'پرورش مستمر سرنخ‌ها در چرخه‌های تصمیم‌گیری طولانی',
          desc: 'طراحی جریان‌های ایمیل و پیامک حرفه‌ای برای حفظ ارتباط با مشتریان بالقوه و تمدید قراردادهای دوره‌ای.'
        }
      }
    },
    b2c: {
      label: 'مدل B2C',
      subs: {
        persona: 'شناخت انگیزه‌های خرید · تحلیل پیشنهاد رقبا',
        acquire: 'ریلز و محتوای اینستاگرام · کمپین فروش · سئو فروشگاهی',
        convert: 'تجربه خرید سریع موبایل · بهینه‌سازی سبد خرید (CRO)',
        retain: 'بازاریابی پیامکی و ایمیلی · فعال‌سازی خرید مجدد'
      },
      stages: {
        persona: {
          tag: 'لایه ۰۱ · مدل B2C',
          kpi: 'شاخص سنجش: تناسب پیشنهاد با نیاز مخاطب',
          title: 'کشف محرک‌های تصمیم خرید سریع در مخاطب نهایی',
          desc: 'تحلیل رفتار مصرف‌کننده، حساسیت‌های قیمتی و نقاط ضعف رقبا برای طراحی هویت بصری و پیام فروشی که در چند ثانیه اول اعتماد بسازد.'
        },
        acquire: {
          tag: 'لایه ۰۲ · مدل B2C',
          kpi: 'شاخص سنجش: هزینه جذب مخاطب هدفمند',
          title: 'ورود موج هدفمند مخاطب از اینستاگرام و جستجوی گوگل',
          desc: 'ترکیب تولید محتوای تخصصی پیج، کمپین‌های فروش اینستاگرام و سئو فروشگاهی برای جذب مستمر خریداران آماده.'
        },
        convert: {
          tag: 'لایه ۰۳ · مدل B2C',
          kpi: 'شاخص سنجش: نرخ تکمیل سبد خرید موبایل',
          title: 'حذف اصطکاک خرید از دایرکت و لندینگ‌پیج تا پرداخت',
          desc: 'بهینه‌سازی نرخ تبدیل (CRO)، اصلاح مسیر خرید موبایلی و عارضه‌یابی پاسخ‌گویی فروش برای بیشینه‌سازی سفارش‌ها.'
        },
        retain: {
          tag: 'لایه ۰۴ · مدل B2C',
          kpi: 'شاخص سنجش: سهم مشتریان تکرارکننده خرید',
          title: 'تبدیل خریدار بار اول به مشتری دائمی برند',
          desc: 'یادآوری هوشمند سبد خرید، پیامک‌های مناسبتی هدفمند و پیشنهادهای بازگشت برای سودآوری بدون هزینه جذب مجدد.'
        }
      }
    }
  };

  /* ---------- Data: 12 Services Catalog for Native <dialog> ---------- */
  const servicesData = {
    'web-design': {
      category: 'دپارتمان ۰۱ · وب، سئو و تجربه کاربری',
      title: 'طراحی و پیاده‌سازی وب‌سایت',
      checkboxValue: 'طراحی و پیاده‌سازی وب‌سایت',
      desc: 'طراحی و توسعه وب‌سایت‌های فروشگاهی، شرکتی، خدماتی، آموزشی و برند شخصی با تمرکز بر سرعت بارگذاری، تجربه موبایل و هدایت کاربر به اقدام.',
      deliverables: [
        'معماری اطلاعات و طراحی تجربه کاربری (Mobile-First RTL)',
        'پیاده‌سازی فنی استاندارد با رعایت کامل اصول سئو تکنیکال',
        'اتصال به فرم‌های سرنخ‌گیری، درگاه‌ها و ابزارهای سنجش رفتار کاربر'
      ],
      b2b: 'ساخت پایگاه رسمی و اعتمادساز برای معرفی توانمندی‌ها، کاتالوگ فنی و دریافت استعلام سازمانی.',
      b2c: 'ایجاد فروشگاه آنلاین سریع و روان که مسیر انتخاب تا پرداخت را روی موبایل به حداقل می‌رساند.',
      synergy: 'سئو و بهینه‌سازی موتورهای جستجو + طراحی هویت بصری برند'
    },
    'seo': {
      category: 'دپارتمان ۰۱ · وب، سئو و تجربه کاربری',
      title: 'سئو و بهینه‌سازی موتورهای جستجو',
      checkboxValue: 'سئو و بهینه‌سازی موتورهای جستجو',
      desc: 'اجرای یکپارچه سئو تکنیکال، معماری کلمات کلیدی و بهینه‌سازی محتوایی برای جذب کاربرانی که دقیقاً با نیت خرید یا استعلام در گوگل جستجو می‌کنند.',
      deliverables: [
        'ممیزی کامل سلامت فنی سایت، سرعت، ایندکس و داده‌های ساختاریافته (Schema)',
        'استخراج نقشه کلمات کلیدی پول‌ساز و خوشه‌بندی صفحات فرود',
        'بهینه‌سازی مستمر صفحات و گزارش‌دهی شفاف جایگاه و ورودی ارگانیک'
      ],
      b2b: 'حضور در رتبه برتر جستجوهای تخصصی صنعتی و خدماتی که بالاترین ارزش قرارداد را دارند.',
      b2c: 'جذب پایدار خریداران روزانه بدون وابستگی مطلق به بودجه تبلیغات کلیکی یا بنری.',
      synergy: 'تولید محتوا و تبلیغات سایت + بهینه‌سازی نرخ تبدیل (CRO)'
    },
    'web-content-ads': {
      category: 'دپارتمان ۰۱ · وب، سئو و تجربه کاربری',
      title: 'تولید محتوا و تبلیغات سایت',
      checkboxValue: 'تولید محتوا و تبلیغات سایت',
      desc: 'تأمین محتوای تخصصی و متقاعدکننده برای صفحات سایت در کنار اجرای کمپین‌های تبلیغاتی هدفمند برای تزریق سریع ترافیک باکیفیت.',
      deliverables: [
        'نگارش تخصصی صفحات خدمت، محصول و راهنماهای خرید تصمیم‌ساز',
        'طراحی و مدیریت کمپین‌های تبلیغاتی ورودی به صفحات فرود سایت',
        'تحلیل کیفیت ترافیک ورودی و بهینه‌سازی پیام تبلیغاتی'
      ],
      b2b: 'جذب ترافیک هدفمند روی مقالات حل مسئله و لندینگ‌پیج‌های معرفی سرویس سازمانی.',
      b2c: 'افزایش سریع بازدید و فروش در کمپین‌های معرفی محصول یا جشنواره‌های فروش.',
      synergy: 'تدوین استراتژی محتوایی + بهینه‌سازی نرخ تبدیل (CRO)'
    },
    'ig-content': {
      category: 'دپارتمان ۰۲ · اینستاگرام و کمپین‌های فروش',
      title: 'تولید محتوای تخصصی پیج اینستاگرام',
      checkboxValue: 'تولید محتوای تخصصی پیج اینستاگرام',
      desc: 'طراحی و تولید محتوای هدفمند برای ریلز، پست و استوری بر اساس پرسونای مخاطب؛ با تمرکز بر اعتمادسازی و هدایت دنبال‌کننده به اقدام.',
      deliverables: [
        'تدوین تقویم محتوایی و سناریونویسی قلاب‌دار متناسب با پرسونا',
        'طراحی گرافیکی و یکپارچه‌سازی ویترین بصری پیج و هایلایت‌ها',
        'تولید محتوای آموزشی، اثبات اجتماعی و معرفی پیشنهاد فروش'
      ],
      b2b: 'نمایش تخصص فنی، تجربه پروژه‌ها و ایجاد اعتبار برند نزد مدیران و همکاران صنفی.',
      b2c: 'جذب ارگانیک مخاطب از اکسپلور و تبدیل بازدیدکننده به پیام دایرکت یا خرید از سایت.',
      synergy: 'بازاریابی اینستاگرام + طراحی هویت بصری برند'
    },
    'ig-campaigns': {
      category: 'دپارتمان ۰۲ · اینستاگرام و کمپین‌های فروش',
      title: 'کمپین‌های فروش و تبلیغاتی اینستاگرام',
      checkboxValue: 'کمپین‌های فروش و تبلیغاتی اینستاگرام',
      desc: 'طراحی، برنامه‌ریزی رسانه و اجرای کامل کمپین‌های فروش و تبلیغاتی در اینستاگرام با رویکرد سنجش دقیق بازگشت هزینه تبلیغات.',
      deliverables: [
        'طراحی پیشنهاد فروش (Offer) و سناریوی چندمرحله‌ای کمپین',
        'انتخاب پیج‌ها و اینفلوئنسرهای هم‌خوان با پرسونای مخاطب هدف',
        'پایش لحظه‌ای ورودی‌ها و گزارش تحلیلی عملکرد کمپین'
      ],
      b2b: 'کمپین‌های جذب سرنخ (Lead Generation) برای رویدادها، وبینارها یا خدمات تخصصی.',
      b2c: 'جهش فروش در بازه‌های زمانی مشخص و جذب مشتریان جدید در مقیاس بالا.',
      synergy: 'آنالیز رقبا و شناسایی مخاطب هدف + عارضه‌یابی فروش'
    },
    'ig-marketing': {
      category: 'دپارتمان ۰۲ · اینستاگرام و کمپین‌های فروش',
      title: 'بازاریابی اینستاگرام',
      checkboxValue: 'بازاریابی اینستاگرام',
      desc: 'مدیریت استراتژیک کانال اینستاگرام به‌عنوان یک واحد فروش فعال؛ از بهینه‌سازی پروفایل و قیف استوری تا اتصال دایرکت به فرآیند خرید.',
      deliverables: [
        'ممیزی کامل پیج فعلی و تدوین نقشه رشد تعامل و فروش',
        'طراحی قیف تبدیل در هایلایت‌ها، استوری‌ها و پاسخ‌گویی دایرکت',
        'تحلیل ماهانه داده‌های پیج و اصلاح مسیر محتوا و تبلیغات'
      ],
      b2b: 'ساخت کانال ارتباطی زنده برای تقویت جایگاه برند و دریافت پیام‌های همکاری.',
      b2c: 'ایجاد جریان مستمر سفارش روزانه از دل تعامل‌های پیج اینستاگرام.',
      synergy: 'تولید محتوای تخصصی پیج اینستاگرام + کمپین‌های فروش اینستاگرام'
    },
    'cro-landing': {
      category: 'دپارتمان ۰۳ · استراتژی، CRO و افزایش فروش',
      title: 'بهینه‌سازی نرخ تبدیل (CRO) و لندینگ‌پیج',
      checkboxValue: 'بهینه‌سازی نرخ تبدیل (CRO) و لندینگ‌پیج',
      desc: 'افزایش نسبت تبدیل بازدیدکنندگان فعلی به مشتری، بدون نیاز به افزایش بودجه تبلیغات؛ از طریق طراحی لندینگ‌پیج‌های علمی و رفع موانع تجربه کاربری.',
      deliverables: [
        'تحلیل نقاط ریزش کاربر در صفحات کلیدی، فرم‌ها و فرآیند خرید',
        'طراحی و کپی‌رایتینگ لندینگ‌پیج اختصاصی کمپین با معماری متقاعدسازی',
        'تعریف فرضیه‌های بهبود و پایش نرخ تبدیل پیش و پس از اصلاحات'
      ],
      b2b: 'افزایش چشمگیر نرخ ثبت فرم استعلام و درخواست جلسه مشاوره از ترافیک موجود.',
      b2c: 'کاهش رهاشدن سبد خرید و تبدیل سریع‌تر ترافیک کمپین‌های تبلیغاتی به سفارش.',
      synergy: 'افزایش فروش و عارضه‌یابی فروش + تبلیغات سایت و اینستاگرام'
    },
    'sales-audit': {
      category: 'دپارتمان ۰۳ · استراتژی، CRO و افزایش فروش',
      title: 'افزایش فروش و عارضه‌یابی فروش',
      checkboxValue: 'افزایش فروش و عارضه‌یابی فروش',
      desc: 'کالبدشکافی کامل مسیر فروش کسب‌وکار شما برای پاسخ به یک سؤال کلیدی: چرا بخشی از مخاطبان علاقه‌مند به مشتری نهایی تبدیل نمی‌شوند؟',
      deliverables: [
        'ارزیابی تمام نقاط تماس مشتری (وب‌سایت، دایرکت، تماس، پیش‌فاکتور و پیگیری)',
        'شناسایی گلوگاه‌های ریزش و اولویت‌بندی اقدامات زودبازده',
        'تدوین چارچوب اجرایی برای هم‌راستاسازی تیم بازاریابی و فروش'
      ],
      b2b: 'ساختارمند کردن فرآیند صلاحیت‌سنجی سرنخ‌ها و بهبود نرخ بسته شدن قراردادها.',
      b2c: 'افزایش میانگین ارزش سبد خرید و بهبود سرعت تبدیل پیام‌های ورودی به خرید.',
      synergy: 'بهینه‌سازی نرخ تبدیل (CRO) + بازاریابی ایمیلی و پیامکی'
    },
    'persona-competitors': {
      category: 'دپارتمان ۰۳ · استراتژی، CRO و افزایش فروش',
      title: 'آنالیز رقبا و شناسایی مخاطب هدف',
      checkboxValue: 'آنالیز رقبا و شناسایی مخاطب هدف',
      desc: 'پایه‌ریزی تمام تصمیم‌های بازاریابی بر اساس داده واقعی بازار؛ شناخت دقیق شکاف‌های رقبا و ترسیم پروفایل تصمیم‌گیری مخاطب هدف (Buyer Persona).',
      deliverables: [
        'ماتریس مقایسه رقبا در کانال‌های وب، سئو، محتوا و پیشنهاد ارزش',
        'سند Buyer Persona شامل دغدغه‌ها، معیارهای اعتماد و موانع خرید',
        'تعیین زاویه تمایز و پیام محوری برند در بازار'
      ],
      b2b: 'شناسایی دقیق دغدغه‌های مدیر فنی، مدیر خرید و مدیرعامل در فرآیند انتخاب شما.',
      b2c: 'بخش‌بندی دقیق مشتریان برای جلوگیری از تولید محتوا و تبلیغ برای مخاطب اشتباه.',
      synergy: 'تدوین استراتژی محتوایی + طراحی هویت بصری برند'
    },
    'content-strategy': {
      category: 'دپارتمان ۰۴ · محتوا، برند و اتوماسیون',
      title: 'تدوین استراتژی محتوایی',
      checkboxValue: 'تدوین استراتژی محتوایی',
      desc: 'تبدیل تولید محتوای پراکنده به یک سیستم هدفمند؛ مشخص می‌کنیم برای چه کسی، با چه لحنی، در کدام کانال و با چه هدف تجاری محتوا تولید شود.',
      deliverables: [
        'تعریف ستون‌های موضوعی محتوا متناسب با مراحل سفر مشتری',
        'تدوین راهنمای لحن و پیام‌های کلیدی برند',
        'نقشه توزیع و بازآفرینی محتوا میان وب‌سایت، سئو، اینستاگرام و ایمیل'
      ],
      b2b: 'تثبیت جایگاه رهبری فکری و مرجعیت تخصصی برند در صنعت هدف.',
      b2c: 'ایجاد پیوستگی پیام برند از اولین برخورد در شبکه اجتماعی تا پس از خرید.',
      synergy: 'آنالیز رقبا و شناسایی مخاطب هدف + تولید محتوای سایت و اینستاگرام'
    },
    'email-sms': {
      category: 'دپارتمان ۰۴ · محتوا، برند و اتوماسیون',
      title: 'بازاریابی ایمیلی و پیامکی',
      checkboxValue: 'بازاریابی ایمیلی و پیامکی',
      desc: 'ساخت کانال ارتباط مستقیم و کم‌هزینه با سرنخ‌ها و مشتریان فعلی؛ برای پرورش سرنخ، یادآوری خرید و افزایش تکرار سفارش بدون مزاحمت تبلیغاتی.',
      deliverables: [
        'بخش‌بندی لیست مخاطبان بر اساس رفتار و سابقه تعامل یا خرید',
        'طراحی سناریوهای خودکار خوش‌آمدگویی، پیگیری و بازگشت مشتری',
        'نگارش متن‌های کوتاه، محترمانه و اقدام‌محور به همراه پایش نرخ کلیک'
      ],
      b2b: 'حفظ ارتباط حرفه‌ای با سرنخ‌های سازمانی تا زمان آمادگی برای عقد قرارداد.',
      b2c: 'بازیابی سبدهای خرید رهاشده و افزایش دفعات خرید مشتریان قبلی.',
      synergy: 'بهینه‌سازی نرخ تبدیل (CRO) + افزایش فروش و عارضه‌یابی فروش'
    },
    'brand-identity': {
      category: 'دپارتمان ۰۴ · محتوا، برند و اتوماسیون',
      title: 'طراحی هویت بصری برند',
      checkboxValue: 'طراحی هویت بصری برند',
      desc: 'خلق زبان بصری منسجم، حرفه‌ای و ماندگار که شخصیت واقعی کسب‌وکار شما را در وب‌سایت، شبکه‌های اجتماعی و اقلام ارتباطی بازتاب دهد.',
      deliverables: [
        'تعریف پالت رنگی دقیق، سیستم تایپوگرافی و قواعد چیدمان بصری',
        'طراحی نشانه‌ها، قالب‌های شبکه اجتماعی و اجزای گرافیکی برند',
        'ارائه راهنمای کاربردی هویت بصری برای حفظ یکپارچگی در تمام اجراها'
      ],
      b2b: 'ارتقای پرستیژ سازمانی و هم‌ترازی تصویر برند با کیفیت واقعی خدمات شما.',
      b2c: 'تمایز فوری در فید شلوغ شبکه‌های اجتماعی و افزایش اعتماد در اولین نگاه.',
      synergy: 'طراحی و پیاده‌سازی وب‌سایت + تولید محتوای تخصصی اینستاگرام'
    }
  };

  /* ---------- Toast Helper ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* ---------- 1. Mobile Navigation Drawer & Scroll-Spy ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'باز کردن منوی ناوبری');
      mobileMenu.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      menuToggle.setAttribute('aria-label', expanded ? 'باز کردن منوی ناوبری' : 'بستن منوی ناوبری');
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Lightweight IntersectionObserver scroll-spy for desktop nav
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const navMap = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    const sec = document.getElementById(id);
    if (sec) navMap.set(sec, link);
  });

  if ('IntersectionObserver' in window && navMap.size > 0) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('is-current'));
            navMap.get(entry.target)?.classList.add('is-current');
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );
    navMap.forEach((_, sec) => spy.observe(sec));
  }

  /* ---------- 2. Hero Interactive Growth Funnel (Stage + B2B/B2C Lens) ---------- */
  let currentLens = 'b2b';
  let currentStage = 'persona';

  const lensBtns = document.querySelectorAll('.lens-btn');
  const funnelStages = document.querySelectorAll('.funnel-stage');
  const svgTiers = document.querySelectorAll('.svg-tier');
  const funnelDetailTag = document.getElementById('funnel-detail-tag');
  const funnelDetailKpi = document.getElementById('funnel-detail-kpi');
  const funnelDetailTitle = document.getElementById('funnel-detail-title');
  const funnelDetailDesc = document.getElementById('funnel-detail-desc');

  funnelStages.forEach((el,i)=>el.addEventListener('keydown',e=>{
    const next={ArrowDown:(i+1)%4,ArrowUp:(i+3)%4,Home:0,End:3}[e.key];
    if(next===undefined)return;
    e.preventDefault();
    funnelStages[next].click();
    funnelStages[next].focus();
  }));
  function updateFunnelView() {
    const lensObj = funnelLensData[currentLens];
    if (!lensObj) return;

    Object.entries(lensObj.subs).forEach(([stageKey, subText]) => {
      const subEl = document.querySelector(`[data-stage-sub="${stageKey}"]`);
      if (subEl) subEl.textContent = subText;
    });

    funnelStages.forEach((btn) => {
      const active = btn.dataset.stage === currentStage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active)); btn.tabIndex = active ? 0 : -1;
    });

    svgTiers.forEach((poly) => {
      poly.classList.toggle('is-active', poly.dataset.svgStage === currentStage);
    });

    const info = lensObj.stages[currentStage];
    if (info) {
      if (funnelDetailTag) funnelDetailTag.textContent = info.tag;
      if (funnelDetailKpi) funnelDetailKpi.textContent = info.kpi;
      if (funnelDetailTitle) funnelDetailTitle.textContent = info.title;
      if (funnelDetailDesc) funnelDetailDesc.textContent = info.desc;
    }
  }

  lensBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLens = btn.dataset.lens;
      lensBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateFunnelView();
    });
  });

  funnelStages.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentStage = btn.dataset.stage;
      updateFunnelView();
    });
  });

  svgTiers.forEach((poly) => {
    poly.addEventListener('click', () => {
      currentStage = poly.dataset.svgStage;
      updateFunnelView();
    });
  });

  /* ---------- 3. Accessible Services Tabs + View-All Toggle + URL Sync ---------- */
  const servicesSection = document.getElementById('services');
  const tablistEl = document.getElementById('services-tablist');
  const tabButtons = Array.from(document.querySelectorAll('.tabs-bar [role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('.services-section [role="tabpanel"]'));
  const toggleAllBtn = document.getElementById('toggle-all-services');
  const panelGroupHeadings = document.querySelectorAll('.panel-group-heading');
  let showingAllServices = false;

  function setShowAllMode(showAll) {
    showingAllServices = showAll;
    if (!servicesSection || !toggleAllBtn) return;

    servicesSection.classList.toggle('is-showing-all', showAll);
    toggleAllBtn.setAttribute('aria-pressed', String(showAll));
    toggleAllBtn.textContent = showAll ? 'نمایش دسته‌ها' : 'همهٔ خدمات';

    if (tablistEl) tablistEl.hidden = showAll;
    panelGroupHeadings.forEach((h) => (h.hidden = !showAll));

    if (showAll) {
      tabPanels.forEach((p) => (p.hidden = false));
    } else {
      const selectedTab = tabButtons.find((t) => t.getAttribute('aria-selected') === 'true') || tabButtons[0];
      if (selectedTab) activateTab(selectedTab, false, false);
    }
  }

  function activateTab(targetTab, focusTab = false, syncUrl = true) {
    if (showingAllServices) setShowAllMode(false);

    tabButtons.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    const panelId = targetTab.getAttribute('aria-controls');
    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== panelId;
    });

    if (focusTab) targetTab.focus();

    if (location.protocol !== "file:" && syncUrl && window.history?.replaceState) {
      const slug = targetTab.id.replace('tab-', '');
      const url = new URL(window.location.href);
      url.searchParams.set('dept', slug);
      window.history.replaceState(null, '', url.href);
    }
  }

  tabButtons.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab, false, true));

    tab.addEventListener('keydown', (e) => {
      let newIndex = null;
      if (e.key === 'ArrowLeft') newIndex = (index + 1) % tabButtons.length;
      if (e.key === 'ArrowRight') newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      if (e.key === 'Home') newIndex = 0;
      if (e.key === 'End') newIndex = tabButtons.length - 1;

      if (newIndex !== null) {
        e.preventDefault();
        activateTab(tabButtons[newIndex], true, true);
      }
    });
  });

  toggleAllBtn?.addEventListener('click', () => {
    setShowAllMode(!showingAllServices);
  });

  // Restore initial department tab if `?dept=...` is present in URL
  const initialDept = new URLSearchParams(window.location.search).get('dept');
  if (initialDept) {
    const matchingTab = document.getElementById(`tab-${initialDept}`);
    if (matchingTab) activateTab(matchingTab, false, false);
  }

  document.querySelectorAll('[data-open-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetTab = document.getElementById(link.dataset.openTab);
      if (targetTab) activateTab(targetTab, false, true);
    });
  });

  /* ---------- 4. Bidirectional Inquiry Basket (Cards <-> Form Checkboxes <-> Header Pill) ---------- */
  const form = document.getElementById('consultation-form');
  const serviceCheckboxes = Array.from(document.querySelectorAll('#consultation-form input[name="services"]'));
  const quickSelectBtns = Array.from(document.querySelectorAll('[data-toggle-service]'));
  const selectedCountEl = document.getElementById('selected-services-count');
  const clearServicesBtn = document.getElementById('clear-services-btn');
  const headerBasketPill = document.getElementById('header-basket-pill');
  const headerBasketCount = document.getElementById('header-basket-count');

  function syncBasketUI() {
    const checkedValues = new Set(serviceCheckboxes.filter((cb) => cb.checked).map((cb) => cb.value));
    const count = checkedValues.size;
    const faCount = formatFaNumber(count);

    if (selectedCountEl) selectedCountEl.textContent = faCount;
    if (clearServicesBtn) clearServicesBtn.hidden = count === 0;
    if (headerBasketPill && headerBasketCount) {
      headerBasketCount.textContent = faCount;
      headerBasketPill.hidden = count === 0;
    }

    quickSelectBtns.forEach((btn) => {
      const val = btn.dataset.toggleService;
      const isSelected = checkedValues.has(val);
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.textContent = isSelected ? '✓ انتخاب شد' : '+ انتخاب';
      btn.closest('.service-item')?.classList.toggle('is-in-basket', isSelected);
    });
  }

  quickSelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.toggleService;
      const targetCb = serviceCheckboxes.find((cb) => cb.value === val);
      if (!targetCb) return;
      targetCb.checked = !targetCb.checked;
      syncBasketUI();
      showToast(
        targetCb.checked
          ? `«${val}» به لیست مشاوره اضافه شد.`
          : `«${val}» از لیست مشاوره حذف شد.`
      );
    });
  });

  serviceCheckboxes.forEach((cb) => {
    cb.addEventListener('change', syncBasketUI);
  });

  clearServicesBtn?.addEventListener('click', () => {
    serviceCheckboxes.forEach((cb) => (cb.checked = false));
    syncBasketUI();
  });

  /* ---------- Helper: Switch Inquiry Mode (Consultation vs. Careers) ---------- */
  const modeTabs = Array.from(document.querySelectorAll('[data-inquiry-mode]'));
  const inquiryModeInput = document.getElementById('inquiry-mode');
  const businessTypeLabel = document.getElementById('business-type-label');
  const businessTypeSelect = document.getElementById('business-type');
  const brandNameLabel = document.getElementById('brand-name-label');
  const brandNameInput = document.getElementById('brand-name');
  const notesLabel = document.getElementById('notes-label');
  const notesInput = document.getElementById('notes');
  const formSubmitBtn = document.getElementById('form-submit-btn');

  function setInquiryMode(mode) {
    document.querySelector('#more').open=mode==='careers';
    document.querySelector('#form-success').hidden=true;
    document.querySelector('#consultation-form').hidden=false;
    if (!inquiryModeInput) return;
    inquiryModeInput.value = mode;

    modeTabs.forEach((tab) => {
      const active = tab.dataset.inquiryMode === mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });

    if (mode === 'careers') {
      if (businessTypeLabel) businessTypeLabel.innerHTML = 'نحوه همکاری مدنظر <span class="req" aria-hidden="true">*</span>';
      if (businessTypeSelect) {
        businessTypeSelect.innerHTML =
          '<option value="">انتخاب کنید…</option>' +
          '<option value="fulltime">حضوری در دفتر زنجان (تمام‌وقت)</option>' +
          '<option value="hybrid">منعطف / پروژه‌ای تخصصی</option>' +
          '<option value="internship">کارآموزی هدفمند و رشد</option>';
      }
      if (brandNameLabel) brandNameLabel.textContent = 'لینک نمونه‌کار یا لینکدین (اختیاری)';
      if (brandNameInput) brandNameInput.placeholder = 'مثال: linkedin.com/in/…';
      if (notesLabel) notesLabel.textContent = 'تخصص اصلی و خلاصه تجربه کاری شما';
      if (notesInput) notesInput.placeholder = 'مثال: ۳ سال تجربه سئو تکنیکال و محتوایی یا طراحی رابط کاربری…';
      if (formSubmitBtn) formSubmitBtn.textContent = 'آماده‌سازی درخواست همکاری';
    } else {
      if (businessTypeLabel) businessTypeLabel.innerHTML = 'مدل کسب‌وکار <span class="req" aria-hidden="true">*</span>';
      if (businessTypeSelect) {
        const prev = businessTypeSelect.value;
        businessTypeSelect.innerHTML =
          '<option value="">انتخاب کنید…</option>' +
          '<option value="b2b">سازمانی / B2B</option>' +
          '<option value="b2c">مصرفی / B2C</option>' +
          '<option value="both">ترکیبی (B2B و B2C)</option>';
        if (['b2b', 'b2c', 'both'].includes(prev)) businessTypeSelect.value = prev;
      }
      if (brandNameLabel) brandNameLabel.textContent = 'نام برند یا وب‌سایت (اختیاری)';
      if (brandNameInput) brandNameInput.placeholder = 'مثال: گروه صنعتی آذر…';
      if (notesLabel) notesLabel.textContent = 'شرح کوتاه چالش فعلی یا هدف پروژه';
      if (notesInput) notesInput.placeholder = 'مثال: قصد بازطراحی سایت فروشگاهی، شروع سئو و بهبود نرخ تبدیل ترافیک اینستاگرام را داریم…';
      if (formSubmitBtn) formSubmitBtn.textContent = 'آماده‌سازی درخواست';
    }
  }

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => setInquiryMode(tab.dataset.inquiryMode));
  });

  document.getElementById('careers-trigger')?.addEventListener('click', () => {
    setInquiryMode('careers');
  });

  function selectServicesAndScroll(serviceValues, businessTypeValue, noteText, replaceExisting = false) {
    setInquiryMode('consultation');
    if(noteText) document.querySelector('#more').open=true;
    if (replaceExisting) {
      serviceCheckboxes.forEach((cb) => (cb.checked = false));
    }

    serviceValues.forEach((val) => {
      serviceCheckboxes.forEach((cb) => {
        if (cb.value === val) cb.checked = true;
      });
    });

    syncBasketUI();

    if (businessTypeValue && businessTypeSelect) {
      businessTypeSelect.value = businessTypeValue;
    }

    if (noteText && notesInput) {
      notesInput.value = noteText;
    }

    const formSuccess = document.getElementById('form-success');
    if (formSuccess && form && !formSuccess.hidden) {
      formSuccess.hidden = true;
      form.hidden = false;
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.getElementById('full-name')?.focus({ preventScroll: true });
      }, 450);
    }
  }

  /* ---------- 5. Native <dialog> for Service Details ---------- */
  const dialog = document.getElementById('service-dialog');
  const dialogCategory = document.getElementById('dialog-category');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogDesc = document.getElementById('dialog-desc');
  const dialogDeliverables = document.getElementById('dialog-deliverables');
  const dialogB2b = document.getElementById('dialog-b2b');
  const dialogB2c = document.getElementById('dialog-b2c');
  const dialogSynergy = document.getElementById('dialog-synergy-text');
  const dialogCta = document.getElementById('dialog-cta');
  const dialogClose = document.getElementById('dialog-close');
  const dialogDismiss = document.getElementById('dialog-dismiss');

  let activeServiceCheckbox = null;
  let lastDialogTrigger = null;

  document.querySelectorAll('[data-service-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = servicesData[btn.dataset.serviceId];
      if (!item || !dialog) return;

      lastDialogTrigger = btn;
      activeServiceCheckbox = item.checkboxValue;
      dialogCategory.textContent = item.category;
      dialogTitle.textContent = item.title;
      dialogDesc.textContent = item.desc;
      dialogB2b.textContent = item.b2b;
      dialogB2c.textContent = item.b2c;
      if (dialogSynergy) dialogSynergy.textContent = item.synergy;

      dialogDeliverables.innerHTML = '';
      item.deliverables.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        dialogDeliverables.appendChild(li);
      });

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    });
  });

  function closeDialog(restoreFocus = true) {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (restoreFocus && lastDialogTrigger) {
      lastDialogTrigger.focus();
    }
  }

  dialogClose?.addEventListener('click', () => closeDialog(true));
  dialogDismiss?.addEventListener('click', () => closeDialog(true));
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog(true);
  });

  dialogCta?.addEventListener('click', () => {
    closeDialog(false);
    if (activeServiceCheckbox) {
      selectServicesAndScroll([activeServiceCheckbox], '', '', false);
      showToast(`«${activeServiceCheckbox}» در فرم مشاوره انتخاب شد.`);
    }
  });

  /* ---------- 6. Mini Growth Diagnostic v2 (3-Phase Roadmap Engine) ---------- */
  const diagSteps = Array.from(document.querySelectorAll('.diag-step'));
  const diagResult = document.getElementById('diag-result');
  const diagResultBadge = document.getElementById('diag-result-badge');
  const diagResultTitle = document.getElementById('diag-result-title');
  const diagResultSummary = document.getElementById('diag-result-summary');
  const diagResultList = document.getElementById('diag-result-list');
  const diagProgressFill = document.getElementById('diag-progress-fill');
  const diagProgressLabel = document.getElementById('diag-progress-label');
  const diagProgressPct = document.getElementById('diag-progress-pct');
  const diagPrev = document.getElementById('diag-prev');
  const diagNav = document.getElementById('diag-nav');
  const diagApplyBtn = document.getElementById('diag-apply-to-form');
  const diagCopyPlanBtn = document.getElementById('diag-copy-plan');
  const diagResetBtn = document.getElementById('diag-reset');

  const diagState = { step: 1, model: '', challenge: '', channel: '' };
  let lastRecommendation = { title: '', badge: '', summary: '', phases: [], services: [] };

  function buildRecommendation() {
    const { model, challenge, channel } = diagState;
    const modelName = model === 'b2b' ? 'B2B (سازمانی)' : model === 'b2c' ? 'B2C (مصرفی)' : 'ترکیبی B2B و B2C';
    const phases = [];
    let title = 'نقشه راه پیشنهادی رشد گیرا مارکتینگ';
    let summary = '';

    if (challenge === 'acquisition') {
      title = 'بسته جذب هدفمند و توسعه سهم بازار';
      phases.push({ phase: 'فاز ۱ · شناخت و هدف‌گیری', service: 'آنالیز رقبا و شناسایی مخاطب هدف' });
      phases.push({ phase: 'فاز ۲ · معماری پیام', service: 'تدوین استراتژی محتوایی' });
      if (channel === 'instagram' || model === 'b2c') {
        phases.push({ phase: 'فاز ۳ · جهش ورودی و فروش', service: 'کمپین‌های فروش و تبلیغاتی اینستاگرام' });
      } else {
        phases.push({ phase: 'فاز ۳ · جذب ترافیک تصمیم‌ساز', service: 'تولید محتوا و تبلیغات سایت' });
      }
      summary = `برای مدل ${modelName} با چالش کمبود ورودی، ابتدا پرسونای دقیق و شکاف رقبا مشخص می‌شود تا بودجه محتوا و کمپین بدون خطا صرف جذب مخاطب آماده خرید گردد.`;
    } else if (challenge === 'sales') {
      title = 'بسته مهندسی تبدیل (CRO) و عارضه‌یابی فروش';
      phases.push({ phase: 'فاز ۱ · کشف نقاط ریزش', service: 'افزایش فروش و عارضه‌یابی فروش' });
      phases.push({ phase: 'فاز ۲ · اصلاح نقطه فرود', service: 'بهینه‌سازی نرخ تبدیل (CRO) و لندینگ‌پیج' });
      phases.push({ phase: 'فاز ۳ · پیگیری و بازگشت مشتری', service: 'بازاریابی ایمیلی و پیامکی' });
      summary = `وقتی ورودی دارید اما نرخ فروش پایین است، تزریق ترافیک بیشتر فقط هزینه را بالا می‌برد. اولویت با رفع گلوگاه‌های تبدیل و پیگیری خودکار سرنخ‌هاست.`;
    } else if (challenge === 'brand-web') {
      title = 'بسته بازآفرینی هویت برند و زیرساخت وب تبدیل‌محور';
      phases.push({ phase: 'فاز ۱ · یکپارچگی تصویر برند', service: 'طراحی هویت بصری برند' });
      phases.push({ phase: 'فاز ۲ · پایگاه فروش دیجیتال', service: 'طراحی و پیاده‌سازی وب‌سایت' });
      phases.push({ phase: 'فاز ۳ · بهینه‌سازی مسیر اقدام', service: 'بهینه‌سازی نرخ تبدیل (CRO) و لندینگ‌پیج' });
      summary = `برای مدل ${modelName}، ارتقای هم‌زمان هویت بصری و وب‌سایت سریع واکنش‌گرا، فاصله میان کیفیت واقعی شما و برداشت اولیه مشتری را از بین می‌برد.`;
    } else {
      title = 'بسته تسلط بر جستجوی ارگانیک و سئو داده‌محور';
      phases.push({ phase: 'فاز ۱ · تحلیل زمین رقابت', service: 'آنالیز رقبا و شناسایی مخاطب هدف' });
      phases.push({ phase: 'فاز ۲ · زیرساخت و رتبه گوگل', service: 'سئو و بهینه‌سازی موتورهای جستجو' });
      phases.push({ phase: 'فاز ۳ · محتوای پول‌ساز و ترافیک مکمل', service: 'تولید محتوا و تبلیغات سایت' });
      summary = `برای کسب سهم پایدار از مشتریان آماده خرید در گوگل، ترکیب سئو تکنیکال و محتوای مبتنی بر نیت جستجو بیشترین بازگشت سرمایه بلندمدت را ایجاد می‌کند.`;
    }

    if (channel === 'none' && !phases.some((p) => p.service === 'طراحی و پیاده‌سازی وب‌سایت')) {
      phases.splice(1, 0, { phase: 'زیرساخت پایه دیجیتال', service: 'طراحی و پیاده‌سازی وب‌سایت' });
    }

    return {
      badge: `پیشنهاد اختصاصی · مدل ${modelName}`,
      title,
      summary,
      phases,
      services: phases.map((p) => p.service)
    };
  }

  function renderDiagnostic() {
    if (diagState.step <= 3) {
      diagResult.hidden = true;
      diagNav.hidden = false;
      diagSteps.forEach((stepEl) => {
        stepEl.hidden = Number(stepEl.dataset.step) !== diagState.step;
      });

      const pctNum = Math.round(((diagState.step-1) / 3) * 100);
      diagProgressFill.style.width = `${pctNum}%`;
      diagProgressLabel.textContent = `گام ${formatFaNumber(diagState.step)} از ۳`;
      if (diagProgressPct) diagProgressPct.textContent = `${formatFaNumber(pctNum)}٪`;
      diagPrev.hidden = diagState.step === 1;
    } else {
      diagSteps.forEach((stepEl) => (stepEl.hidden = true));
      diagNav.hidden = true;
      diagResult.hidden = false;
      diagProgressFill.style.width = '100%';
      diagProgressLabel.textContent = 'تکمیل عارضه‌یابی';
      if (diagProgressPct) diagProgressPct.textContent = '۱۰۰٪';

      const rec = buildRecommendation();
      lastRecommendation = rec;
      if (diagResultBadge) diagResultBadge.textContent = rec.badge;
      diagResultTitle.textContent = rec.title;
      diagResultSummary.textContent = rec.summary;
      diagResultList.innerHTML = '';

      rec.phases.forEach((item) => {
        const li = document.createElement('li');
        const tag = document.createElement('span');
        tag.className = 'phase-step-tag';
        tag.textContent = item.phase;
        const name = document.createElement('span');
        name.className = 'phase-service-name';
        name.textContent = item.service;
        li.append(tag, name);
        diagResultList.appendChild(li);
      });
    }
  }

  document.querySelectorAll('.diag-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { field, value } = btn.dataset;
      diagState[field] = value;

      btn.parentElement.querySelectorAll('.diag-option').forEach((s) => {
        const selected = s === btn;
        s.classList.toggle('is-selected', selected);
        s.setAttribute('aria-checked', String(selected));
      });

      diagState.step = Math.min(4, diagState.step + 1);
      renderDiagnostic();
      focusQuestion();
    });
  });

  diagPrev?.addEventListener('click', () => {
    if (diagState.step > 1) {
      diagState.step -= 1;
      renderDiagnostic();
      focusQuestion();
    }
  });

  diagResetBtn?.addEventListener('click', () => {
    diagState.step = 1;
    diagState.model = '';
    diagState.challenge = '';
    diagState.channel = '';
    document.querySelectorAll('.diag-option').forEach((s) => {
      s.classList.remove('is-selected');
      s.setAttribute('aria-checked', 'false');
    });
    renderDiagnostic();
  });

  diagApplyBtn?.addEventListener('click', () => {
    const note = `نتیجه عارضه‌یابی سریع: ${lastRecommendation.title} — خدمات پیشنهادی: ${lastRecommendation.services.join('، ')}`;
    selectServicesAndScroll(lastRecommendation.services, diagState.model, note, true);
    showToast('بسته پیشنهادی در فرم مشاوره قرار گرفت.');
  });

  diagCopyPlanBtn?.addEventListener('click', async () => {
    const lines = [
      `نتیجه عارضه‌یابی سریع — بازاریابی نوین گیرا`,
      `${lastRecommendation.badge}`,
      `بسته پیشنهادی: ${lastRecommendation.title}`,
      ...lastRecommendation.phases.map((p) => `- ${p.phase}: ${p.service}`),
      `وب‌سایت: https://giramarketing.com`
    ].join('\n');
    await copyTextToClipboard(lines, 'خلاصه نقشه راه کپی شد.');
  });

  /* ---------- 7. Clipboard Helper & Copy Office Address ---------- */
  async function copyTextToClipboard(text, successMsg) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      showToast(successMsg);
    }
  }

  document.getElementById('copy-address-btn')?.addEventListener('click', () => {
    const addr = document.getElementById('office-address')?.textContent?.trim() || '';
    copyTextToClipboard(addr, 'نشانی دفتر زنجان با موفقیت کپی شد.');
  });

  /* ---------- 8. Consultation Form Validation (Supports Persian & English Digits) ---------- */
  const formSuccess = document.getElementById('form-success');
  const formSuccessSummary = document.getElementById('form-success-summary');
  const formNewRequest = document.getElementById('form-new-request');
  const copyReceiptBtn = document.getElementById('copy-receipt-btn');
  let lastReceiptText = '';

  function setError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (err) err.textContent = message;
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  }

  function isValidContact(rawValue) {
    const normalized = toEnglishDigits(rawValue).trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneDigits = normalized.replace(/[\s\-()]/g, '');
    const phoneRegex = /^(\+98|0098|0)?9\d{9}$/;
    return emailRegex.test(normalized) || phoneRegex.test(phoneDigits);
  }

  // Clear inline error as soon as user edits field
  ['full-name', 'business-type', 'contact-channel'].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') {
        setError(id, `err-${id}`, '');
      }
    });
    el?.addEventListener('change', () => {
      if (el.getAttribute('aria-invalid') === 'true') {
        setError(id, `err-${id}`, '');
      }
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const mode = inquiryModeInput?.value || 'consultation';
    const nameVal = document.getElementById('full-name').value.trim();
    const typeVal = document.getElementById('business-type').value;
    const contactVal = document.getElementById('contact-channel').value.trim();
    const brandVal = document.getElementById('brand-name')?.value.trim() || '';

    const okName = setError(
      'full-name',
      'err-full-name',
      nameVal.length < 2 ? 'لطفاً نام و نام خانوادگی را کامل وارد کنید.' : ''
    );
    const okType = setError(
      'business-type',
      'err-business-type',
      !typeVal
        ? mode === 'careers'
          ? 'لطفاً نحوه همکاری مدنظر را انتخاب کنید.'
          : 'لطفاً مدل کسب‌وکار خود را انتخاب کنید.'
        : ''
    );
    const okContact = setError(
      'contact-channel',
      'err-contact-channel',
      !contactVal
        ? 'وارد کردن شماره موبایل یا ایمیل برای هماهنگی ضروری است.'
        : !isValidContact(contactVal)
          ? 'یک شماره موبایل معتبر (مانند ۰۹۱۲۳۴۵۶۷۸۹) یا ایمیل صحیح وارد کنید.'
          : ''
    );

    if (!okName) {
      document.getElementById('full-name').focus();
      return;
    }
    if (!okType) {
      document.getElementById('business-type').focus();
      return;
    }
    if (!okContact) {
      document.getElementById('contact-channel').focus();
      return;
    }

    const selectedServices = serviceCheckboxes.filter((cb) => cb.checked).map((cb) => cb.value);
    const typeText = document.getElementById('business-type').selectedOptions[0]?.textContent || typeVal;

    lastReceiptText = [
      `درخواست ${mode==="careers"?"همکاری":"مشاوره"} — بازاریابی نوین گیرا (گیرا مارکتینگ)`,
      `نام: ${nameVal}`,
      brandVal ? `مجموعه / لینک: ${brandVal}` : null,
      `مدل: ${typeText}`,
      `راه ارتباطی: ${toEnglishDigits(contactVal)}`,
      document.getElementById("notes").value.trim() || null,
      selectedServices.length ? `خدمات: ${selectedServices.join('، ')}` : null
    ]
      .filter(Boolean)
      .join('\n');

    form.hidden = true;
    formSuccess.hidden = false;
    formSuccessSummary.textContent = lastReceiptText;
    formSuccess.focus();
  });

  copyReceiptBtn?.addEventListener('click', () => {
    copyTextToClipboard(lastReceiptText, 'خلاصه درخواست کپی شد.');
  });

  formNewRequest?.addEventListener('click', () => {
    form.reset(); setInquiryMode('consultation');
    syncBasketUI();
    ['full-name', 'business-type', 'contact-channel'].forEach((id) => {
      setError(id, `err-${id}`, '');
    });
    formSuccess.hidden = true;
    form.hidden = false;
    document.getElementById('full-name')?.focus();
  });

  document.getElementById('edit').onclick=()=>{
    formSuccess.hidden=true;
    form.hidden=false;
    document.getElementById('full-name').focus();
  };
  document.getElementById('save').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\ufeff',lastReceiptText],{type:'text/plain;charset=utf-8'}));
    a.download='Gira-request.txt';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1500);
  };

  const lookup=document.querySelector('#lookup'), matches=document.querySelector('#matches');
  const normalize=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌ٔ ]/g,'');
  let previousMode=false;
  lookup.addEventListener('input',()=>{
    const q=normalize(lookup.value.trim());
    if(matches.hidden && q)previousMode=showingAllServices;
    matches.hidden=!q;
    toggleAllBtn.hidden=!!q;
    setShowAllMode(q?true:previousMode);
    let count=0;
    tabPanels.forEach(panel=>{
      let any=false;
      panel.querySelectorAll('.service-item').forEach(el=>{
        el.hidden=!!q&&!normalize(el.textContent).includes(q);
        if(!el.hidden){count++;any=true}
      });
      if(q)panel.hidden=!any;
    });
    matches.textContent=count?formatFaNumber(count)+' خدمت پیدا شد':'نتیجه‌ای پیدا نشد. عبارت کوتاه‌تری را امتحان کنید.';
  });
  const evaluate=document.querySelector('#evaluate');
  function describeModel(){
    const org=currentLens==='b2b';
    document.querySelector('#model-title').textContent=org?'فروش سازمانی (B2B)':'فروش به مصرف‌کننده (B2C)';
    document.querySelector('#model-example').textContent=org?'مثلاً اگر مشتریان زیادی استعلام می‌گیرند ولی قرارداد نمی‌بندند، زمان پاسخ و روند پیگیری پیشنهاد قیمت را بررسی می‌کنیم.':'مثلاً اگر خریداران در مرحلهٔ پرداخت منصرف می‌شوند، هزینهٔ ارسال و تعداد مراحل خرید را بررسی می‌کنیم.';
    evaluate.textContent=org?'ارزیابی فروش سازمانی ←':'ارزیابی فروش به مصرف‌کننده ←';
  }
  document.querySelectorAll('.lens-btn').forEach(el=>el.addEventListener('click',describeModel));
  describeModel();
  evaluate.onclick=()=>{
    diagResetBtn.click();
    document.querySelector('.diag-option[data-value="'+currentLens+'"]').click();
  };
  document.querySelector('#revise').onclick=()=>{diagState.step=1;renderDiagnostic();focusQuestion()};
  function focusQuestion(){
    const heading=document.querySelector('.diag-step:not([hidden]) h3')||diagResultTitle;
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
    if(heading.getBoundingClientRect().top<100||heading.getBoundingClientRect().top>innerHeight*.55)heading.scrollIntoView({block:'center'});
  }
  // Initial sync
  syncBasketUI();
})();

;(()=>{
 const graph=document.querySelector('.graph'),steps=[...graph.querySelectorAll('button')];
 steps.forEach((btn,i)=>btn.onclick=()=>{
   steps.forEach((el,j)=>{
     el.setAttribute('aria-pressed',i===j);
     document.getElementById('phase'+j).hidden=i!==j;
   });
 });
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.add('arrived');observer.unobserve(target)}
 }),{threshold:.18});
 document.querySelectorAll('.graph,.talk,.culture-list li').forEach(el=>observer.observe(el));
 const count=document.querySelector('#selected-services-count');
 function displayCount(){
   const amount=document.querySelectorAll('#services-fieldset input:checked').length;
   document.querySelector('#total').textContent=amount?amount.toLocaleString('fa')+' خدمت انتخاب شده':'اختیاری';
 }
 new MutationObserver(displayCount).observe(count,{childList:true,subtree:true,characterData:true});
 displayCount();
})();
