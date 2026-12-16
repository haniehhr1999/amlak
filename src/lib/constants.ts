export const DEAL_TYPES = {
  SALE: "فروش",
  RENT: "اجاره",
  MORTGAGE: "رهن کامل",
  MORTGAGE_RENT: "رهن و اجاره",
} as const;

export const PROPERTY_TYPES = {
  APARTMENT: "آپارتمان",
  VILLA: "ویلا / خانه",
  OFFICE: "دفتر کار",
  SHOP: "مغازه / تجاری",
  LAND: "زمین",
  GARDEN: "باغ / ویلایی",
} as const;

export const PROPERTY_STATUS = {
  ACTIVE: "فعال",
  RESERVED: "رزرو",
  SOLD: "فروخته‌شده",
  RENTED: "اجاره داده‌شده",
  DRAFT: "پیش‌نویس",
} as const;

export const DOCUMENT_TYPES = {
  SANAD: "سند تک‌برگ",
  GHOLNAMEH: "قولنامه",
  TAAVONI: "تعاونی",
  OTHER: "سایر",
} as const;

export const LEAD_STAGES = {
  NEW: "جدید",
  CONTACTED: "تماس گرفته‌شده",
  QUALIFIED: "واجد شرایط",
  VISITING: "بازدید",
  NEGOTIATING: "مذاکره",
  WON: "موفق",
  LOST: "از دست‌رفته",
} as const;

export const LEAD_TYPES = {
  BUYER: "خریدار",
  SELLER: "فروشنده",
  TENANT: "مستأجر",
  LANDLORD: "موجر",
  VALUATION: "کارشناسی قیمت",
} as const;

export const AMENITY_OPTIONS = [
  "پارکینگ",
  "انباری",
  "آسانسور",
  "بالکن",
  "انباری زیرزمین",
  "نگهبانی",
  "استخر",
  "سونا",
  "جکوزی",
  "باشگاه",
  "روف‌گاردن",
  "شومینه",
  "گاز رومیزی",
  "کابینت MDF",
  "پکیج",
  "کولر گازی",
  "آیفون تصویری",
  "درب ضدسرقت",
  "کف سرامیک",
  "کف پارکت",
  "نورگیر عالی",
  "ویو ابدی",
  "دسترسی مترو",
] as const;

export type DealType = keyof typeof DEAL_TYPES;
export type PropertyType = keyof typeof PROPERTY_TYPES;
