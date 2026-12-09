import { Shield, Mail, Phone } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-500 via-yellow-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">سياسة الخصوصية</h1>
              <p className="text-amber-100">PIPEX ALGERIA - حماية بياناتك الشخصية</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-lg p-8 space-y-8">
          {/* Section 1 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">1</span>
              المعلومات التي نجمعها
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              نقوم بجمع المعلومات التالية:
            </p>
            <ul className="text-gray-600 space-y-2 mr-6">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>المعلومات الشخصية (الاسم، البريد الإلكتروني، رقم الهاتف)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>معلومات الوثائق المطلوبة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>عنوان التوصيل</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>سجل الطلبات والمعاملات</span>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">2</span>
              كيف نستخدم المعلومات
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              نستخدم معلوماتك في:
            </p>
            <ul className="text-gray-600 space-y-2 mr-6">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>معالجة طلباتك وتصريف الأوراق الإدارية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>التواصل معك بخصوص طلباتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>تحسين خدماتنا</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>إرسال إشعارات مهمة عن الخدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>الامتثال للمتطلبات القانونية</span>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">3</span>
              مشاركة المعلومات
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط مع:
            </p>
            <ul className="text-gray-600 space-y-2 mr-6">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>الجهات الحكومية الرسمية المعنية بتصريف الوثائق</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>مزودي الخدمات الذين يساعدوننا في تشغيل أعمالنا</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>السلطات القانونية عند الطلب القانوني</span>
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">4</span>
              أمن المعلومات
            </h2>
            <p className="text-gray-600 leading-relaxed">
              نستخدم إجراءات أمنية تقنية وتنظيمية لحماية معلوماتك الشخصية من الوصول غير المصرح به أو الاستخدام غير القانوني أو الكشف أو التغيير أو التدمير.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">5</span>
              تخزين البيانات
            </h2>
            <p className="text-gray-600 leading-relaxed">
              يتم تخزين بياناتك بشكل آمن على خوادمنا المحمية بأحدث تقنيات الأمان والتشفير.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">6</span>
              حقوقك
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              لديك الحق في:
            </p>
            <ul className="text-gray-600 space-y-2 mr-6">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>الوصول إلى بياناتك الشخصية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>تصحيح أي معلومات غير دقيقة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>حذف حسابك وبياناتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>الاعتراض على معالجة بياناتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>طلب نسخة من بياناتك</span>
              </li>
            </ul>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">7</span>
              ملفات تعريف الارتباط (Cookies)
            </h2>
            <p className="text-gray-600 leading-relaxed">
              نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لتحسين تجربتك في استخدام التطبيق. يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات متصفحك.
            </p>
          </div>

          {/* Section 8 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">8</span>
              خصوصية الأطفال
            </h2>
            <p className="text-gray-600 leading-relaxed">
              خدماتنا غير موجهة للأطفال دون سن 18 عاماً. نحن لا نجمع معلومات شخصية من الأطفال عن قصد.
            </p>
          </div>

          {/* Section 9 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">9</span>
              التغييرات على السياسة
            </h2>
            <p className="text-gray-600 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر التطبيق أو البريد الإلكتروني.
            </p>
          </div>

          {/* Section 10 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm font-bold">10</span>
              اتصل بنا
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية، يمكنك التواصل معنا عبر:
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                <Mail className="w-5 h-5 text-amber-600" />
                <span className="text-gray-700" dir="ltr">privacy@pipexalgeria.shop</span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                <Phone className="w-5 h-5 text-amber-600" />
                <span className="text-gray-700" dir="ltr">+213 555 123 456</span>
              </div>
            </div>
          </div>

          {/* Last Update */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6 mt-8">
            <div className="text-center">
              <p className="text-gray-700 font-medium mb-2">
                آخر تحديث: 2 فبراير 2026
              </p>
              <p className="text-gray-600 text-sm">
                © 2026 PIPEX ALGERIA - جميع الحقوق محفوظة
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
