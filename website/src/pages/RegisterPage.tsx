import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Mail, Lock, User, Phone, UserPlus, ArrowRight } from "lucide-react";
import { register } from "../utils/auth";

export function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      setError("الرجاء ملء جميع الحقول");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("كلمة المرور وتأكيد كلمة المرور غير متطابقتين");
      return;
    }

    if (formData.password.length < 6) {
      setError("كلمة المرور يجب أن تكون على الأقل 6 أحرف");
      return;
    }

    const user = register(
      formData.email,
      formData.password,
      formData.name,
      formData.phone
    );

    if (user) {
      navigate("/app");
    } else {
      setError("البريد الإلكتروني مسجل مسبقاً");
    }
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
          <p className="text-gray-600">إنشاء حساب جديد</p>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Link
              to="/login"
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowRight className="w-6 h-6" />
            </Link>
            <h2 className="text-2xl font-bold text-gray-900">التسجيل</h2>
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                <User className="w-5 h-5 text-amber-600" />
                <span>الاسم الكامل</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                placeholder="أحمد بن علي"
              />
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                <Mail className="w-5 h-5 text-amber-600" />
                <span>البريد الإلكتروني</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                <Phone className="w-5 h-5 text-amber-600" />
                <span>رقم الهاتف</span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                placeholder="+213555123456"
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
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                <Lock className="w-5 h-5 text-amber-600" />
                <span>تأكيد كلمة المرور</span>
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg mt-6"
            >
              <UserPlus className="w-5 h-5" />
              <span>إنشاء حساب</span>
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              لديك حساب بالفعل؟{" "}
              <Link
                to="/login"
                className="text-amber-600 hover:text-amber-700 font-bold"
              >
                سجل دخولك
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}