import { Request } from "./requests";

// Create demo requests for the demo account
export const createDemoRequests = (userId: string): Request[] => {
  const today = new Date();
  const requests: Request[] = [
    {
      id: "REQ1001",
      serviceId: "birth-certificate",
      serviceTitle: "عقد ميلاد",
      userId: userId,
      quantity: 2,
      documentDetails: "نسختان من عقد الميلاد - للابن: محمد بن أحمد",
      deliveryAddress: "الجزائر العاصمة، باب الوادي، شارع ديدوش مراد، عمارة رقم 25",
      notes: "نحتاج النسخ بسرعة من فضلكم",
      totalPrice: 1000,
      status: "ready",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    {
      id: "REQ1002",
      serviceId: "passport",
      serviceTitle: "جواز السفر",
      userId: userId,
      quantity: 1,
      documentDetails: "جواز سفر بيومتري - أحمد بن علي",
      deliveryAddress: "وهران، حي المنزه، شارع لاربي بن مهيدي",
      notes: "للسفر في شهر القادم إن شاء الله",
      totalPrice: 3500,
      status: "in-progress",
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    {
      id: "REQ1003",
      serviceId: "residence-certificate",
      serviceTitle: "شهادة إقامة",
      userId: userId,
      quantity: 1,
      documentDetails: "شهادة إقامة - أحمد بن علي",
      deliveryAddress: "قسنطينة، وسط المدينة، ساحة الشهداء",
      notes: "مطلوبة لملف التوظيف",
      totalPrice: 400,
      status: "completed",
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime() - 13 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    {
      id: "REQ1004",
      serviceId: "national-id",
      serviceTitle: "بطاقة التعريف الوطنية",
      userId: userId,
      quantity: 1,
      documentDetails: "بطاقة تعريف وطنية بيومترية - جديدة",
      deliveryAddress: "سطيف، حي 1000 مسكن، بناية B شقة 12",
      notes: "",
      totalPrice: 2000,
      status: "pending",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime() + 19 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    {
      id: "REQ1005",
      serviceId: "criminal-record",
      serviceTitle: "صحيفة السوابق القضائية",
      userId: userId,
      quantity: 1,
      documentDetails: "بوليتان رقم 3 - أحمد بن علي",
      deliveryAddress: "عنابة، حي بون، طريق الحجار",
      notes: "مطلوبة للوظيفة الجديدة",
      totalPrice: 600,
      status: "completed",
      createdAt: new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    {
      id: "REQ1006",
      serviceId: "marriage-certificate",
      serviceTitle: "عقد زواج",
      userId: userId,
      quantity: 3,
      documentDetails: "3 نسخ من عقد الزواج",
      deliveryAddress: "تيزي وزو، المدينة الجديدة، حي النصر",
      notes: "لملف الحج",
      totalPrice: 1500,
      status: "in-progress",
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    {
      id: "REQ1007",
      serviceId: "driving-license",
      serviceTitle: "رخصة السياقة",
      userId: userId,
      quantity: 1,
      documentDetails: "رخصة سياقة صنف B - نجحت في الامتحان يوم 15/01/2026",
      deliveryAddress: "بجاية، وسط المدينة، شارع الحرية",
      notes: "الامتحان تم بنجاح والملف مكتمل",
      totalPrice: 2500,
      status: "ready",
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime()).toISOString().split('T')[0],
    },
    {
      id: "REQ1008",
      serviceId: "document-translation",
      serviceTitle: "ترجمة وثيقة رسمية",
      userId: userId,
      quantity: 1,
      documentDetails: "ترجمة شهادة الباكالوريا من العربية إلى الفرنسية",
      deliveryAddress: "الجزائر العاصمة، الأبيار، حي السلام",
      notes: "للتسجيل في الجامعة",
      totalPrice: 800,
      status: "completed",
      createdAt: new Date(today.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(today.getTime() - 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
  ];

  return requests;
};

export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo requests for demo account
  if (userId === "demo@pipexalgeria.shop") {
    const demoRequests = createDemoRequests(userId);
    localStorage.setItem("requests", JSON.stringify(demoRequests));
  } else {
    // For new users, check if requests exist
    const existingRequests = localStorage.getItem("requests");
    if (!existingRequests || existingRequests === "[]") {
      const demoRequests = createDemoRequests(userId);
      localStorage.setItem("requests", JSON.stringify(demoRequests));
    }
  }
};
