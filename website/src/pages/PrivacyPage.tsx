import { useNavigate } from "react-router";
import { ArrowRight, Shield } from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();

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
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">سياسة الخصوصية</h1>
              <p className="text-amber-100 text-sm">حماية بياناتك الشخصية</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">1. المعلومات التي نجمعها</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-2">
              نقوم بجمع المعلومات التالية:
            </p>
            <ul className="text-gray-600 text-sm space-y-1 mr-4">
              <li>• المعلومات الشخصية (الاسم، البريد الإلكتروني، رقم الهاتف)</li>
              <li>• معلومات الوثائق المطلوبة</li>
              <li>• عنوان التوصيل</li>
              <li>• سجل الطلبات والمعاملات</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">2. كيف نستخدم المعلومات</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-2">
              نستخدم معلوماتك في:
            </p>
            <ul className="text-gray-600 text-sm space-y-1 mr-4">
              <li>• معالجة طلباتك وتصريف الأوراق الإدارية</li>
              <li>• التواصل معك بخصوص طلباتك</li>
              <li>• تحسين خدماتنا</li>
              <li>• إرسال إشعارات مهمة عن الخدمة</li>
              <li>• الامتثال للمتطلبات القانونية</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">3. مشاركة المعلومات</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط مع:
            </p>
            <ul className="text-gray-600 text-sm space-y-1 mr-4 mt-2">
              <li>• الجهات الحكومية الرسمية المعنية بتصريف الوثائق</li>
              <li>• مزودي الخدمات الذين يساعدوننا في تشغيل أعمالنا</li>
              <li>• السلطات القانونية عند الطلب القانوني</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">4. أمن المعلومات</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              نستخدم إجراءات أمنية تقنية وتنظيمية لحماية معلوماتك الشخصية من الوصول غير المصرح به أو الاستخدام غير القانوني أو الكشف أو التغيير أو التدمير.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">5. تخزين البيانات</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              يتم تخزين بياناتك بشكل آمن على خوادمنا. في هذا التطبيق التجريبي، يتم حفظ البيانات محلياً على جهازك باستخدام localStorage.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">6. حقوقك</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-2">
              لديك الحق في:
            </p>
            <ul className="text-gray-600 text-sm space-y-1 mr-4">
              <li>• الوصول إلى بياناتك الشخصية</li>
              <li>• تصحيح أي معلومات غير دقيقة</li>
              <li>• حذف حسابك وبياناتك</li>
              <li>• الاعتراض على معالجة بياناتك</li>
              <li>• طلب نسخة من بياناتك</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">7. ملفات تعريف الارتباط (Cookies)</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لتحسين تجربتك في استخدام التطبيق. يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات متصفحك.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">8. خصوصية الأطفال</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              خدماتنا غير موجهة للأطفال دون سن 18 عاماً. نحن لا نجمع معلومات شخصية من الأطفال عن قصد.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">9. التغييرات على السياسة</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر التطبيق أو البريد الإلكتروني.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">10. اتصل بنا</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية، يمكنك التواصل معنا عبر:
            </p>
            <ul className="text-gray-600 text-sm space-y-1 mr-4 mt-2">
              <li dir="ltr">• البريد الإلكتروني: privacy@pipexalgeria.shop</li>
              <li dir="ltr">• الهاتف: +213 555 123 456</li>
            </ul>
          </div>

          <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4 mt-6">
            <p className="text-sm text-gray-700 text-center">
              آخر تحديث: 1 فبراير 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
