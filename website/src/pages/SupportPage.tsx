import { useNavigate } from "react-router";
import { ArrowRight, Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();

  const faqs = [
    {
      question: "ما هي المدة المتوقعة لتصريف الوثائق؟",
      answer: "تختلف المدة حسب نوع الوثيقة، عادة ما بين 2-30 يوم عمل. يمكنك الاطلاع على المدة المتوقعة لكل خدمة عند اختيارها."
    },
    {
      question: "كيف يتم الدفع؟",
      answer: "يتم الدفع عند استلام الوثيقة. نقبل الدفع النقدي أو التحويل البنكي أو الدفع الإلكتروني."
    },
    {
      question: "هل يمكنني إلغاء طلبي؟",
      answer: "نعم، يمكنك إلغاء الطلب قبل البدء في معالجته. بعد بدء المعالجة، قد تطبق رسوم إلغاء."
    },
    {
      question: "كيف أتابع حالة طلبي؟",
      answer: "يمكنك متابعة حالة طلبك من صفحة \"طلباتي\" في التطبيق. ستصلك أيضاً إشعارات عند كل تحديث."
    },
    {
      question: "ما هي المستندات المطلوبة؟",
      answer: "المستندات المطلوبة تختلف حسب نوع الخدمة. سنوافيك بقائمة كاملة بالمستندات المطلوبة بعد إرسال الطلب."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-500 via-yellow-600 to-orange-600 text-white">
        <div className="max-w-md mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 text-white mb-4 hover:opacity-80"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">الدعم والمساعدة</h1>
              <p className="text-amber-100 text-sm">نحن هنا لمساعدتك</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Contact Methods */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="font-bold text-gray-900 mb-4">تواصل معنا</h2>
          
          <div className="space-y-4">
            <a
              href="tel:+213555123456"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl hover:from-amber-100 hover:to-yellow-100 transition-colors"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">الهاتف</div>
                <div className="text-gray-600 text-sm" dir="ltr">+213 555 123 456</div>
              </div>
            </a>

            <a
              href="mailto:contact@pipexalgeria.shop"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl hover:from-amber-100 hover:to-yellow-100 transition-colors"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">البريد الإلكتروني</div>
                <div className="text-gray-600 text-sm" dir="ltr">contact@pipexalgeria.shop</div>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">العنوان</div>
                <div className="text-gray-600 text-sm">الجزائر العاصمة، باب الوادي، شارع ديدوش مراد</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">ساعات العمل</div>
                <div className="text-gray-600 text-sm">الأحد - الخميس: 8:00 ص - 5:00 م</div>
                <div className="text-gray-600 text-sm">السبت: 9:00 ص - 1:00 م</div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="font-bold text-gray-900 mb-4">الأسئلة الشائعة</h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b-2 border-gray-100 pb-4 last:border-b-0 last:pb-0">
                <h3 className="font-medium text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
