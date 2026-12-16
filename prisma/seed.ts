import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const imgs = {
  apt1: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
  apt2: "https://images.unsplash.com/photo-1560448204-e02f11c3be61?w=1200&q=80",
  apt3: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
  villa1: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
  villa2: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
  shop: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
  land: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
  lux: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  modern: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  cozy: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
  sky: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
};

async function main() {
  await prisma.rentPayment.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.maintenanceTicket.deleteMany();
  await prisma.leadActivity.deleteMany();
  await prisma.viewing.deleteMany();
  await prisma.inquiry.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.property.deleteMany();
  await prisma.neighborhood.deleteMany();
  await prisma.article.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.valuationRequest.deleteMany();
  await prisma.savedSearch.deleteMany();
  await prisma.user.deleteMany();
  await prisma.siteSettings.deleteMany();

  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 10);
  const admin = await prisma.user.create({
    data: {
      email: process.env.ADMIN_EMAIL || "admin@amlak.ir",
      passwordHash,
      name: "علی رضایی",
      phone: "09121234567",
      role: "ADMIN",
      bio: "مشاور رسمی املاک با بیش از ۱۵ سال تجربه در مناطق غرب و شمال تهران. مالک چند واحد مسکونی و تجاری.",
      avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    },
  });

  await prisma.siteSettings.create({
    data: {
      brandName: "آملک",
      tagline: "مشاوره تخصصی ملک و مدیریت هوشمند دارایی‌های ملکی",
      phone: "02122000000",
      mobile: "09121234567",
      whatsapp: "989121234567",
      telegram: "amlak_official",
      email: "info@amlak.ir",
      address: "تهران، سعادت‌آباد، میدان کاج، برج آسمان، طبقه ۸",
      about:
        "آملک پلی است بین خریداران، مستأجران و مالکان. ما هم مشاور حرفه‌ای هستیم و هم مالک؛ بنابراین هم فایل‌های بازار را می‌شناسیم و هم دغدغه نگهداری و بازدهی ملک را از نزدیک لمس کرده‌ایم.",
      instagram: "amlak.official",
      workingHours: "شنبه تا پنجشنبه ۹ تا ۲۰ · جمعه با هماهنگی",
    },
  });

  const neighborhoods = await Promise.all(
    [
      {
        slug: "saadat-abad",
        name: "سعادت‌آباد",
        description:
          "محله‌ای آرام و خانوادگی در غرب تهران با دسترسی عالی به مراکز خرید، مدارس معتبر و فضای سبز. مناسب سرمایه‌گذاری بلندمدت و سکونت.",
        highlights: JSON.stringify(["دسترسی به بزرگراه یادگار", "مدارس خوب", "بازار محلی", "امنیت بالا"]),
        avgPrice: 180_000_000,
        coverImage: imgs.apt1,
        lat: 35.7805,
        lng: 51.3752,
      },
      {
        slug: "niavaran",
        name: "نیاوران",
        description:
          "از محله‌های لوکس شمال تهران با ویو کوه، هوایی پاک‌تر و املاک ویلایی و آپارتمان‌های لوکس.",
        highlights: JSON.stringify(["ویو کوه", "فضای سبز", "لوکس", "بازارچه تجریش نزدیک"]),
        avgPrice: 280_000_000,
        coverImage: imgs.villa1,
        lat: 35.8165,
        lng: 51.456,
      },
      {
        slug: "vanak",
        name: "ونک",
        description:
          "قطب اداری-مسکونی مرکز تهران با دسترسی مترو، مراکز خرید بزرگ و تقاضای بالای اجاره اداری.",
        highlights: JSON.stringify(["مترو", "مراکز خرید", "اداری", "دسترسی چهارسویه"]),
        avgPrice: 220_000_000,
        coverImage: imgs.office,
        lat: 35.7575,
        lng: 51.4105,
      },
      {
        slug: "jordan",
        name: "جردن / الهیه",
        description:
          "منطقه برند و پرطرفدار برای آپارتمان‌های نوساز، پنت‌هاوس و سرمایه‌گذاری کوتاه‌مدت اجاره.",
        highlights: JSON.stringify(["برندمحور", "نوساز", "باشگاه‌ها", "رستوران‌ها"]),
        avgPrice: 320_000_000,
        coverImage: imgs.lux,
        lat: 35.78,
        lng: 51.42,
      },
      {
        slug: "punak",
        name: "پونک",
        description:
          "محله پرتقاضا برای خانواده‌ها با قیمت مناسب‌تر نسبت به شمال شهر و امکانات کامل محلی.",
        highlights: JSON.stringify(["قیمت متعادل", "خانوادگی", "پارک‌ها", "دسترسی مترو"]),
        avgPrice: 140_000_000,
        coverImage: imgs.cozy,
        lat: 35.76,
        lng: 51.33,
      },
    ].map((n) => prisma.neighborhood.create({ data: { ...n, city: "تهران" } }))
  );

  const [saadat, niavaran, vanak, jordan, punak] = neighborhoods;

  const properties = [
    {
      slug: "saadatabad-135m-sale",
      title: "آپارتمان ۱۳۵ متری نوساز سعادت‌آباد",
      description:
        "واحد نورگیر جنوبی در برج لوکس با لابی مجلل، استخر و سالن اجتماعات. کابینت های‌گلاس، کف پارکت و دو پارکینگ. مناسب سکونت و سرمایه‌گذاری.",
      dealType: "SALE",
      propertyType: "APARTMENT",
      ownershipSource: "OWNED",
      price: 24_300_000_000,
      pricePerMeter: 180_000_000,
      area: 135,
      rooms: 3,
      bathrooms: 2,
      floor: 8,
      totalFloors: 14,
      yearBuilt: 1402,
      parking: 2,
      storage: true,
      elevator: true,
      balcony: true,
      furnished: false,
      documentType: "SANAD",
      direction: "جنوبی",
      amenities: JSON.stringify(["استخر", "نگهبانی", "روف‌گاردن", "آیفون تصویری", "پکیج", "کف پارکت"]),
      city: "تهران",
      district: "سعادت‌آباد",
      neighborhood: "میدان کاج",
      address: "سعادت‌آباد، میدان کاج",
      lat: 35.781,
      lng: 51.376,
      coverImage: imgs.apt1,
      images: JSON.stringify([imgs.apt1, imgs.apt2, imgs.lux, imgs.modern]),
      featured: true,
      verified: true,
      code: "A-100101",
      neighborhoodId: saadat.id,
      virtualTourUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      slug: "niavaran-villa-rent",
      title: "ویلای ۳۰۰ متری باغ‌دار نیاوران",
      description:
        "ویلای دوبلکس با حیاط مشجر، استخر روباز و پارکینگ ۴ خودرو. مبله کامل، مناسب خانواده دیپلمات یا مدیران ارشد.",
      dealType: "RENT",
      propertyType: "VILLA",
      ownershipSource: "AGENCY",
      rentPrice: 250_000_000,
      mortgagePrice: 2_000_000_000,
      area: 300,
      rooms: 4,
      bathrooms: 3,
      yearBuilt: 1395,
      parking: 4,
      storage: true,
      elevator: false,
      balcony: true,
      furnished: true,
      documentType: "SANAD",
      direction: "شمالی",
      amenities: JSON.stringify(["استخر", "باغ", "شومینه", "نگهبانی", "سونا"]),
      city: "تهران",
      district: "نیاوران",
      neighborhood: "جمشیدیه",
      lat: 35.817,
      lng: 51.457,
      coverImage: imgs.villa1,
      images: JSON.stringify([imgs.villa1, imgs.villa2, imgs.modern]),
      featured: true,
      code: "A-100102",
      neighborhoodId: niavaran.id,
    },
    {
      slug: "vanak-office-mortgage",
      title: "دفتر کار ۱۱۰ متری اداری ونک",
      description:
        "پلان باز مناسب تیم ۱۰ نفره، نورگیر عالی، آسانسور اختصاصی و پارکینگ. رهن کامل یا ترکیبی قابل مذاکره.",
      dealType: "MORTGAGE",
      propertyType: "OFFICE",
      ownershipSource: "OWNED",
      mortgagePrice: 4_500_000_000,
      area: 110,
      rooms: 3,
      bathrooms: 1,
      floor: 5,
      totalFloors: 9,
      yearBuilt: 1398,
      parking: 1,
      storage: false,
      elevator: true,
      balcony: false,
      furnished: false,
      documentType: "SANAD",
      amenities: JSON.stringify(["آسانسور", "نگهبانی", "اینترنت فیبر", "پارکینگ"]),
      city: "تهران",
      district: "ونک",
      neighborhood: "میدان ونک",
      lat: 35.758,
      lng: 51.411,
      coverImage: imgs.office,
      images: JSON.stringify([imgs.office, imgs.sky]),
      featured: true,
      code: "A-100103",
      neighborhoodId: vanak.id,
    },
    {
      slug: "jordan-90m-sale",
      title: "آپارتمان ۹۰ متری فول‌امکانات جردن",
      description:
        "واحد بازسازی‌شده با طراحی مدرن، نزدیک مراکز خرید و رستوران‌ها. سند تک‌برگ، بدون بدهی.",
      dealType: "SALE",
      propertyType: "APARTMENT",
      ownershipSource: "AGENCY",
      price: 28_800_000_000,
      pricePerMeter: 320_000_000,
      area: 90,
      rooms: 2,
      bathrooms: 1,
      floor: 4,
      totalFloors: 7,
      yearBuilt: 1390,
      parking: 1,
      storage: true,
      elevator: true,
      balcony: true,
      furnished: false,
      documentType: "SANAD",
      amenities: JSON.stringify(["آسانسور", "پارکینگ", "آیفون تصویری", "کف سرامیک"]),
      city: "تهران",
      district: "جردن",
      neighborhood: "آفریقا",
      lat: 35.779,
      lng: 51.419,
      coverImage: imgs.lux,
      images: JSON.stringify([imgs.lux, imgs.apt3, imgs.apt2]),
      featured: false,
      code: "A-100104",
      neighborhoodId: jordan.id,
    },
    {
      slug: "punak-75m-mortgage-rent",
      title: "آپارتمان ۷۵ متری رهن و اجاره پونک",
      description:
        "واحد تمیز و نورگیر، مناسب زوج جوان. آسانسور، پارکینگ و انباری. قابل تبدیل رهن و اجاره.",
      dealType: "MORTGAGE_RENT",
      propertyType: "APARTMENT",
      ownershipSource: "OWNED",
      mortgagePrice: 800_000_000,
      rentPrice: 18_000_000,
      area: 75,
      rooms: 2,
      bathrooms: 1,
      floor: 3,
      totalFloors: 5,
      yearBuilt: 1396,
      parking: 1,
      storage: true,
      elevator: true,
      balcony: true,
      furnished: false,
      documentType: "SANAD",
      amenities: JSON.stringify(["آسانسور", "پارکینگ", "انباری", "پکیج"]),
      city: "تهران",
      district: "پونک",
      neighborhood: "بلوار سیمون بولیوار",
      lat: 35.761,
      lng: 51.332,
      coverImage: imgs.cozy,
      images: JSON.stringify([imgs.cozy, imgs.apt3]),
      featured: true,
      code: "A-100105",
      neighborhoodId: punak.id,
    },
    {
      slug: "saadatabad-shop",
      title: "مغازه ۶۰ متری بر اصلی سعادت‌آباد",
      description:
        "بر خیابان اصلی با ویترین عالی، مناسب برند پوشاک یا کافه. مالکیت شش‌دانگ.",
      dealType: "SALE",
      propertyType: "SHOP",
      ownershipSource: "OWNED",
      price: 45_000_000_000,
      area: 60,
      rooms: 0,
      bathrooms: 1,
      floor: 0,
      yearBuilt: 1388,
      parking: 0,
      storage: true,
      elevator: false,
      balcony: false,
      furnished: false,
      documentType: "SANAD",
      amenities: JSON.stringify(["ویترین", "انباری", "آب و برق صنعتی"]),
      city: "تهران",
      district: "سعادت‌آباد",
      neighborhood: "بلوار دریا",
      lat: 35.779,
      lng: 51.374,
      coverImage: imgs.shop,
      images: JSON.stringify([imgs.shop]),
      featured: false,
      code: "A-100106",
      neighborhoodId: saadat.id,
    },
    {
      slug: "niavaran-penthouse",
      title: "پنت‌هاوس ۲۲۰ متری نیاوران با ویو ابدی",
      description:
        "دو طبقه آخر برج با تراس وسیع، جکوزی و هوشمندسازی کامل. کمیاب در بازار شمال تهران.",
      dealType: "SALE",
      propertyType: "APARTMENT",
      ownershipSource: "AGENCY",
      price: 78_000_000_000,
      pricePerMeter: 354_000_000,
      area: 220,
      rooms: 4,
      bathrooms: 3,
      floor: 12,
      totalFloors: 12,
      yearBuilt: 1401,
      parking: 3,
      storage: true,
      elevator: true,
      balcony: true,
      furnished: true,
      documentType: "SANAD",
      amenities: JSON.stringify(["جکوزی", "ویو ابدی", "هوشمند", "استخر", "نگهبانی", "روف‌گاردن"]),
      city: "تهران",
      district: "نیاوران",
      neighborhood: "جمشیدیه",
      lat: 35.818,
      lng: 51.458,
      coverImage: imgs.sky,
      images: JSON.stringify([imgs.sky, imgs.lux, imgs.villa2]),
      featured: true,
      code: "A-100107",
      neighborhoodId: niavaran.id,
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    },
    {
      slug: "punak-land",
      title: "زمین ۲۵۰ متری مسکونی پونک",
      description:
        "زمین بر ۲۰ متری با مجوز ساخت ۵ طبقه. مناسب سازندگان و سرمایه‌گذاران.",
      dealType: "SALE",
      propertyType: "LAND",
      ownershipSource: "AGENCY",
      price: 32_000_000_000,
      area: 250,
      rooms: 0,
      bathrooms: 0,
      documentType: "SANAD",
      amenities: JSON.stringify(["بر خیابان", "مجوز ساخت"]),
      city: "تهران",
      district: "پونک",
      neighborhood: "هروی",
      lat: 35.762,
      lng: 51.34,
      coverImage: imgs.land,
      images: JSON.stringify([imgs.land]),
      featured: false,
      code: "A-100108",
      neighborhoodId: punak.id,
    },
  ];

  for (const p of properties) {
    await prisma.property.create({
      data: {
        ...p,
        agentId: admin.id,
        status: "ACTIVE",
      },
    });
  }

  const ownedPunak = await prisma.property.findUnique({ where: { code: "A-100105" } });
  const ownedOffice = await prisma.property.findUnique({ where: { code: "A-100103" } });

  if (ownedPunak) {
    const lease = await prisma.lease.create({
      data: {
        propertyId: ownedPunak.id,
        tenantName: "مریم احمدی",
        tenantPhone: "09121112233",
        startDate: new Date("2025-03-21"),
        endDate: new Date("2026-03-20"),
        rentAmount: 18_000_000,
        depositAmount: 800_000_000,
        status: "ACTIVE",
        notes: "پرداخت اجاره تا ۵ هر ماه",
      },
    });
    await prisma.rentPayment.createMany({
      data: [
        {
          leaseId: lease.id,
          amount: 18_000_000,
          dueDate: new Date("2025-12-05"),
          paidAt: new Date("2025-12-04"),
          status: "PAID",
        },
        {
          leaseId: lease.id,
          amount: 18_000_000,
          dueDate: new Date("2026-01-05"),
          status: "PENDING",
        },
      ],
    });
    await prisma.maintenanceTicket.create({
      data: {
        propertyId: ownedPunak.id,
        title: "نشتی شیر آشپزخانه",
        description: "شیر ظرفشویی چکه می‌کند، نیاز به تعویض واشر.",
        priority: "MEDIUM",
        status: "IN_PROGRESS",
        reporterName: "مریم احمدی",
        reporterPhone: "09121112233",
      },
    });
  }

  if (ownedOffice) {
    await prisma.lease.create({
      data: {
        propertyId: ownedOffice.id,
        tenantName: "شرکت نوآوران داده",
        tenantPhone: "02188776655",
        startDate: new Date("2025-06-01"),
        endDate: new Date("2027-05-31"),
        rentAmount: 0,
        depositAmount: 4_500_000_000,
        status: "ACTIVE",
        notes: "رهن کامل دوساله",
      },
    });
  }

  await prisma.lead.createMany({
    data: [
      {
        name: "حسین کریمی",
        phone: "09123334455",
        type: "BUYER",
        stage: "VISITING",
        budgetMin: 20_000_000_000,
        budgetMax: 30_000_000_000,
        notes: "دنبال آپارتمان ۳ خواب سعادت‌آباد",
        score: 80,
        assignedToId: admin.id,
        tags: JSON.stringify(["داغ", "سعادت‌آباد"]),
      },
      {
        name: "زهرا موسوی",
        phone: "09126667788",
        type: "TENANT",
        stage: "NEW",
        budgetMax: 25_000_000,
        notes: "رهن و اجاره تا ۲۵ میلیون",
        score: 50,
        assignedToId: admin.id,
      },
      {
        name: "رضا نوری",
        phone: "09129990011",
        type: "SELLER",
        stage: "CONTACTED",
        notes: "می‌خواهد آپارتمان جردن را بفروشد",
        score: 65,
        assignedToId: admin.id,
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "مینا صالحی",
        role: "خریدار",
        content:
          "از کارشناسی قیمت تا تنظیم قرارداد همه‌چیز شفاف و حرفه‌ای بود. ملک سعادت‌آباد را در کمتر از سه هفته پیدا کردیم.",
        rating: 5,
      },
      {
        name: "کامران جلالی",
        role: "موجر",
        content:
          "واحد اداری‌ام را هم اجاره دادند و هم نگهداری‌اش را پیگیری می‌کنند. گزارش ماهانه پرداخت‌ها عالی است.",
        rating: 5,
      },
      {
        name: "نرگس امینی",
        role: "مستأجر",
        content:
          "بازدید آنلاین و هماهنگی وقت خیلی سریع بود. قرارداد رهن و اجاره بدون دردسر تنظیم شد.",
        rating: 5,
      },
    ],
  });

  await prisma.article.createMany({
    data: [
      {
        slug: "rahn-ejare-1405",
        title: "راهنمای تبدیل رهن به اجاره در سال ۱۴۰۵",
        excerpt: "عرف بازار، نرخ ۳ درصد و نکات توافق بین موجر و مستأجر را بدانید.",
        content: `در بازار مسکن ایران، تبدیل رهن به اجاره معمولاً با نرخ ماهانه حدود ۳٪ انجام می‌شود؛ یعنی هر ۱۰۰ میلیون تومان رهن معادل حدود ۳ میلیون تومان اجاره ماهانه است.\n\nاین نرخ قانونی ثابت نیست و باید بین طرفین توافق شود. قبل از امضای قرارداد، معادل کامل اجاره را محاسبه کنید و کمیسیون بنگاه را هم در نظر بگیرید.\n\nآملک ماشین‌حساب آنلاین تبدیل رهن و اجاره را در بخش ابزارها قرار داده تا مذاکره شفاف‌تری داشته باشید.`,
        coverImage: imgs.apt2,
        authorId: admin.id,
      },
      {
        slug: "saadatabad-investment",
        title: "چرا سعادت‌آباد برای سرمایه‌گذاری جذاب است؟",
        excerpt: "تحلیل تقاضا، نقدشوندگی و بازدهی اجاره در یکی از محله‌های پرطرفدار غرب تهران.",
        content: `سعادت‌آباد به‌خاطر ترکیب سکونت خانوادگی، دسترسی بزرگراهی و تقاضای پایدار اجاره، یکی از گزینه‌های محبوب سرمایه‌گذاران خرد است.\n\nدر انتخاب واحد، به سند، پارکینگ، آسانسور و طبقه توجه کنید. واحدهای نوساز معمولاً اجاره سریع‌تری می‌گیرند.\n\nاگر مالک هستید، مدیریت مستأجر و پیگیری تعمیرات نقش مهمی در حفظ بازدهی دارد.`,
        coverImage: imgs.apt1,
        authorId: admin.id,
      },
      {
        slug: "commission-guide",
        title: "کمیسیون مشاور املاک چگونه حساب می‌شود؟",
        excerpt: "فرمول عرف فروش و اجاره به‌همراه مالیات بر ارزش افزوده.",
        content: `برای معاملات فروش، عرف رایج نیم درصد از هر طرف است. برای رهن و اجاره معمولاً یک‌چهارم اجاره معادل ماهانه از هر طرف دریافت می‌شود و مالیات بر ارزش افزوده نیز اضافه می‌گردد.\n\nبا ابزار کمیسیون آملک می‌توانید مبلغ تقریبی را قبل از معامله ببینید.`,
        coverImage: imgs.modern,
        authorId: admin.id,
      },
    ],
  });

  console.log("✅ Seed complete. Login:", process.env.ADMIN_EMAIL || "admin@amlak.ir");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
