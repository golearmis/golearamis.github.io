import type { Localized } from '../content/site'

export type Lang = 'fa' | 'en'
export type Strings = Record<string, Localized>

export const strings = {
  navAbout: { fa: 'درباره', en: 'About' },
  navGallery: { fa: 'نمونه کارها', en: 'Gallery' },
  navLocation: { fa: 'مکان', en: 'Location' },
  navContact: { fa: 'ارتباط', en: 'Contact' },
  skipToContent: { fa: 'پرش به محتوا', en: 'Skip to content' },

  heroEyebrow: { fa: 'گل آرامیس / شعبه والی، اردبیل', en: 'Aramis Flowers / Vali Branch, Ardabil' },
  heroInstagram: { fa: 'سفارش در اینستاگرام', en: 'Order on Instagram' },
  heroWhatsApp: { fa: 'سفارش در واتساپ', en: 'Order on WhatsApp' },
  heroDirections: { fa: 'مسیر در نقشه', en: 'Get directions' },
  heroScroll: { fa: 'دیدن نمونه‌ها', en: 'See the flowers' },

  aboutEyebrow: { fa: 'دربارهٔ آرامیس', en: 'About Aramis' },
  aboutTitle: {
    fa: 'گل‌هایی برای لحظه‌هایی که می‌خواهید به یاد بماند',
    en: 'Flowers for the moments you want to remember',
  },
  offeringsTitle: { fa: 'آنچه ارائه می‌دهیم', en: 'What we offer' },
  aboutNote: {
    fa: 'برای دیدن آخرین مدل‌ها و جزئیات سفارش، صفحهٔ اینستاگرام ما را ببینید.',
    en: 'See our Instagram page for the latest designs and ordering details.',
  },

  galleryEyebrow: { fa: 'گالری', en: 'Gallery' },
  galleryTitle: { fa: 'نگاهی به گل‌ها', en: 'A look at the flowers' },
  gallerySubtitle: {
    fa: 'نمونه‌هایی از دسته گل و گل‌آرایی گلفروشی آرامیس',
    en: 'A selection of bouquets and arrangements from Aramis Flower Shop',
  },
  galleryOpen: { fa: 'باز کردن تصویر', en: 'Open image' },
  lightboxClose: { fa: 'بستن', en: 'Close' },
  lightboxPrev: { fa: 'تصویر قبلی', en: 'Previous image' },
  lightboxNext: { fa: 'تصویر بعدی', en: 'Next image' },

  locationEyebrow: { fa: 'پیدا کردن ما', en: 'Find us' },
  locationTitle: { fa: 'گل آرامیس - اردبیل', en: 'Aramis Flowers — Ardabil' },
  addressLabel: { fa: 'نشانی', en: 'Address' },
  openInMaps: { fa: 'باز کردن در نقشه', en: 'Open in Google Maps' },
  mapsShort: { fa: 'نقشه', en: 'Maps' },
  hoursLabel: { fa: 'ساعات کاری', en: 'Opening hours' },
  hoursFallback: {
    fa: 'برای اطلاع از ساعات کاری، به اینستاگرام پیام دهید.',
    en: 'Message us on Instagram for current opening hours.',
  },

  contactEyebrow: { fa: 'ارتباط و شبکه‌ها', en: 'Contact & socials' },
  contactTitle: { fa: 'گل آرامیس/شعبه والی', en: 'Aramis Flowers / Vali Branch' },
  whatsappLabel: { fa: 'واتساپ', en: 'WhatsApp' },
  whatsappDirect: { fa: 'پیام مستقیم در واتساپ', en: 'Message on WhatsApp' },
  phoneLabel: { fa: 'تماس تلفنی', en: 'Call us' },
  telegramLabel: { fa: 'تلگرام', en: 'Telegram' },
  instagramLabel: { fa: 'اینستاگرام', en: 'Instagram' },
  instagramAction: { fa: 'پیام به آرامیس', en: 'Message Aramis' },
  copyHandle: { fa: 'کپی نام کاربری', en: 'Copy handle' },
  copied: { fa: 'کپی شد', en: 'Copied' },
  contactNoteLabel: { fa: 'سفارش و مشاوره', en: 'Orders & inquiries' },

  footerTagline: {
    fa: 'گل‌های تازه و گل‌آرایی در اردبیل',
    en: 'Fresh flowers and floral arrangements in Ardabil',
  },
  footerPhotoNote: {
    fa: 'عکس‌های این سایت از صفحهٔ اینستاگرام و گوگل مپ گلفروشی آرامیس هستند.',
    en: 'Photos on this site are from Aramis Flower Shop’s Instagram and Google Maps pages.',
  },
  rights: { fa: 'همهٔ حقوق محفوظ است', en: 'All rights reserved' },

  demoButton: { fa: 'حالت نمایش', en: 'Demo mode' },
  demoTitle: { fa: 'حالت نمایش زنده', en: 'Live demo mode' },
  demoSubtitle: {
    fa: 'پوسته رنگی و زبان سایت را اینجا امتحان کنید؛ تغییرات بلافاصله روی صفحه اعمال می‌شود.',
    en: 'Try the color systems and language here — changes apply to the page instantly.',
  },
  demoThemeLabel: { fa: 'سیستم رنگی', en: 'Color system' },
  demoLangLabel: { fa: 'زبان', en: 'Language' },
  demoModeToggle: { fa: 'فعال‌سازی حالت نمایش', en: 'Enable demo mode' },
  demoModeHint: {
    fa: 'وقتی فعال باشد، یک نشان کوچک روی صفحه نمایش داده می‌شود و می‌توانید هر سه پوسته را زنده ببینید.',
    en: 'When on, a small badge appears on the page so you can preview all three color systems live.',
  },
  demoActiveBadge: { fa: 'حالت نمایش فعال', en: 'Demo mode on' },
  demoReset: { fa: 'بازگشت به پیش‌فرض', en: 'Reset to defaults' },
  demoClose: { fa: 'بستن پنجره', en: 'Close dialog' },
  demoPreviewLabel: { fa: 'پیش‌نمایش', en: 'Preview' },
  demoPreviewText: {
    fa: 'گل‌ها حرف دل را می‌گویند',
    en: 'Flowers speak from the heart',
  },
  demoSelected: { fa: 'انتخاب‌شده', en: 'Selected' },
  langFa: { fa: 'فارسی', en: 'Persian' },
  langEn: { fa: 'انگلیسی', en: 'English' },

  // Navigation & catalog
  navCatalog: { fa: 'محصولات', en: 'Catalog' },
  navBuilder: { fa: 'گل‌آرایی دلخواه', en: 'Custom arrangement' },
  navCms: { fa: 'مدیریت محتوا', en: 'Local CMS' },
  catalogEyebrow: { fa: 'فروشگاه گل', en: 'Flower shop' },
  catalogTitle: { fa: 'محصولات و گل‌آرایی‌ها', en: 'Products & arrangements' },
  catalogSubtitle: {
    fa: 'دسته گل، باکس گل، گیاه و بسته‌های هدیه را مرور کنید یا گل‌آرایی دلخواهتان را بسازید.',
    en: 'Browse bouquets, flower boxes, plants, and gifts — or build your own arrangement.',
  },
  allCategories: { fa: 'همه', en: 'All' },
  searchPlaceholder: { fa: 'جستجوی محصول…', en: 'Search products…' },
  searchLabel: { fa: 'جستجو', en: 'Search' },
  noProducts: {
    fa: 'محصولی با این جستجو پیدا نشد.',
    en: 'No products matched your search.',
  },
  clearFilters: { fa: 'پاک کردن فیلترها', en: 'Clear filters' },
  sampleBadge: { fa: 'نمونهٔ طراحی', en: 'Design sample' },
  viewProduct: { fa: 'دیدن جزئیات', en: 'View details' },
  relatedTitle: { fa: 'شاید هم پسندید', en: 'You may also like' },
  shareLabel: { fa: 'اشتراک‌گذاری', en: 'Share' },
  shareCopied: { fa: 'پیوند کپی شد', en: 'Link copied' },
  backToCatalog: { fa: 'بازگشت به محصولات', en: 'Back to catalog' },
  productPhotos: { fa: 'عکس‌های محصول', en: 'Product photos' },
  customizationTitle: {
    fa: 'درخواست تغییر روی این محصول',
    en: 'Request changes to this product',
  },
  customizationHelp: {
    fa: 'گل‌های جایگزین، رنگ، بسته‌بندی یا هر توضیح دیگری را بنویسید. درخواست شما جدا از محصول اصلی ثبت می‌شود و جزئیات را می‌توانید با فروشگاه هماهنگ کنید.',
    en: 'Describe substitutions, colors, wrapping, or any other notes. Your request is recorded separately from the original product, and you can discuss details with the shop.',
  },
  customizationPlaceholder: {
    fa: 'مثلاً: رز صورتی به جای رز سرخ، بسته‌بندی کرافت، اضافه کردن روبان…',
    en: 'e.g. pink roses instead of red, kraft wrapping, add a ribbon…',
  },
  orderThisProduct: {
    fa: 'تأیید و ادامه',
    en: 'Continue to order',
  },
  startCustomOrder: {
    fa: 'ساخت گل‌آرایی سفارشی',
    en: 'Build a custom arrangement',
  },

  // Wizard
  builderEyebrow: { fa: 'سفارشی‌سازی', en: 'Custom arrangement' },
  builderTitle: { fa: 'گل‌آرایی خودتان را بسازید', en: 'Build your own arrangement' },
  builderSubtitle: {
    fa: 'گل‌ها، بسته‌بندی و تزئینات دلخواهتان را انتخاب کنید؛ سپس درخواست را با ما هماهنگ نمایید.',
    en: 'Pick your flowers, wrapping, and decorations, then coordinate your request with the shop.',
  },
  stepFlowers: { fa: 'گل‌ها', en: 'Flowers' },
  stepWrapping: { fa: 'بسته‌بندی', en: 'Wrapping' },
  stepDecorations: { fa: 'تزئینات', en: 'Decorations' },
  stepReview: { fa: 'بررسی نهایی', en: 'Review' },
  stepCounter: { fa: 'مرحله', en: 'Step' },
  of: { fa: 'از', en: 'of' },
  chooseFlowersHelp: {
    fa: 'هر گل را به تعداد دلخواه اضافه کنید؛ محدودیتی برای ترکیب گل‌ها وجود ندارد.',
    en: 'Add as many of each flower as you like — there are no combination limits.',
  },
  selectedCount: { fa: 'انتخاب‌شده', en: 'Selected' },
  remove: { fa: 'کم کردن', en: 'Remove one' },
  add: { fa: 'افزودن', en: 'Add one' },
  emptyFlowers: {
    fa: 'هنوز گلی انتخاب نشده است. برای شروع، تعداد دلخواه هر گل را با دکمهٔ ＋ انتخاب کنید.',
    en: 'No flowers selected yet. Use the + buttons to choose your flowers.',
  },
  chooseWrappingHelp: {
    fa: 'یک نوع بسته‌بندی را انتخاب کنید یا انتخاب را برای هماهنگی با فروشگاه خالی بگذارید.',
    en: 'Choose one wrapping option, or leave it unset to discuss with the shop.',
  },
  chooseDecorationsHelp: {
    fa: 'هر تزئینی که می‌پسندید انتخاب کنید و توضیحات اضافی بنویسید.',
    en: 'Select any decorations you like and add optional notes.',
  },
  decorationsNoteLabel: {
    fa: 'توضیحات تزئینات (اختیاری)',
    en: 'Decoration instructions (optional)',
  },
  decorationsNotePlaceholder: {
    fa: 'مثلاً: پیام روی کارت تبریک…',
    en: 'e.g. message for the greeting card…',
  },
  reviewHelp: {
    fa: 'انتخاب‌های خود را بررسی کنید و در صورت تمایل به مراحل قبل بازگردید.',
    en: 'Review your selections and go back to earlier steps if needed.',
  },
  reviewEmpty: {
    fa: 'هنوز هیچ گل، بسته‌بندی یا تزئینی انتخاب نشده است.',
    en: 'No flowers, wrapping, or decorations selected yet.',
  },
  noneInReview: { fa: 'انتخاب نشده', en: 'None selected' },
  prevStep: { fa: 'مرحله قبل', en: 'Back' },
  nextStep: { fa: 'مرحله بعد', en: 'Next' },
  continueToOrder: { fa: 'تأیید و ادامه', en: 'Continue to order' },
  startOver: { fa: 'شروع دوباره', en: 'Start over' },

  // Order review
  orderEyebrow: { fa: 'سفارش', en: 'Order' },
  orderTitle: { fa: 'بررسی و ارسال سفارش', en: 'Review & send order' },
  orderHelp: {
    fa: 'پیام زیر را بررسی کنید و کانال مورد نظرتان را انتخاب کنید؛ ارسال پیام تنها با تأیید خودتان انجام می‌شود.',
    en: 'Review the message below and choose your preferred channel; nothing is sent without your confirmation.',
  },
  nameLabel: { fa: 'نام شما', en: 'Your name' },
  nameRequired: { fa: 'لطفاً نام خود را وارد کنید.', en: 'Please enter your name.' },
  namePlaceholder: { fa: 'نام و نام خانوادگی', en: 'Full name' },
  deliveryMethodLabel: { fa: 'نحوه تحویل', en: 'Delivery method' },
  pickupOption: { fa: 'مراجعه حضوری', en: 'In-person visit' },
  pickupHint: { fa: 'نیازی به وارد کردن نشانی نیست', en: 'No address needed' },
  deliveryOption: { fa: 'ارسال', en: 'Delivery' },
  deliveryHint: { fa: 'نشانی مقصد را وارد کنید', en: 'Enter the destination address' },
  mobileLabel: { fa: 'شماره موبایل', en: 'Mobile number' },
  mobilePlaceholder: { fa: '09123456789', en: '09123456789' },
  mobileHint: {
    fa: '۱۱ رقم با شروع ۰۹ (مثلاً ۰۹۱۲۳۴۵۶۷۸۹)',
    en: '11 digits starting with 09 (e.g. 09123456789)',
  },
  mobileInvalid: {
    fa: 'لطفاً شماره موبایل معتبر ایرانی وارد کنید (۱۱ رقم با شروع ۰۹).',
    en: 'Please enter a valid Iranian mobile number (11 digits starting with 09).',
  },
  deliveryAddressLabel: { fa: 'نشانی مقصد', en: 'Delivery address' },
  deliveryAddressPlaceholder: {
    fa: 'شهر، خیابان، منزل / محل کار، طبقه…',
    en: 'City, street, building, floor…',
  },
  deliveryAddressRequired: {
    fa: 'برای ارسال، نشانی مقصد را وارد کنید.',
    en: 'Please enter the destination address for delivery.',
  },
  instructionsLabel: { fa: 'توضیحات اضافی (اختیاری)', en: 'Additional instructions (optional)' },
  instructionsPlaceholder: {
    fa: 'هر نکتهٔ دیگری که باید بدانیم…',
    en: 'Anything else the shop should know…',
  },
  messagePreview: { fa: 'پیش‌نمایش پیام سفارش', en: 'Order message preview' },
  sendWhatsApp: { fa: 'باز کردن در واتساپ', en: 'Open in WhatsApp' },
  sendTelegram: { fa: 'ارسال با تلگرام', en: 'Send via Telegram' },
  telegramShareHint: {
    fa: 'پیام آمادهٔ شما کپی شد و پنجرهٔ اشتراک‌گذاری تلگرام باز می‌شود؛ گپ آرامیس را انتخاب کنید.',
    en: 'Your prepared message was copied and Telegram’s share dialog opens — choose Aramis’s chat.',
  },
  instagramCopyHint: {
    fa: 'پیام آماده کپی شد؛ در اینستاگرام برای آرامیس پیام دهید.',
    en: 'Prepared message copied — send it to Aramis on Instagram.',
  },
  copyMessage: { fa: 'کپی پیام', en: 'Copy message' },
  sendChannelsLabel: { fa: 'یا از طریق یکی از این کانال‌ها:', en: 'Or use one of these channels:' },
  whatsappUnsetTitle: {
    fa: 'شمارهٔ واتساپ هنوز تنظیم نشده است',
    en: 'WhatsApp number not configured yet',
  },
  whatsappUnsetBody: {
    fa: 'برای فعال‌سازی سفارش از طریق واتساپ، صاحب فروشگاه می‌تواند شمارهٔ تأییدشده را در پنل مدیریت محلی (CMS) یا src/data/settings.json وارد کند. تا آن زمان می‌توانید از اینستاگرام یا تلگرام پیام دهید.',
    en: 'To enable WhatsApp ordering, the shop owner can set the confirmed number in the local CMS or src/data/settings.json. Until then, please message us on Instagram or Telegram.',
  },
  noOrderSelected: {
    fa: 'هنوز محصول یا گل‌آرایی برای سفارش انتخاب نشده است.',
    en: 'No product or custom arrangement selected yet.',
  },
  browseProducts: { fa: 'دیدن محصولات', en: 'Browse products' },
  editSelection: { fa: 'ویرایش انتخاب', en: 'Edit selection' },
  orderPrivacyHint: {
    fa: 'شمارهٔ موبایل و نشانی واردشده فقط در پیام سفارش شما گنجانده می‌شود.',
    en: 'Your mobile number and address are included only in your order message.',
  },

  // Dev-only CMS link label
  cmsAvailable: {
    fa: 'پنل محلی توسعه',
    en: 'Local dev panel',
  },
} satisfies Strings
