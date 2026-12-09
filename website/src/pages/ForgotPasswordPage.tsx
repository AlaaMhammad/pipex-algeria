import { useState } from "react";
import { Link } from "react-router";
import { Mail, ArrowRight, Send } from "lucide-react";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending email
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 flex items-center justify-center p-4">
      {/* Back to Website Button */}
      <Link 
        to="/"
        className="fixed top-6 right-6 flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all text-gray-700 hover:text-amber-600 font-medium z-50"
      >
        <ArrowRight className="w-5 h-5" />
        <span>العودة للموقع</span>
      </Link>

      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-3xl shadow-lg mb-4">
            <span className="text-4xl">🏢</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">PIPEX ALGERIA</h1>
          <p className="text-gray-600">استعادة كلمة المرور</p>
        </div>

        {/* Reset Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Link
              to="/login"
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowRight className="w-6 h-6" />
            </Link>
            <h2 className="text-2xl font-bold text-gray-900">نسيت كلمة المرور؟</h2>
          </div>

          {submitted ? (
            <div className="space-y-6">
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-green-700 font-medium mb-2">
                  تم إرسال رابط استعادة كلمة المرور
                </p>
                <p className="text-green-600 text-sm">
                  تحقق من بريدك الإلكتروني واتبع التعليمات لإعادة تعيين كلمة المرور
                </p>
              </div>

              <Link
                to="/login"
                className="block w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-4 rounded-xl font-bold text-center hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg"
              >
                العودة لتسجيل الدخول
              </Link>
            </div>
          ) : (
            <>
              <p className="text-gray-600 mb-6 text-center">
                أدخل بريدك الإلكتروني وسنرسل لك رابط لإعادة تعيين كلمة المرور
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                    <Mail className="w-5 h-5 text-amber-600" />
                    <span>البريد الإلكتروني</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  <span>إرسال رابط الاستعادة</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}