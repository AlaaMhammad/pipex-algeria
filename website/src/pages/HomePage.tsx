import { useNavigate } from "react-router";
import { 
  FileText, 
  Clock, 
  Shield, 
  TrendingUp,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  Star,
  Users,
  Award,
  ChevronLeft
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { getRequestStats } from "../utils/requests";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const stats = user ? getRequestStats(user.email) : null;

  const features = [
    {
      icon: Clock,
      title: "سرعة الإنجاز",
      description: "نصرف وثائقك في أسرع وقت ممكن",
      color: "from-amber-500 to-yellow-600"
    },
    {
      icon: Shield,
      title: "موثوقية عالية",
      description: "خدمة آمنة ومضمونة 100%",
      color: "from-orange-500 to-amber-600"
    },
    {
      icon: FileText,
      title: "جميع الوثائق",
      description: "نغطي كل أنواع الأوراق الإدارية",
      color: "from-yellow-500 to-amber-600"
    },
    {
      icon: MapPin,
      title: "توصيل للمنزل",
      description: "نوصل الوثائق إلى عنوانك",
      color: "from-amber-600 to-orange-600"
    }
  ];

  const services = [
    { name: "شهادة الميلاد", icon: "📄", count: "نسخة + 12 نسخة" },
    { name: "بطاقة التعريف الوطنية", icon: "🪪", count: "استخراج وتجديد" },
    { name: "جواز السفر", icon: "🛂", count: "استخراج وتجديد" },
    { name: "عقد الزواج", icon: "💍", count: "نسخة + 12 نسخة" },
    { name: "السجل العدلي", icon: "⚖️", count: "رقم 3" },
    { name: "شهادة الإقامة", icon: "🏠", count: "موثقة" }
  ];

  const testimonials = [
    {
      name: "أحمد بن علي",
      text: "خدمة ممتازة وسريعة! استلمت وثائقي في أقل من 48 ساعة",
      rating: 5
    },
    {
      name: "فاطمة الزهراء",
      text: "احترافية عالية في التعامل والتوصيل للمنزل كان رائعاً",
      rating: 5
    },
    {
      name: "محمد الصالح",
      text: "أسعار معقولة وخدمة سريعة. أنصح الجميع بالتعامل معهم",
      rating: 5
    }
  ];

  const stats_global = [
    { icon: Users, number: "5000+", label: "عميل راضٍ" },
    { icon: FileText, number: "18", label: "خدمة متاحة" },
    { icon: Award, number: "98%", label: "نسبة الرضا" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 flex justify-center p-4">
      <div className="max-w-md w-full">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-amber-500 via-yellow-600 to-orange-600 text-white rounded-3xl shadow-xl mb-6 overflow-hidden">
          <div className="px-6 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🏢</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold">PIPEX ALGERIA</h1>
                  <p className="text-amber-100 text-sm">تصريف الأوراق الإدارية</p>
                </div>
              </div>
            </div>

            {/* Welcome */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold mb-2">
                مرحباً {user?.name?.split(" ")[0]} 👋
              </h2>
              <p className="text-amber-100">
                نحن هنا لمساعدتك في تصريف جميع أوراقك الإدارية بسهولة وسرعة
              </p>
            </div>

            {/* Quick Stats */}
            {stats && (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-3xl font-bold mb-1">{stats.total}</div>
                  <div className="text-amber-100 text-sm">إجمالي الطلبات</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-3xl font-bold mb-1">{stats.inProgress}</div>
                  <div className="text-amber-100 text-sm">قيد التنفيذ</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-3xl font-bold mb-1">{stats.ready}</div>
                  <div className="text-amber-100 text-sm">جاهزة</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-3xl font-bold mb-1">{stats.completed}</div>
                  <div className="text-amber-100 text-sm">مكتملة</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6 pb-24">
          {/* CTA Button */}
          <div>
            <button
              onClick={() => navigate("/request")}
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-6 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg"
            >
              <FileText className="w-6 h-6" />
              <span>طلب خدمة جديدة</span>
            </button>
          </div>

          {/* Global Stats */}
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="grid grid-cols-3 gap-4">
              {stats_global.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Services */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">الخدمات الأكثر طلباً</h3>
              <button
                onClick={() => navigate("/request")}
                className="text-amber-600 text-sm font-medium flex items-center gap-1 hover:text-amber-700"
              >
                <span>عرض الكل</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer border-2 border-gray-100"
                  onClick={() => navigate("/request")}
                >
                  <div className="text-3xl mb-2">{service.icon}</div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">{service.name}</h4>
                  <p className="text-xs text-gray-500">{service.count}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">لماذا PIPEX ALGERIA؟</h3>
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How it Works */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">كيف تعمل الخدمة؟</h3>
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                      1
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">اختر الخدمة</h4>
                    <p className="text-gray-600 text-sm">حدد نوع الوثيقة التي تحتاجها من قائمتنا الشاملة</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                      2
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">أدخل البيانات</h4>
                    <p className="text-gray-600 text-sm">املأ النموذج بالمعلومات المطلوبة بدقة</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                      3
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">تابع طلبك</h4>
                    <p className="text-gray-600 text-sm">راقب تقدم طلبك حتى يتم تسليمه إليك</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                      4
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">استلم وثيقتك</h4>
                    <p className="text-gray-600 text-sm">نوصل الوثيقة لعنوانك أو يمكنك استلامها من مكتبنا</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">آراء عملائنا</h3>
            <div className="space-y-3">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5 shadow-sm border-2 border-gray-100"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{testimonial.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Info */}
          <div className="bg-gradient-to-br from-amber-500 to-yellow-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold mb-2">أسعار تنافسية</h3>
              <p className="text-amber-100 text-sm">نقدم أفضل الأسعار في السوق</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span>شهادات الحالة المدنية</span>
                  <span className="font-bold">من 500 دج</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>الوثائق الشخصية</span>
                  <span className="font-bold">من 800 دج</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>الوثائق القضائية</span>
                  <span className="font-bold">من 600 دج</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white/30">
                  <span>رسوم التوصيل</span>
                  <span className="font-bold">300 دج</span>
                </div>
              </div>
            </div>
          </div>

          {/* Image Banner */}
          <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1604218118561-4bc4427d1e7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudHMlMjBwYXBlcnMlMjBvZmZpY2UlMjBvZmZpY2lhbHxlbnwxfHx8fDE3Njk5NTgzMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="خدمات PIPEX ALGERIA"
              className="w-full h-48 object-cover"
            />
          </div>

          {/* Contact Info */}
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">تواصل معنا</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-3 text-gray-700">
                <Phone className="w-5 h-5 text-amber-600" />
                <span dir="ltr">+213 555 123 456</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-amber-600" />
                <span dir="ltr">contact@pipexalgeria.shop</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-gray-700">
                <MapPin className="w-5 h-5 text-amber-600" />
                <span>الجزائر العاصمة - باب الوادي</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}