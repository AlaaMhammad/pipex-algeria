import { Link } from "react-router";
import { 
  FileText, 
  Clock, 
  Shield, 
  CheckCircle, 
  Star,
  Download,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowLeft,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.");
    setContactForm({ name: "", email: "", phone: "", message: "" });
  };

  const features = [
    {
      icon: Clock,
      title: "توفير الوقت",
      description: "لا حاجة للانتظار في طوابير طويلة، نقوم بكل شيء نيابة عنك"
    },
    {
      icon: Shield,
      title: "آمن وموثوق",
      description: "نضمن سرية معلوماتك وأمان بياناتك بالكامل"
    },
    {
      icon: FileText,
      title: "18 خدمة إدارية",
      description: "جميع الوثائق الإدارية التي تحتاجها في مكان واحد"
    },
    {
      icon: CheckCircle,
      title: "خدمة سريعة",
      description: "نضمن استلام وثائقك في الوقت المحدد"
    }
  ];

  const services = [
    "شهادة الميلاد",
    "شهادة الوفاة",
    "شهادة الزواج",
    "جواز السفر",
    "بطاقة التعريف الوطنية",
    "رخصة السياقة",
    "شهادة السوابق العدلية",
    "شهادة الإقامة",
    "السجل التجاري",
    "بطاقة التعريف الجبائية",
    "ترجمة الوثائق",
    "تصديق الوثائق",
    "شهادة عدم الزواج",
    "شهادة الميراث",
    "عقد الملكية",
    "شهادة الحيازة",
    "رخصة البناء",
    "وثائق المحكمة"
  ];

  const reviews = [
    {
      name: "فاطمة بن علي",
      rating: 5,
      comment: "خدمة ممتازة وسريعة! حصلت على جواز سفري في أقل من أسبوع. شكراً لفريق PIPEX ALGERIA",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      name: "محمد السعيد",
      rating: 5,
      comment: "تطبيق رائع وفر علي الكثير من الوقت والجهد. الموظفون محترفون جداً",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      name: "سارة مراد",
      rating: 5,
      comment: "أفضل خدمة لتصريف الأوراق الإدارية في الجزائر. أنصح الجميع باستخدامها",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    {
      name: "كريم بوعلام",
      rating: 5,
      comment: "تجربة رائعة من البداية للنهاية. التطبيق سهل الاستخدام والأسعار معقولة جداً",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    }
  ];

  const stats = [
    { number: "10,000+", label: "عميل راضٍ" },
    { number: "18", label: "خدمة إدارية" },
    { number: "99%", label: "معدل النجاح" },
    { number: "24/7", label: "دعم فني" }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="text-3xl">🏢</span>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                PIPEX ALGERIA
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                الرئيسية
              </a>
              <a href="#features" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                المميزات
              </a>
              <a href="#services" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                الخدمات
              </a>
              <a href="#reviews" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                الآراء
              </a>
              <Link to="/blog" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                المدونة
              </Link>
              <a href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                اتصل بنا
              </a>
              <Link 
                to="/login" 
                className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all font-bold"
              >
                تسجيل الدخول
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col gap-4">
                <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                  الرئيسية
                </a>
                <a href="#features" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                  المميزات
                </a>
                <a href="#services" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                  الخدمات
                </a>
                <a href="#reviews" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                  الآراء
                </a>
                <Link to="/blog" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                  المدونة
                </Link>
                <a href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                  اتصل بنا
                </a>
                <Link 
                  to="/login" 
                  className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-full text-center font-bold"
                >
                  تسجيل الدخول
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                تصريف جميع الأوراق الإدارية
                <span className="block text-amber-600 mt-2">بكل سهولة وسرعة</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                وفر وقتك وجهدك مع PIPEX ALGERIA - منصتك الموثوقة لتصريف 18 خدمة إدارية شاملة في الجزائر
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/register" 
                  className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all font-bold text-lg"
                >
                  ابدأ الآن مجاناً
                </Link>
                <a 
                  href="#services" 
                  className="bg-white border-2 border-amber-500 text-amber-600 px-8 py-4 rounded-full hover:bg-amber-50 transition-all font-bold text-lg"
                >
                  استكشف الخدمات
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-amber-600">{stat.number}</div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1758876020343-c8c2add9d527?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="PIPEX ALGERIA App"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-75"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا تختار PIPEX ALGERIA؟</h2>
            <p className="text-xl text-gray-600">نقدم لك أفضل تجربة في تصريف الأوراق الإدارية</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا الشاملة</h2>
            <p className="text-xl text-gray-600">18 خدمة إدارية تغطي ميع احتياجاتك</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-4 hover:shadow-lg transition-all hover:scale-105 flex items-center gap-3"
              >
                <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span className="text-gray-800 font-medium">{service}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/register" 
              className="inline-block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all font-bold text-lg"
            >
              اطلب خدمتك الآن
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عن خدماتنا</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={review.avatar}
                    alt={review.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber-300"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-amber-500 via-orange-600 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Download className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">حمّل التطبيق الآن</h2>
          <p className="text-xl mb-8 text-amber-100">
            استمتع بتجربة أفضل مع تطبيق PIPEX ALGERIA على هاتفك المحمول
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://play.google.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-gray-900 px-8 py-4 rounded-full hover:shadow-xl transition-all font-bold flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Google Play
            </a>
            <a 
              href="https://apps.apple.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-gray-900 px-8 py-4 rounded-full hover:shadow-xl transition-all font-bold flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              App Store
            </a>
            <Link 
              to="/register" 
              className="bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all font-bold flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              استخدم النسخة الإلكترونية
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نحن هنا للإجابة على جميع استفساراتك</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 outline-none transition-colors"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 outline-none transition-colors"
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    required
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 outline-none transition-colors"
                    placeholder="+213 555 123 456"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">الرسالة</label>
                  <textarea
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 outline-none transition-colors resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 rounded-xl hover:shadow-xl transition-all font-bold text-lg"
                >
                  إرسال الرسالة
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">معلومات الاتصال</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">الهاتف</h4>
                      <p className="text-gray-600" dir="ltr">+213 555 000 000</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">البريد الإلكتروني</h4>
                      <p className="text-gray-600" dir="ltr">contact@pipexalgeria.shop</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">العنوان</h4>
                      <p className="text-gray-600">الجزائر العاصمة، الجزائر</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-8 shadow-lg text-white">
                <h3 className="text-2xl font-bold mb-4">تابعن على</h3>
                <p className="text-amber-100 mb-6">ابقَ على اطلاع بآخر الأخبار والعروض</p>
                <div className="flex gap-4">
                  <a 
                    href="https://facebook.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Twitter className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://instagram.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Developed By */}
              <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-200">
                <p className="text-gray-600 text-sm mb-2">تم التطوير بواسطة</p>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent hover:from-amber-700 hover:to-orange-700 transition-all inline-block"
                >
                  Hoska Dev
                </a>
                <p className="text-gray-600 text-sm mt-2">شركة متخصصة في تطوير الحلول الرقمية المتقدمة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🏢</span>
                <span className="text-xl font-bold">PIPEX ALGERIA</span>
              </div>
              <p className="text-gray-400">
                منصتك الموثوقة لتصريف جميع الأوراق الإدارية في الجزائر بسهولة وسرعة
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-gray-400 hover:text-amber-500 transition-colors">الرئيسية</a>
                <a href="#features" className="block text-gray-400 hover:text-amber-500 transition-colors">المميزات</a>
                <a href="#services" className="block text-gray-400 hover:text-amber-500 transition-colors">الخدمات</a>
                <Link to="/blog" className="block text-gray-400 hover:text-amber-500 transition-colors">المدونة</Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <div className="space-y-2">
                <p className="text-gray-400">وثائق الحالة المدنية</p>
                <p className="text-gray-400">الوثائق الشخصية</p>
                <p className="text-gray-400">الوثائق القضائية</p>
                <p className="text-gray-400">الوثائق التجارية</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-gray-400">
                <p dir="ltr">contact@pipexalgeria.shop</p>
                <p dir="ltr">+213 555 000 000</p>
                <p>الجزائر العاصمة، الجزائر</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 PIPEX ALGERIA - جميع الحقوق محفوظة
            </p>
            <div className="flex gap-4 text-sm">
              <Link to="/terms" className="text-gray-400 hover:text-amber-500 transition-colors">الشروط والأحكام</Link>
              <Link to="/privacy" className="text-gray-400 hover:text-amber-500 transition-colors">سياسة الخصوصية</Link>
            </div>
            <a 
              href="https://hoskadev.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
            >
              تطوير Hoska Dev 💻
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}