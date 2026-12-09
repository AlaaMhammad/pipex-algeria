import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Mail, Lock, LogIn, ArrowRight } from "lucide-react";
import { login } from "../utils/auth";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("الرجاء إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }

    const user = login(email, password);
    if (user) {
      navigate("/app");
    } else {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  };

  const handleDemoLogin = () => {
    setEmail("demo@pipexalgeria.shop");
    setPassword("123456");
    setTimeout(() => {
      const user = login("demo@pipexalgeria.shop", "123456");
      if (user) {
        navigate("/app");
      }
    }, 100);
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
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-3xl shadow-lg mb-4">
            <span className="text-4xl">🏢</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">PIPEX ALGERIA</h1>
          <p className="text-gray-600">تصريف الأوراق الإدارية بسهولة وسرعة</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            تسجيل الدخول
          </h2>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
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

            {/* Password */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                <Lock className="w-5 h-5 text-amber-600" />
                <span>كلمة المرور</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {/* Forgot Password */}
            <div className="text-left">
              <Link
                to="/forgot-password"
                className="text-amber-600 hover:text-amber-700 text-sm font-medium"
              >
                هل نسيت كلمة المرور؟
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg"
            >
              <LogIn className="w-5 h-5" />
              <span>تسجيل الدخول</span>
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              ليس لديك حساب؟{" "}
              <Link
                to="/register"
                className="text-amber-600 hover:text-amber-700 font-bold"
              >
                سجل الآن
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>© 2026 PIPEX ALGERIA - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}