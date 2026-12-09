import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/d1bce57b8d5d17c471c2ce6d8c7dcaec6c782447.png";
import step2Image from "figma:asset/3769f61051654a4eafd4f41502fa54b4af7ce14f.png";
import step3Image from "figma:asset/e9cadcafca1caeb0a5bcb09043e4e1a7699a18c8.png";
import logoImage from "figma:asset/14f4fc39f709437aa8ec63326b2895a17eeabd5e.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة حسابي",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" (الأيقونة البرتقالية في شريط التنقل السفلي).",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على حذف الحساب",
      description: 'في صفحة حسابي، قم بالتمرير للأسفل حتى تجد زر "حذف الحساب" باللون الوردي الفاتح واضغط عليه.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد الحذف النهائي",
      description: 'ستظهر نافذة "هل أنت متأكد من حذف الحساب؟" مع تحذير — اقرأ التنبيه ثم اضغط على زر "حذف نهائياً" الأحمر لإتمام عملية الحذف.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 via-orange-500 to-orange-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="PIPEX ALGERIA Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain rounded-2xl shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">PIPEX ALGERIA</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-orange-50 border-r-4 border-orange-500 p-6 rounded-lg mb-12 flex gap-4">
          <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg text-orange-900 mb-2">تحذير هام</h3>
            <p className="text-orange-800">
              هذا الإجراء لا يمكن الرجوع عنه! سيتم حذف جميع بياناتك الشخصية وطلباتك وسجلاتك نهائياً من النظام.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 via-orange-500 to-orange-600 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-orange-600" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-4 shadow-inner">
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-orange-600 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}