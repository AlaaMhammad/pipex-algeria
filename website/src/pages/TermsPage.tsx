import { useNavigate } from "react-router";
import { ArrowRight, FileCheck } from "lucide-react";

export function TermsPage() {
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
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">الشروط والأحكام</h1>
              <p className="text-amber-100 text-sm">شروط استخدام الخدمة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">1. قبول الشروط</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              باستخدامك لخدمات PIPEX ALGERIA، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام خدماتنا.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">2. الخدمات المقدمة</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              تقدم PIPEX ALGERIA خدمات تصريف الأوراق الإدارية كوسيط بينك وبين الجهات الرسمية. نحن لا نضمن قبول طلبك من الجهات الرسمية، ولكننا نضمن بذل أقصى جهد لإتمام المعاملة.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">3. مسؤولية المستخدم</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-2">
              أنت مسؤول عن:
            </p>
            <ul className="text-gray-600 text-sm space-y-1 mr-4">
              <li>• توفير معلومات دقيقة وصحيحة</li>
              <li>• تقديم المستندات المطلوبة كاملة</li>
              <li>• دفع الرسوم المستحقة في الوقت المحدد</li>
              <li>• الامتثال للقوانين واللوائح الجزائرية</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">4. الرسوم والدفع</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              جميع الأسعار المعلنة تشمل رسوم الخدمة ولا تشمل الرسوم الحكومية الرسمية. يتم الدفع عند استلام الوثيقة ما لم يتم الاتفاق على خلاف ذلك.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">5. سياسة الإلغاء والاسترجاع</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              يمكن إلغاء الطلب قبل البدء في المعالجة دون رسوم. بعد البدء في المعالجة، يتم خصم 50% من قيمة الخدمة كرسوم إدارية.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">6. حماية البيانات</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              نحن ملتزمون بحماية بياناتك الشخصية وفقاً لسياسة الخصوصية الخاصة بنا. لن نشارك معلوماتك مع أطراف ثالثة إلا بموافقتك أو عند الضرورة القانونية.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">7. إخلاء المسؤولية</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              PIPEX ALGERIA غير مسؤولة عن أي تأخير ناتج عن الجهات الحكومية الرسمية أو عن رفض طلبك من قبل تلك الجهات لأسباب قانونية أو إدارية.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">8. تعديل الشروط</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر التطبيق أو البريد الإلكتروني.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">9. القانون الحاكم</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              تخضع هذه الشروط للقوانين الجزائرية. أي نزاع ينشأ عن هذه الشروط يخضع لاختصاص المحاكم الجزائرية.
            </p>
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
