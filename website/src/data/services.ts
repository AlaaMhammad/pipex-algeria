export interface Service {
  id: string;
  title: string;
  description: string;
  pricePerUnit: number;
  unit: string;
  category: string;
  estimatedDays: string;
  icon: string;
}

export const services: Service[] = [
  // وثائق الحالة المدنية
  {
    id: "birth-certificate",
    title: "عقد ميلاد",
    description: "استخراج نسخة من عقد الميلاد من البلدية",
    pricePerUnit: 500,
    unit: "نسخة",
    category: "الحالة المدنية",
    estimatedDays: "2-3 أيام",
    icon: "👶"
  },
  {
    id: "marriage-certificate",
    title: "عقد زواج",
    description: "استخراج نسخة من عقد الزواج",
    pricePerUnit: 500,
    unit: "نسخة",
    category: "الحالة المدنية",
    estimatedDays: "2-3 أيام",
    icon: "💍"
  },
  {
    id: "death-certificate",
    title: "شهادة وفاة",
    description: "استخراج شهادة وفاة رسمية",
    pricePerUnit: 500,
    unit: "نسخة",
    category: "الحالة المدنية",
    estimatedDays: "2-3 أيام",
    icon: "🕊️"
  },
  {
    id: "residence-certificate",
    title: "شهادة إقامة",
    description: "استخراج شهادة إقامة من البل��ية",
    pricePerUnit: 400,
    unit: "شهادة",
    category: "الحالة المدنية",
    estimatedDays: "1-2 يوم",
    icon: "🏠"
  },
  {
    id: "family-booklet",
    title: "دفتر العائلة",
    description: "استخراج أو تجديد دفتر العائلة",
    pricePerUnit: 800,
    unit: "دفتر",
    category: "الحالة المدنية",
    estimatedDays: "5-7 أيام",
    icon: "📖"
  },
  
  // الوثائق الشخصية
  {
    id: "passport",
    title: "جواز السفر",
    description: "استخراج جواز سفر بيومتري جديد",
    pricePerUnit: 3500,
    unit: "جواز",
    category: "وثائق السفر",
    estimatedDays: "15-30 يوم",
    icon: "🛂"
  },
  {
    id: "passport-renewal",
    title: "تجديد جواز السفر",
    description: "تجديد جواز السفر المنتهي الصلاحية",
    pricePerUnit: 3000,
    unit: "جواز",
    category: "وثائق السفر",
    estimatedDays: "15-30 يوم",
    icon: "🔄"
  },
  {
    id: "national-id",
    title: "بطاقة التعريف الوطنية",
    description: "استخراج بطاقة تعريف وطنية بيومترية",
    pricePerUnit: 2000,
    unit: "بطاقة",
    category: "الوثائق الشخصية",
    estimatedDays: "10-20 يوم",
    icon: "🪪"
  },
  {
    id: "driving-license",
    title: "رخصة السياقة",
    description: "استخراج رخصة قيادة جديدة (بعد النجاح في الامتحان)",
    pricePerUnit: 2500,
    unit: "رخصة",
    category: "الوثائق الشخصية",
    estimatedDays: "7-15 يوم",
    icon: "🚗"
  },
  {
    id: "driving-license-renewal",
    title: "تجديد رخصة السياقة",
    description: "تجديد رخصة القيادة المنتهية الصلاحية",
    pricePerUnit: 1800,
    unit: "رخصة",
    category: "الوثائق الشخصية",
    estimatedDays: "5-10 أيام",
    icon: "🔄"
  },
  
  // الوثائق القضائية
  {
    id: "criminal-record",
    title: "صحيفة السوابق القضائية",
    description: "استخراج صحيفة السوابق القضائية (بوليتان رقم 3)",
    pricePerUnit: 600,
    unit: "صحيفة",
    category: "الوثائق القضائية",
    estimatedDays: "3-5 أيام",
    icon: "📜"
  },
  
  // الوثائق العقارية
  {
    id: "property-certificate",
    title: "شهادة الملكية العقارية",
    description: "استخراج شهادة ملكية عقار",
    pricePerUnit: 1500,
    unit: "شهادة",
    category: "الوثائق العقارية",
    estimatedDays: "10-15 يوم",
    icon: "🏢"
  },
  {
    id: "land-registry",
    title: "مستخرج من السجل العقاري",
    description: "استخراج مستخرج رسمي من السجل العقاري",
    pricePerUnit: 1200,
    unit: "مستخرج",
    category: "الوثائق العقارية",
    estimatedDays: "7-10 أيام",
    icon: "🗺️"
  },
  
  // السجل التجاري
  {
    id: "commercial-register",
    title: "السجل التجاري",
    description: "استخراج السجل التجاري لنشاط تجاري",
    pricePerUnit: 2500,
    unit: "سجل",
    category: "الوثائق التجارية",
    estimatedDays: "7-15 يوم",
    icon: "🏪"
  },
  {
    id: "tax-card",
    title: "البطاقة الجبائية",
    description: "استخراج البطاقة الجبائية للتاجر",
    pricePerUnit: 1000,
    unit: "بطاقة",
    category: "الوثائق التجارية",
    estimatedDays: "5-7 أيام",
    icon: "💳"
  },
  
  // خدمات الترجمة والتصديق
  {
    id: "document-translation",
    title: "ترجمة وثيقة رسمية",
    description: "ترجمة رسمية معتمدة للوثائق",
    pricePerUnit: 800,
    unit: "وثيقة",
    category: "خدمات إضافية",
    estimatedDays: "2-3 أيام",
    icon: "🌐"
  },
  {
    id: "document-legalization",
    title: "تصديق الوثائق",
    description: "تصديق وثيقة من الجهات الرسمية",
    pricePerUnit: 700,
    unit: "وثيقة",
    category: "خدمات إضافية",
    estimatedDays: "3-5 أيام",
    icon: "✅"
  },
  
  // الخدمة السريعة
  {
    id: "express-service",
    title: "خدمة التصريف السريع",
    description: "معالجة سريعة لأي وثيقة (نصف المدة العادية)",
    pricePerUnit: 1500,
    unit: "خدمة",
    category: "خدمة مميزة",
    estimatedDays: "نصف المدة",
    icon: "⚡"
  }
];

export const categories = [
  "جميع الخدمات",
  "الحالة المدنية",
  "الوثائق الشخصية",
  "وثائق السفر",
  "الوثائق القضائية",
  "الوثائق العقارية",
  "الوثائق التجارية",
  "خدمات إضافية",
  "خدمة مميزة"
];
